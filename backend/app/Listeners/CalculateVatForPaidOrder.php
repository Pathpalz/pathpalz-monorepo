<?php

namespace App\Listeners;

use App\Models\Order;
use App\Models\OrderItem;
use App\Models\PurchasedItemVat;
use App\Models\Vat;
use App\Providers\OrderPaid;
use App\Services\Admin\AdminVatService;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;

class CalculateVatForPaidOrder implements ShouldQueue
{
    use InteractsWithQueue, Queueable;

    public function __construct()
    {}

    /**
     * Handle the event.
     *
     * @param  OrderPaid  $event
     * @return void
     */
    public function handle(OrderPaid $event): void
    {
        if (is_null($event->orderId) && is_null($event->order)) {
            return;
        }

        if (is_null($event->order)) {
            $event->order = Order::query()->where('id', '=', $event->orderId)->first();
        }

        if ($event->order) {
            $items = OrderItem::where('order_id', $event->orderId)
                ->with([
                    'giftCardOrder:id,total_price,gift_card_id',
                    'giftCardOrder.giftCard:id,currency',
                    'product:id,currency,country',
                ])->get();

            $vatService = new AdminVatService();
            $response = $vatService->calculateItemVat($items);

            $this->createVatRecord($event->order->id, $response[0], $event->order->currency);
        }
    }

    public function createVatRecord($orderId, $totalVat, $currency): void
    {
        PurchasedItemVat::query()->create([
            'order_id' => $orderId,
            'amount' => $totalVat,
            'currency' => $currency,
        ]);
    }
}
