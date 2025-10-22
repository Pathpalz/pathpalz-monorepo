<?php

namespace App\Http\Controllers\API\User;

use App\Http\Controllers\Controller;
use App\Http\Requests\GiftCardTransferRequest;
use App\Http\Requests\PurchaseGiftCardRequest;
use App\Models\GiftCard;
use App\Services\UserGiftCardService;
use Exception;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Log;

class UserGiftCardController extends Controller
{
    protected $giftCardService;

    public function __construct(UserGiftCardService $giftCardService)
    {
        $this->giftCardService = $giftCardService;
    }

    /**
     * Purchase a gift card (Customer).
     * @throws Exception
     */
    public function purchase(PurchaseGiftCardRequest $request, int $giftCardId): JsonResponse
    {
        $giftCard = GiftCard::query()->where('id', $giftCardId)->first();
        if (!$giftCard) {
            return response()->json(['error' => "Gift Card not found"], 404);
        }
        return $this->giftCardService->purchaseGiftCard($giftCard, $request);
    }

    public function getActivities(Request $request): JsonResponse
    {
        $request->validate([
            'per_page' => 'nullable|integer|min:1',
        ]);

        return response()->json($this->giftCardService->getActivities($request));
    }

    public function getStatistics(): JsonResponse
    {
        return response()->json($this->giftCardService->getStatistics());
    }

    /**
     * Redeem a gift card (Customer).
     */
    public function redeem(string $giftCardCode)
    {
        $giftCard = $this->giftCardService->redeemGiftCard($giftCardCode);

        return response()->json([
            'message' => 'Gift card redeemed successfully.',
            'gift_card' => $giftCard
        ]);
    }

    /**
     * @throws Exception
     */
    public function applyToAccount(string $giftCardCode): JsonResponse
    {
        list($message, $giftCard) = $this->giftCardService->claimGiftCard($giftCardCode);

        return response()->json([
            'message' => $message,
            'gift_card' => $giftCard
        ]);
    }

    /**
     * Transfer a gift card to another user (Customer).
     */
    public function transfer(GiftCardTransferRequest $request, int $giftCardId)
    {
        $giftCard = $this->giftCardService->transferGiftCard($giftCardId, $request->recipient_user_id);

        return response()->json([
            'message' => 'Gift card transferred successfully.',
            'gift_card' => $giftCard
        ]);
    }

    // Get a specific gift card by ID
    // public function getGiftCardById(int $id)
    // {
    //     return $this->giftCardService->getGiftCardById($id);
    // }


    public function getGiftCardById($id)
    {
        $id = (int) $id;
        return $this->giftCardService->getGiftCardById($id);
    }

    // Get gift cards received by the authenticated user
    public function getReceivedGiftCards(Request $request)
    {
        return $this->giftCardService->getReceivedGiftCards($request->per_page);
    }
}

