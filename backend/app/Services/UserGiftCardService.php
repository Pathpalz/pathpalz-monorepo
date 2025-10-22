<?php
namespace App\Services;



use App\Models\GiftCard;
use App\Models\GiftCardActivity;
use App\Models\GiftCardOrder;
use App\Models\GiftCardUser;
use App\Models\Transaction;
use App\Models\User;
use Exception;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use App\Traits\GetAuthUserProfileTrait;

//use Log;
use App\Models\GiftCardLimit;


class UserGiftCardService
{
    use GetAuthUserProfileTrait;

    /**
     * Purchase a gift card (Customer functionality).
     * @throws Exception
     */
    public function purchaseGiftCard(GiftCard $giftCard, $request): JsonResponse
    {
        $customer = request()->user['id'];

        if ($request->for === 'others' && ($request->input('quantity') !== count($request->input('emails')))) {
            return response()->json([
                'error' => 'Quantity and provided emails must be equal',
            ], 422);
        }
        $amount = $giftCard->amount * $request->quantity;

        $giftOrder = GiftCardOrder::query()->create([
            'slug' => Str::uuid(),
            'for' => $request->for,
            'quantity' => $request->quantity,
            'total_price' => $amount,
            'currency' => $giftCard->currency,
            'message' => $request->message,
            'status' => 'pending',
            'delivery_date' => $request->delivery_date,
            'delivery_emails' => $request->for === 'others' ? $request->emails : [],
            'name' => $request->name,
            'buy_now' => $request->action === 'buy_now',
            'user_id' => $customer,
            'gift_card_id' => $giftCard->id,
            'delivery_channel' => $request->delivery_channel,
        ]);
        $giftOrder->refresh();
        $cartService = new UserCartService();
        $cartService->addGiftCardOrderToCart($giftOrder, $request->user);

        // Record the transaction for the gift card purchase
        Transaction::create([
            'creator_id' => $giftCard->creator_id,
            'gift_card_id' => $giftCard->id,
            'transaction_type' => 'gift_card_purchase',
            'amount' => $amount,
            'customer_id' => $customer,
            'redeem_amount' => 0,
        ]);

        return response()->json([
            'message' => 'Gift card added to your cart successfully.',
            'redirect_to_cart' => $request->action === 'add_to_cart',
        ]);
    }

    public function redeemGiftCard(string $code, float $amount = 0)
    {
        Log::info('User Profile: ', request()->user);

        try {
            // Retrieve the gift card by code
            $giftCard = GiftCard::where('code', $code)->where('is_active', true)->first();

            if (!$giftCard) {
                throw new Exception('Invalid or inactive gift card.');
            }

            if ($giftCard->balance < $amount) {
                throw new Exception('Insufficient balance on the gift card.');
            }

            // Deduct the amount from the gift card balance
            $giftCard->balance -= $amount;
            $giftCard->save();

            // Record the transaction for the redemption
            Transaction::create([
                'customer_id' => request()->user['id'],
                'gift_card_id' => $giftCard->id,
                'transaction_type' => 'gift_card_redemption',
                'redeem_amount' => $amount,
            ]);

            return [
                'message' => 'Gift card redeemed successfully.',
                'remaining_balance' => $giftCard->balance,
            ];
        } catch (Exception $e) {
            Log::error('Error redeeming gift card: ' . $e->getMessage());
            throw $e;
        }
    }

