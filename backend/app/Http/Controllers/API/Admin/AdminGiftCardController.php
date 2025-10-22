<?php

namespace App\Http\Controllers\API\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\GiftCardCreateRequest;
use App\Http\Requests\GiftCardUpdateRequest;
use App\Http\Requests\GiftCardTransferRequest;
use App\Http\Requests\PlatformLimitRequest;
use App\Services\Admin\AdminGiftCardService;
use Exception;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class AdminGiftCardController extends Controller
{
    protected $giftCardService;

    public function __construct(AdminGiftCardService $giftCardService)
    {
        $this->giftCardService = $giftCardService;
    }

    /**
     * Create a new gift card (Business/Admin only).
     * @throws Exception
     */
    public function create(GiftCardCreateRequest $request): JsonResponse
    {
        $giftCard = $this->giftCardService->createGiftCard($request->validated());

        return response()->json([
            'message' => 'Gift card created successfully.',
            'gift_card' => $giftCard,
        ], 201);
    }
    
    
    public function update(GiftCardUpdateRequest $request, int $id): JsonResponse
{
    $giftCard = $this->giftCardService->updateGiftCard($id, $request->validated());

    return response()->json([
        'message' => 'Gift card updated successfully.',
        'gift_card' => $giftCard,
    ], 200);
}



    public function getGiftCardsByBusinessId(Request $request, $businessId): JsonResponse
    {
        try {
            // Use the service to fetch gift cards
            $giftCards = $this->giftCardService->getGiftCardsByBusinessId($businessId);

            // Check if gift cards exist
            if ($giftCards->isEmpty()) {
                return response()->json([
                    'success' => false,
                    'message' => 'No gift cards found for the provided business.',
                ], 404);
            }

            return response()->json([
                'success' => true,
                'message' => 'Gift cards retrieved successfully.',
                'data' => $giftCards,
            ], 200);
        } catch (Exception $e) {
            // Log the error
            Log::error('Error fetching gift cards: ' . $e->getMessage());

            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch gift cards.',
                'error' => $e->getMessage(),
            ], 500);
        }
    }

    /**
     * View stats for the business's gift cards (Business only).
     */
    public function viewGiftCardStats(Request $request): JsonResponse
    {
        $stats = $this->giftCardService->viewGiftCardStats();

        return response()->json([
            'message' => 'Gift card stats fetched successfully.',
            'stats' => $stats
        ]);
    }

    /**
     * Admin: View all gift card transactions.
     */
    public function getAdminTransactions(Request $request)
    {
        $transactions = $this->giftCardService->getAdminTransactions();

        return response()->json([
            'message' => 'All gift card transactions fetched successfully.',
            'transactions' => $transactions
        ]);
    }


    /**
     * Admin: Set platform-wide limit for gift cards.
     */
    public function setPlatformLimit(PlatformLimitRequest $request)
    {
        return $this->giftCardService->setPlatformLimit($request->validated());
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
    

    // Get all gift cards
    public function getAllGiftCards(Request $request)
    {
        return $this->giftCardService->getAllGiftCards();
    }

    // Get a specific gift card by ID
   public function getGiftCardById($giftCardId, Request $request)
    {
        return $this->giftCardService->getGiftCardById((int) $giftCardId);
    }


    // Get gift cards created by the authenticated user
    public function getCreatedGiftCards(Request $request)
    {
        return $this->giftCardService->getCreatedGiftCards();
    }

    public function getAllLimit(): JsonResponse
    {
        $giftCardLimits = $this->giftCardService->getAllLimit();
        return response()->json(['data' => $giftCardLimits], 200);
    }

    public function createLimit(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'max_limit' => 'nullable|string|max:255',
            'min_limit' => 'nullable|string|max:255',
        ]);

        $giftCardLimit = $this->giftCardService->createLimit($validated);

        return response()->json(['message' => 'Gift card limit created successfully', 'data' => $giftCardLimit], 201);
    }

    public function showAUniqueLimit(int $id): JsonResponse
    {
        $giftCardLimit = $this->giftCardService->showAUniqueLimit($id);

        if (!$giftCardLimit) {
            return response()->json(['error' => 'Gift card limit not found'], 404);
        }

        return response()->json(['data' => $giftCardLimit], 200);
    }

    public function updateLimit(Request $request, int $id): JsonResponse
    {
        $giftCardLimit = $this->giftCardService->getById($id);

        if (!$giftCardLimit) {
            return response()->json(['error' => 'Gift card limit not found'], 404);
        }

        $validated = $request->validate([
            'max_limit' => 'nullable|string|max:255',
            'min_limit' => 'nullable|string|max:255',
        ]);

        $updatedGiftCardLimit = $this->giftCardLimitService->updateLimit($giftCardLimit, $validated);

        return response()->json(['message' => 'Gift card limit updated successfully', 'data' => $updatedGiftCardLimit], 200);
    }

}

