<?php

namespace App\Http\Controllers\API\Business;

use App\Http\Controllers\Controller;
use App\Http\Requests\PayForOrderRequest;
use App\Http\Requests\StoreBusinessCardRequest;
use App\Models\BizCardPaymentChecker;
use App\Models\PaymentGatewayOption;
use App\Models\PaymentTransaction;
use App\Services\Business\BusinessBusinessCardService;
use App\Services\Business\BusinessStorefrontService;
use App\Services\Payment_Integration\PaymentIntegration;
use Exception;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;
use Psr\Container\ContainerExceptionInterface;
use Psr\Container\NotFoundExceptionInterface;
use App\Traits\DBQueryTrait;
use App\Traits\GetAuthUserProfileTrait;



class BusinessBusinessCardController extends Controller
{
    protected $businessbusinessCardService;
    use GetAuthUserProfileTrait;
    use DBQueryTrait;


    public function __construct(BusinessBusinessCardService $businessbusinessCardService)
    {
        $this->businessbusinessCardService = $businessbusinessCardService;
    }


    public function getBusinessCardsByBusinessId(Request $request)
    {
        $businessCards = $this->businessbusinessCardService->getBusinessCardsByBusinessId();
        return response()->json($businessCards);
    }



    public function getByStoreId(Request $request, $store_id)

    {
        $businessCards = $this->businessbusinessCardService->getBusinessCardsByStoreId($store_id);

        return APIResponse::success($businessCards, 'Business cards retrieved successfully');
    }


   public function payForBusinessCard(PayForOrderRequest $request, $storeId): JsonResponse
{
    $businessId = request()->user['id'];

    // Find or create record for this storefront
    $slotChecker = BizCardPaymentChecker::query()
        ->where('storefront_id', $storeId)
        ->first();

    // If this storefront already exists in checker
    if ($slotChecker) {
        // If they already have a free trial and unused paid slot
        if ($slotChecker->has_used_free_trial === true && $slotChecker->unused_paid_slot > 0) {
            return response()->json([
                'message' => "You already have an unused paid business card slot for this store."
            ], 403);
        }
    } else {
        // Count free trials used by this business across all storefronts
        $freeTrialUsed = BizCardPaymentChecker::query()
            ->where('business_id', $businessId)
            ->where('has_used_free_trial', true)
            ->exists();

        if (!$freeTrialUsed) {
            // First time → give free slot
            BizCardPaymentChecker::create([
                'business_id' => $businessId,
                'storefront_id' => $storeId,
                'has_used_free_trial' => true,
            ]);


            return response()->json([
                'message' => "You have a free business card slot."
            ]);
        }

        // Otherwise → paid slot required
        BizCardPaymentChecker::create([
            'business_id' => $businessId,
            'storefront_id' => $storeId,
            'has_used_free_trial' => false,
            'unused_paid_slot' => 1,
        ]);
    }

    // Validate payment option
    $paymentGatewayOption = PaymentGatewayOption::query()
        ->where('slug', $request->input('payment_option'))
        ->first();

    if (!$paymentGatewayOption) {
        return response()->json(['message' => 'Payment gateway option not found.'], 404);
    }

    // Find storefront
    $storeService = new BusinessStorefrontService();
    $storefront = $storeService->findByIdOrUuid($storeId);

    if (!$storefront) {
        return response()->json(['message' => 'Storefront not found.'], 404);
    }

    // If already paid, block duplicate
    if ($storefront->payments()->where('status', 'successful')->exists()) {
        return response()->json([
            'message' => 'Storefront business card has already been paid for. Contact admin for assistance.'
        ]);
    }

    // Proceed with payment
    $paymentService = new PaymentIntegration();

    try {
        $responseArray = $paymentService->checkOutWithPayOption($storefront, $paymentGatewayOption, 'store');

        return response()->json([
            'error' => $responseArray['error'],
            'message' => $responseArray['message'],
            'checkout_url' => $responseArray['checkout_url']
        ], $responseArray['error'] ? 422 : 200);

    } catch (NotFoundExceptionInterface|ContainerExceptionInterface $e) {
        Log::error($e);
        return response()->json(['error' => $e->getMessage()], 422);
    }
}


    // /**
    //  * @throws Exception
    //  */
    // public function createBusinessCard(StoreBusinessCardRequest $request, $storeId): JsonResponse
    // {
    //     // Retrieve validated data
    //     $data = $request->validated();

    //     //check if there is free slot
    //     $slotChecker = BizCardPaymentChecker::query()
    //         ->where('business_id', request()->user['id'])
    //         ->where('storefront_id', $storeId)
    //         ->first();