    /**
     * @throws Exception
     */
    public function claimGiftCard(string $code)
    {
        try {
            $user = User::query()->find(request()->user['id']);
            $giftCard = GiftCardUser::query()->where('code', $code)
                ->where('email', $user->email)
                ->active()
                ->first();

            if (!$giftCard) {
                throw new Exception('Invalid or inactive gift card.');
            }

            $giftCard->update([
                'user_id' => request()->user['id'],
            ]);

            $total_balance = GiftCardUser::query()->where('user_id', request()->user['id'])->sum('balance');
            GiftCardActivity::query()->create([
                'slug' => Str::uuid(),
                'gift_card_user_id' => $giftCard->id,
                'user_id' => request()->user['id'],
                'description' => 'Gift Card Claimed',
                'amount' => $giftCard->amount,
                'balance' => $total_balance,
            ]);

            return [
                "$giftCard->amount has been successfully added to your account. You can view your balance at any time in your account settings",
                $giftCard
            ];
        } catch (Exception $e) {
            Log::error('Error claiming gift card: ' . $e->getMessage());
            throw $e;
        }
    }


    public function transferGiftCard(int $giftCardId, int $recipientUserId)
    {
        // Sender is the currently logged-in user
        $senderId = request()->user['id'];

        Log::info('User Profile: ', request()->user);

        DB::beginTransaction();

        try {
            // Fetch the gift card and recipient user details
            $giftCard = GiftCard::findOrFail($giftCardId);

            // Ensure the sender owns the gift card
            if ($giftCard->customer_id !== $senderId) {
                throw new Exception('You do not own this gift card.');
            }

            // Prevent transferring the gift card to the sender themselves
            if ($recipientUserId === $senderId) {
                throw new Exception('You cannot transfer a gift card to yourself.');
            }

            // Ensure the gift card has a valid balance
            if ($giftCard->balance <= 0) {
                throw new Exception('Gift card has no balance to transfer.');
            }

            // Update the gift card's recipient to the new user
            $giftCard->customer_id = $recipientUserId;
            $giftCard->save();

            // Record the transaction for the sender (transfer sent)
            Transaction::create([
                'creator_id' => $senderId,           // Transaction initiated by sender
                'gift_card_id' => $giftCard->id,    // The transferred gift card
                'transaction_type' => 'gift_card_transfer_sent',
                'amount' => $giftCard->balance,     // Full balance of the gift card
                'customer_id' => $recipientUserId,  // Recipient ID for tracking
            ]);

            // Record the transaction for the recipient (transfer received)
            Transaction::create([
                'creator_id' => $recipientUserId,   // Recipient of the transfer
                'gift_card_id' => $giftCard->id,    // The transferred gift card
                'transaction_type' => 'gift_card_transfer_received',
                'amount' => $giftCard->balance,     // Full balance of the gift card
                'customer_id' => $senderId,         // Sender ID for tracking
            ]);

            DB::commit();

            // Return the updated gift card details
            return $giftCard;
        } catch (Exception $e) {
            DB::rollBack();
            Log::error('Error transferring gift card: ' . $e->getMessage());
            throw $e;
        }
    }

    public function getGiftCardById($id)
    {
        return GiftCard::query()->where('id', $id)
            ->first();
    }

    public function getReceivedGiftCards($per_page = 100)
    {
        $recipientId = request()->user['id'];

        // Fetch gift cards received by the user
        return GiftCardUser::query()
            ->active()
            ->where('user_id', $recipientId)
            ->paginate($per_page);
    }

    public function getActivities($request)
    {
        $per_page = $request->query('per_page', 15);

        return GiftCardActivity::query()
            ->where('user_id', request()->user['id'])
            ->paginate($per_page);
    }

    public function getStatistics()
    {
        $balance = GiftCardUser::query()->where('user_id', request()->user['id'])->sum('balance');
        $upcoming_expirations = GiftCard::query()
            ->whereHas('giftCardUsers', function ($query) {
                $query->where('user_id', request()->user['id']);
            })
            ->whereBetween('expiration_date', [now(), now()->addDays(31)])
            ->with(['giftCardUsers' => function ($query) {
                $query->where('user_id', request()->user['id'])
                    ->select('id', 'gift_card_id', 'balance', 'slug');
            }])
            ->select('id', 'expiration_date')
            ->get();

        return [
            'balance' => $balance,
            'upcoming_expirations' => $upcoming_expirations,
        ];
    }
}
