<?php

namespace App\Http\Resources;

use App\Traits\CurrencyTrait;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Log;


class ProductResource extends JsonResource
{
    use CurrencyTrait;

    public function toArray($request): array
    {
        $orderedQty = $this->ordered_quantity ?? 0; 
        $remainingQty = max(0, $this->qty - $orderedQty);
        
        $data = [
            'id' => $this->id,
            'slug' => $this->slug,
            'name' => $this->name,
            'description' => $this->description,
            'sku' => $this->sku,
            'original_price' => $this->price,
            'original_symbol' => $this->original_symbol,
            'qty' => $this->qty,
            'remaining_qty' => $remainingQty,
            'brand' => $this->brand,
            'size' => $this->size,
            'status' => $this->status,
            'is_global' => (bool) $this->is_global,
            'rating' => $this->ratings_avg_score ?? 0,
            'weight' => $this->weight,
            'height' => $this->height,
            'width' => $this->width,
            'length' => $this->length,
            'volume' => $this->volume,
            'weight_unit' => $this->weight_unit,
            'dimension_unit' => $this->dimension_unit,
            'volume_unit' => $this->volume_unit,
            'currency' => $this->currency,
            'country' => $this->country,
            'category' => new CategoryResource($this->category),
            'sub_category' => new SubCategoryResource($this->subCategory),
            'image' => $this->image,
            'storefronts' => $this->storefronts,
            'variations' => $this->variations,
            'tags' => ProductTagResource::collection($this->productTags),
            'local_delivery_estimate_from' => $this->local_delivery_estimate_from,
            'local_delivery_estimate_to' => $this->local_delivery_estimate_to,
            'global_delivery_estimate_from' => $this->global_delivery_estimate_from,
            'global_delivery_estimate_to' => $this->global_delivery_estimate_to,
            'business_id' => $this->business_id,
            'created_at' => $this->created_at ? $this->created_at->toDateTimeString() : null,
        ];

        if ($this->is_global) {
            $targetCurrency = $this->getUserTargetCurrency();
            $originalCurrency = $this->currency;
            if ($targetCurrency && ($targetCurrency !== $originalCurrency)) {
                try {
                    list($rate, $convertedPrice) = $this->convertCurrency($this->reviewed_price ?? $this->price, $originalCurrency, $targetCurrency);
                    $data['price'] = round($convertedPrice, 2);
                    $data['symbol'] = self::$currencySymbols[$targetCurrency] ?? '';
                    $data['rate'] = $rate;
                } catch (\Exception $e) {
                    $data['price'] = $this->reviewed_price ?? $this->price;
                    $data['symbol'] = $this->original_symbol;
                    $data['rate'] = 1;
                    Log::error("Currency conversion failed: " . $e->getMessage());
                }
            } else {
                $data['price'] = $this->reviewed_price ?? $this->price;
                $data['symbol'] = $this->original_symbol;
                $data['rate'] = 1;
            }
        } else {
            $data['price'] = $this->reviewed_price ?? $this->price;
            $data['symbol'] = $this->original_symbol;
            $data['rate'] = 1;
        }
        return $data;
    }
}
