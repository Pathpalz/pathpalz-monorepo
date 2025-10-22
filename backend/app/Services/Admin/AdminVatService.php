<?php

namespace App\Services\Admin;

use App\Models\CartItem;
use App\Models\OrderItem;
use App\Models\PurchasedItemVat;
use App\Models\Vat;
use App\Traits\CurrencyTrait;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Log;


class AdminVatService
{
    use CurrencyTrait;

    public function getListOfVats(Request $request): LengthAwarePaginator
    {
        $per_page = $request->input('per_page', 30);

        return Vat::query()->paginate($per_page);
    }

    public function listPurchasedItemVats(Request $request): LengthAwarePaginator
    {
        $per_page = $request->input('per_page', 30);

        return PurchasedItemVat::query()->with(['orderItem', 'orderItem.product:id,name'])->paginate($per_page);
    }

    public function getVat($slug): ?Vat
    {
        return Vat::where('slug', $slug)->first();
    }

    public function createVat(Request $request): Vat
    {
        $percentage = $request->input('percentage', 0);
        $amount = $request->input('amount', 0);
        $currency = $request->input('currency');
        if (!$currency || !in_array($currency, self::$currencies)) {
            $formattedCountry = str_replace(' ', '_', strtolower($request->input('country')));
            $currency = self::$countryCurrencyMap[$formattedCountry];
        }

        return Vat::create([
            'slug' => Str::uuid(),
            'country' => $request->input('country'),
            'currency' => $currency,
            'expires_at' => $request->input('expires_at'),
            'percentage' => $percentage,
            'amount' => $amount,
        ]);
    }

    public function updateVat(Request $request, Vat $vat): Vat
    {
        $percentage = $request->input('percentage', 0);
        $amount = $request->input('amount', 0);
        $currency = $request->input('currency');
        if (!$currency || !in_array($currency, self::$currencies)) {
            $formattedCountry = str_replace(' ', '_', strtolower($request->input('country')));
            $currency = self::$countryCurrencyMap[$formattedCountry];
        }

        $vat->update([
            'country' => $request->input('country'),
            'currency' => $currency,
            'expires_at' => $request->input('expires_at'),
            'percentage' => $percentage,
            'amount' => $amount,
        ]);
        return $vat->refresh();
    }

    // public function calculateItemVat($items): array
    // {
    //     $totalLocalEstimatedTime = 0;
    //     $totalForeignEstimatedTime = 0;

    //     $vats = Vat::query()
    //         ->where('expires_at', '=', null)
    //         ->orWhere('expires_at', '>', now())
    //         ->get();

    //     $totalOrderVat = 0;
    //     foreach ($items as $item) {
    //         if ($item->giftCardOrder) {
    //             $vat = $vats->where('currency', $item->giftCardOrder->giftCard->currency)->first();
    //             if ($vat) {
    //                 if ($vat->percentage > 0) {
    //                     $totalOrderVat += ($item->giftCardOrder->total_price * $vat->percentage) / 100;
    //                 } else {
    //                     $totalOrderVat += $vat->amount;
    //                 }
    //             }
    //         }