    //     if (!$slotChecker) {
    //         $has_used_free_trial = BizCardPaymentChecker::query()->where('business_id', request()->user['id'])
    //             ->where('has_used_free_trial', true)
    //             ->exists();
    //         if ($has_used_free_trial) {
    //             return response()->json(
    //                 ['message' => "You kindly pay to create another business card for this store.", "need_payment" => true], 403
    //             );
    //         } else {
    //             BizCardPaymentChecker::query()->create([
    //                 'business_id' => request()->user['id'],
    //                 'storefront_id' => $storeId,
    //                 'has_used_free_trial' => false,
    //                 'unused_paid_slot' => 0,
    //             ]);
    //         }
    //     } else {
    //         if ($slotChecker->has_used_free_trial === true && $slotChecker->unused_paid_slot === 0) {
    //             return response()->json(
    //                 ['message' => "Kindly pay to create another business card for this store.", "need_payment" => true], 403
    //             );
    //         }
    //     }

    //     // Create the business card using the service
    //     $businessCard = $this->businessbusinessCardService->createBusinessCard($data, $storeId);

    //     if ($slotChecker->has_used_free_trial === false) {
    //         $slotChecker->has_used_free_trial = true;
    //         $slotChecker->save();
    //     } else {
    //         if ($slotChecker->has_used_free_trial === true && $slotChecker->unused_paid_slot > 0) {
    //             $slotChecker->unused_paid_slot = $slotChecker->unused_paid_slot - 1;
    //             $slotChecker->save();
    //         }
    //     }

    //     // Return a successful JSON response
    //     return response()->json([
    //         'business_card' => $businessCard,
    //         'business_card_logo_url' => Storage::url($businessCard->business_card_logo),
    //         'image_url' => Storage::url($businessCard->image),
    //     ], 201);
    // }
    
    
    /**
 * @throws Exception
 */
  public function createBusinessCard(StoreBusinessCardRequest $request, $storeId): JsonResponse
{
    
    $data = $request->validated();
     // get user profile via your trait
    $token = request()->bearerToken();
    $userProfile = $this->getAuthUserProfile($token);
    $businessId = $userProfile['id'];

    // Safely get or create the single row per business
    $slotChecker = BizCardPaymentChecker::query()->firstOrCreate(
        ['business_id' => $businessId],
        [
            'storefront_id' => $storeId,
            'has_used_free_trial' => false,
            'unused_paid_slot' => 0,
        ]
    );

    // Check if free trial has already been used or paid slots are exhausted for this storefront
    if (
        ($slotChecker->has_used_free_trial && $slotChecker->storefront_id !== $storeId && $slotChecker->unused_paid_slot === 0) || 
        ($slotChecker->storefront_id === $storeId && $slotChecker->has_used_free_trial && $slotChecker->unused_paid_slot === 0)   
    ) {
        return response()->json([
            'message' => "Kindly pay to create another business card for this store.",
            'need_payment' => true
        ], 403);
    }

    // Create the business card
    $businessCard = $this->businessbusinessCardService->createBusinessCard($data, $storeId);

    // Update slot usage
    if (!$slotChecker->has_used_free_trial) {
        $slotChecker->has_used_free_trial = true;
        $slotChecker->storefront_id = $storeId; 
        $slotChecker->save();
    } elseif ($slotChecker->unused_paid_slot > 0) {
        $slotChecker->unused_paid_slot -= 1;
        $slotChecker->storefront_id = $storeId; 
        $slotChecker->save();
    }

    return response()->json([
        'business_card' => $businessCard,
        'business_card_logo_url' => Storage::url($businessCard->business_card_logo),
        'image_url' => Storage::url($businessCard->image),
    ], 201);
}

// // Update Business Card
//     public function updateBusinessCard(Request $request, $businessCardSlug, $storeId)
//     {
//         $data = $request->all();

//         $result = $this->businessbusinessCardService->updateBusinessCard($data, $storeId, $businessCardSlug);

//         return response()->json($result);
//     }

/**
 * Update Business Card
 */
    public function updateBusinessCard(Request $request, $businessCardSlug, $storeId): JsonResponse
    {
        $data = $request->all();
    
        // get user profile via your trait
        $token = request()->bearerToken();
        $userProfile = $this->getAuthUserProfile($token);
    
        if (!$userProfile || !isset($userProfile['id'])) {
            return response()->json([
                'message' => 'Unable to retrieve authenticated user profile.',
            ], 401);
        }
    
        $businessId = $userProfile['id'];
    
        $result = $this->businessbusinessCardService->updateBusinessCard($data, $storeId, $businessCardSlug, $businessId);
    
        return response()->json($result, $result['status'] ?? 200);
    }



    public function getBusinessCard(Request $request, $businessCardSlug, $storeId)
    {
        $result = $this->businessbusinessCardService->getBusinessCard($businessCardSlug, $storeId);
        return response()->json($result);
    }

}
