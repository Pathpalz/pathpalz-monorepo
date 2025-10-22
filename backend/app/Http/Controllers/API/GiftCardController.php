<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\GiftCard;
use App\Services\GiftCardService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class GiftCardController extends Controller
{
    protected GiftCardService $giftCardService;

    public function __construct(GiftCardService $giftCardService)
    {
        $this->giftCardService = $giftCardService;
    }

    public function index(Request $request): JsonResponse
    {
        $request->validate([
            'occasion' => 'nullable|exists:occasions,id',
        ]);

        try {
            $perPage = (int) $request->query('per_page', 15);
            $occasion = $request->query('occasion');

            $query = GiftCard::query()->active()->with('occassion');

            if ($occasion) {
                $query->where('occasion_id', $occasion);
            }

            $giftCards = $query->paginate($perPage);

            return response()->json($giftCards);
        } catch (\Exception $e) {
            return response()->json(['error' => 'An error occurred: ' . $e->getMessage()], 400);
        }
    }

    // Get a specific gift card by ID

    /**
     * @throws \Exception
     */
    public function show($id): JsonResponse
    {
        return response()->json($this->giftCardService->getGiftCardPerId($id));
    }
    
    
    
    public function getByOccasion(Request $request)
    {
        $occasion = $request->query('occasion');

        if (!$occasion) {
            return response()->json(['error' => 'Occasion is required'], 422);
        }

        $giftCards = $this->giftCardService->getGiftCardsByOccasion($occasion);
        return response()->json(['data' => $giftCards]);
    }

    public function getByPrice(Request $request)
    {
        $min = $request->query('min');
        $max = $request->query('max');

        $giftCards = $this->giftCardService->getGiftCardsByPrice($min, $max);
        return response()->json(['data' => $giftCards]);
    }
    
    
    
}
