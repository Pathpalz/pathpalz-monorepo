<?php

namespace App\Http\Controllers\API\Dispatch;

use App\Helpers\AgeRestrictedProductChecker;
use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\OrderBuyerIdentity;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class DispatchedOrderController extends Controller
{
    public function collectBuyerIdentity(Request $request): JsonResponse
    {
        //TODO::Check delivery agent is assigned to the order and valid agent

        $validatedData = $request->validate([
            'order' => 'required|string|exists:orders,slug',
            'name' => 'required|string|max:255',
            'phone' => 'required|string|max:20',
            'email' => 'nullable|email|max:255',
            'identity' => 'required|array|',
            'identity.*.type' => 'required|string|in:'. implode(',', $this->getIdentityTypesList()),
            'identity.*.image' => 'required|image|max:2048',
        ]);

        $order = Order::query()->where('slug', $validatedData['order'])
            ->with(['items', 'items.product', 'items.product.category', 'shippingAddress'])
            ->first();

        if ($order->currency === "NGN" || $order->shippingAddress->country === "Nigeria") {
            return response()->json(['message' => 'Identity collection is not required for orders in Nigeria.'], 422);
        }

        $isIdentityNeeded = false;
        $ageRestrictedItemService = new AgeRestrictedProductChecker();
        foreach ($order->items as $item) {
            if (!is_null($item->product_id) && $ageRestrictedItemService->isAgeRestrictedProduct($item->product->name, $item->product->category->name)) {
                $isIdentityNeeded = true;
                break;
            }
        }
        if (!$isIdentityNeeded) {
            return response()->json(['message' => 'No age-restricted items found in the order.'], 404);
        }

        if (!empty($validatedData['identity'])) {
            foreach ($validatedData['identity'] as $identityData) {
                if (OrderBuyerIdentity::query()->where('order_id', $order->id)
                    ->where('identity_type', $identityData['type'])
                    ->exists()) {
                    continue;
                }
                $identity = $order->buyerIdentities()->create([
                    'name' => $request->input('name'),
                    'phone' => $request->input('phone'),
                    'identity_type' => $identityData['type'],
                    'email' => $request->input('email'),
                ]);
                if (isset($identityData['image'])) {
                    $identity->addMedia($identityData['image'])->toMediaCollection('buyer_identification');
                }
            }
        }
        $order->load('buyerIdentities');
        return response()->json(['message' => 'Identity information collected successfully.', 'data' => $order->buyerIdentities], 200);
    }

    public function getIdentityTypes(): JsonResponse
    {
        return response()->json([
            'types' => $this->getIdentityTypesList(),
        ]);
    }

    private function getIdentityTypesList(): array
    {
        return [
            'Passport',
            'Driving Licence',
            'Proof of Age Standards Scheme (PASS) card',
            'National Identity Card',
            'Biometric Residence Permit (BRP) / Biometric Immigration Document',
            'Voter Authority Certificate',
            "Anonymous Elector's Document",
            'Ministry of Defence Form 90',
            'Ministry of Defence Form 100',
            "Older Person's Bus Pass",
            "Disabled Person's Bus Pass",
            '60+ London Oyster Photocard',
            'Freedom Pass',
            '60 and Over Welsh Concessionary Travel Card',
            "Disabled Person's Welsh Concessionary Travel Card",
            'Senior SmartPass',
            "Registered Blind SmartPass or Blind Person's SmartPass",
            'War Disablement SmartPass',
            'Half Fare SmartPass',
            'National Entitlement Card',
            'Electoral Identity Card',
            'Residence Permit',
        ];
    }
}