    //         if ($item->product) {
    //             $vat = $vats->where('currency', $item->product->currency)->first();
    //             if ($vat) {
    //                 $price = $item->rate * $item->quantity;
    //                 if ($vat->percentage > 0) {
    //                     $totalOrderVat += ($price * $vat->percentage) / 100;
    //                 } else {
    //                     $totalOrderVat += $vat->amount;
    //                 }
    //             }
    //             if ($item->product->is_global) {
    //                 if ($item->currency != $item->product->currency) {
    //                     $totalForeignEstimatedTime += $item->product->global_delivery_estimate;
    //                 }
    //             } else {
    //                 $totalLocalEstimatedTime += $item->product->local_delivery_estimate;
    //             }
    //         }
    //     }
    //     return [$totalOrderVat, $totalLocalEstimatedTime, $totalForeignEstimatedTime];
    // }
    
//     public function calculateItemVat($items): array
// {
//     // Ensure $items is always a collection to prevent foreach errors
//     $items = $items ?? collect();

//     // Log items for debugging
//     Log::info('Calculating VAT for items', [
//         'count' => $items->count(),
//         'items' => $items->map(function($item) {
//             return [
//                 'id' => $item->id ?? null,
//                 'product_id' => $item->product_id ?? null,
//                 'gift_card_order_id' => $item->giftCardOrder->id ?? null,
//                 'currency' => $item->currency ?? null,
//                 'rate' => $item->rate ?? null,
//                 'quantity' => $item->quantity ?? null
//             ];
//         })->toArray()
//     ]);

//     $totalLocalEstimatedTime = 0;
//     $totalForeignEstimatedTime = 0;

//     $vats = Vat::query()
//         ->whereNull('expires_at')
//         ->orWhere('expires_at', '>', now())
//         ->get();

//     $totalOrderVat = 0;

//     foreach ($items as $item) {
//         // VAT for gift cards
//         if ($item->giftCardOrder && $item->giftCardOrder->giftCard) {
//             $vat = $vats->where('currency', $item->giftCardOrder->giftCard->currency)->first();
//             if ($vat) {
//                 $totalOrderVat += ($vat->percentage > 0)
//                     ? ($item->giftCardOrder->total_price * $vat->percentage) / 100
//                     : $vat->amount;
//             }
//         }

//         // VAT for products
//         if ($item->product) {
//             $vat = $vats->where('currency', $item->product->currency)->first();
//             if ($vat) {
//                 $price = ($item->rate ?? 0) * ($item->quantity ?? 0);
//                 $totalOrderVat += ($vat->percentage > 0) ? ($price * $vat->percentage) / 100 : $vat->amount;
//             }

//             // Estimate delivery time
//             if ($item->product->is_global) {
//                 if (($item->currency ?? null) != $item->product->currency) {
//                     $totalForeignEstimatedTime += $item->product->global_delivery_estimate ?? 0;
//                 }
//             } else {
//                 $totalLocalEstimatedTime += $item->product->local_delivery_estimate ?? 0;
//             }
//         }
//     }

//     return [$totalOrderVat, $totalLocalEstimatedTime, $totalForeignEstimatedTime];
// }

public function calculateItemVat($items): array
{
    // Ensure $items is always a collection to prevent foreach errors
    $items = $items ?? collect();

    // Log items for debugging
    Log::info('Calculating VAT for items', [
        'count' => $items->count(),
        'items' => $items->map(function($item) {
            return [
                'id' => $item->id ?? null,
                'product_id' => $item->product_id ?? null,
                'gift_card_order_id' => $item->giftCardOrder->id ?? null,
                'currency' => $item->currency ?? null,
                'rate' => $item->rate ?? null,
                'quantity' => $item->quantity ?? null
            ];
        })->toArray()
    ]);

    $totalLocalEstimatedTime = 0;
    $totalForeignEstimatedTime = 0;

    $vats = Vat::query()
        ->whereNull('expires_at')
        ->orWhere('expires_at', '>', now())
        ->get();

    $totalOrderVat = 0;

    foreach ($items as $item) {
        // VAT for gift cards
        if ($item->giftCardOrder && $item->giftCardOrder->giftCard) {
            $vat = $vats->where('currency', $item->giftCardOrder->giftCard->currency)->first();
            if ($vat) {
                $totalOrderVat += ($vat->percentage > 0)
                    ? ($item->giftCardOrder->total_price * $vat->percentage) / 100
                    : $vat->amount;
            }
        }

        // VAT for products
        if ($item->product) {
            $vat = $vats->where('currency', $item->product->currency)->first();
            if ($vat) {
                $price = ($item->rate ?? 0) * ($item->quantity ?? 0);
                $totalOrderVat += ($vat->percentage > 0) ? ($price * $vat->percentage) / 100 : $vat->amount;
            }

            // Estimate delivery time
            if ($item->product->is_global) {
                if (($item->currency ?? null) != $item->product->currency) {
                    $totalForeignEstimatedTime += $item->product->global_delivery_estimate ?? 0;
                }
            } else {
                $totalLocalEstimatedTime += $item->product->local_delivery_estimate ?? 0;
            }
        }
    }

    return [$totalOrderVat, $totalLocalEstimatedTime, $totalForeignEstimatedTime];
}



}
