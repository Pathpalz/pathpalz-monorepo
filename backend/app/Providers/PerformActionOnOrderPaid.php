<?php

namespace App\Providers;

use App\Enums\OrderStatusEnum;
use App\Models\Cart;
use App\Models\GiftCardActivity;
use App\Models\GiftCardOrder;
use App\Models\GiftCardUser;
use App\Models\Order;
use App\Models\OrderItem;
use App\Notifications\GiftCardOrderForOthersNotification;
use App\Notifications\OrderMadeByBuyerNotificationToSeller;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Support\Facades\Notification;
use Illuminate\Support\Str;

class PerformActionOnOrderPaid implements ShouldQueue
{
    use InteractsWithQueue, Queueable;
    public int $tries = 5;
    /**
     * Create the event listener.
     *
     * @return void
     */
    public function __construct()
    {
        //
    }

    /**
     * Handle the event.
     *
     * @param OrderPaid $event
     * @return void
     */
    public function handle(OrderPaid $event): void
    {
        if (is_null($event->orderId) && is_null($event->order)) {
            return;
        }
        if (is_null($event->order)) {
            $event->order = Order::query()
                ->where('id', $event->orderId)
                ->first();
        }
        $status = OrderStatusEnum::Paid;
        
         // $cart = Cart::query()->where('id', $event->order->cart_id)->first();
        // $cart->delete();
        
        
        $cart = Cart::query()->where('id', $event->order->cart_id)->first();
        if (!$cart) {
            \Log::warning('Cart not found for order ID: ' . $event->order->id . ', cart_id: ' . $event->order->cart_id);
        } else {
            $cart->delete();
        }

       
        

        $giftCardsOrdersId = OrderItem::query()
            ->where('order_id', $event->orderId)
            ->whereNotNull('gift_card_order_id')
            ->select('gift_card_order_id')
            ->get();

        if ($giftCardsOrdersId->isNotEmpty()) {
            $giftCardsOrdersId = $giftCardsOrdersId->pluck('gift_card_order_id')->toArray();
            if (OrderItem::query()->where('order_id', $event->orderId)->whereNotNull('product_id')->count() <= 0) {
                $status = OrderStatusEnum::Completed;
            }
            foreach ($giftCardsOrdersId as $giftCardsOrderId) {
                $giftCardOrder = GiftCardOrder::query()->where('id', $giftCardsOrderId)->first();
                if (!$giftCardOrder) {
                    continue;
                }

                if ($giftCardOrder->for === 'self' && $giftCardOrder->delivery_date <= now()) {
                    $giftCardOrder->load(['user','giftCard']);
                    $user_gift = GiftCardUser::query()->create([
                        'slug' => Str::uuid(),
                        'amount' => $giftCardOrder->total_price,
                        'balance' => $giftCardOrder->total_price,
                        'currency' => $giftCardOrder->currency,
                        'email' => $giftCardOrder->user->email,
                        'code' => strtoupper(Str::random(10)),
                        'is_expired' => false,
                        'user_id' => $giftCardOrder->user_id,
                        'gift_card_id' => $giftCardOrder->gift_card_id,
                    ]);

                    $user_gift->refresh();
                    $total_balance = GiftCardUser::query()->where('user_id', $giftCardOrder->user_id)->sum('balance');
                    GiftCardActivity::query()->create([
                        'slug' => Str::uuid(),
                        'gift_card_user_id' => $user_gift->id,
                        'user_id' => $giftCardOrder->user_id,
                        'description' => 'Gift Card Added',
                        'amount' => $giftCardOrder->total_price,
                        'balance' => $total_balance,
                    ]);

                    $giftCardOrder->update(['status' => 'delivered']);
                } elseif ($giftCardOrder->for === 'others' && $giftCardOrder->delivery_date <= now()) {
                    $giftCardOrder->load(['giftCard']);
                    $amount = $giftCardOrder->giftCard->amount;
                    foreach ($giftCardOrder->delivery_emails as $email) {
                        $code = strtoupper(Str::random(10));
                        GiftCardUser::query()->create([
                            'slug' => Str::uuid(),
                            'amount' => $amount,
                            'balance' => $amount,
                            'currency' => $giftCardOrder->currency,
                            'email' => $email,
                            'code' => $code,
                            'is_expired' => false,
                            'gift_card_id' => $giftCardOrder->gift_card_id,
                        ]);
                        Notification::route('mail', $email)
                            ->notify(new GiftCardOrderForOthersNotification(
                                    $code, $amount, $giftCardOrder->user,
                                    $giftCardOrder->giftCard->expiration_date, '')
                            );
                    }
                    $giftCardOrder->update(['status' => 'delivered']);
                } else {
                    $giftCardOrder->update([
                        'status' => 'confirmed',
                    ]);
                }
            }
        }
        $event->order->update([
            'status' => $status
        ]);

        $orderItemsByBusiness = OrderItem::query()
            ->where('order_id', $event->orderId)
            ->whereNotNull('product_id')
            ->with([
                'product:id,name,business_id',
                'product.business:id,first_name,last_name,email',
                'variation:id,color,size'
            ])->get();

        $event->order->load(['user']);

        $delay = now()->addMinute();
        $buyer_name = $event->order->user->first_name . ' ' . $event->order->user->last_name;
        foreach ($orderItemsByBusiness as $index => $item) {
            $delay = $delay->copy()->addSeconds($index * 30);
            $item->product->business->notify(
                new OrderMadeByBuyerNotificationToSeller($item, $buyer_name));
        }
    }
}
