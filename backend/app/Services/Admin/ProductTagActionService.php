<?php

namespace App\Services\Admin;

use App\Models\Cart;
use App\Models\CartItem;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;

class ProductTagActionService
{
    public function applyTagActionsToOrder(Cart|Order|array|Model $order): Cart|Order|Model
    {
        $totalDiscount = $this->applyTagActionsToEachItems($order);
        $order->discount_amount = $totalDiscount;
        return $order;
    }

    public function applyTagActionsToEachItems(Cart|Order|array|Model $order): float|int
    {
        $totalDiscount = 0;
        $appliedGroupSales = [];

        foreach ($order->items as $item) {
            if (!is_null($item->product_id)) {
                $product = Product::with('productTags')->where('id', $item->product_id)->first();
                if (!$product) {
                    continue;
                }

                foreach ($product->productTags as $tag) {
                    if (!$tag->is_active) {
                        continue;
                    }
                    if (in_array($tag->id, $appliedGroupSales)) {
                        continue;
                    }

                    $actionDataArray = $tag->action_data;
                    if (array_key_exists('start_time', $actionDataArray) && array_key_exists('end_time', $actionDataArray)) {
                        if (Carbon::parse($actionDataArray['start_time'])->greaterThan(now())) {
                            continue;
                        }
                        if (Carbon::parse($actionDataArray['end_time'])->lessThan(now())) {
                            continue;
                        }
                    }
                    if (array_key_exists('group_sales', $actionDataArray)) {
                        if ($actionDataArray['group_sales'] === true) {
                            $productsWithTag = DB::table('product_product_tag')
                                ->where('product_tag_id', $tag->id)
                                ->select('product_id')
                                ->get()
                                ->pluck('product_id')
                                ->toArray();
                            if (!empty($productsWithTag)) {
                                $filterByTagProductsItem = $order->items->filter(function (CartItem|OrderItem $value, int $key) use ($productsWithTag) {
                                    return in_array($value->product_id, $productsWithTag);
                                });
                                $filteredProductCount = count($filterByTagProductsItem);
                                if ($filteredProductCount === count($productsWithTag)) {
                                    $itemTotalSum = $filterByTagProductsItem->sum('price');
                                    $discountAmount = $this->processDiscountActions($actionDataArray, $itemTotalSum);
                                    $deductedAmountFromCartItems = round($discountAmount / $filteredProductCount, 2);
                                    foreach ($filterByTagProductsItem as $cartItem) {
                                        $cartItem->discounted_amount = $cartItem->discounted_amount + $deductedAmountFromCartItems;
                                        $cartItem->save();
                                    }
                                    $totalDiscount += $discountAmount;
                                    $appliedGroupSales[] = $tag->id;
                                }
                            }
                        }
                    } else {
                        $discountAmount = $this->processDiscountActions($actionDataArray, $item->price);
                        $item->discounted_amount += $discountAmount;
                        $totalDiscount += $discountAmount;
                    }
                }
            }
        }
        return $totalDiscount;
    }

    /**
     * @param $actionDataArray
     * @param $amount
     * @return float|int
     */
    public function processDiscountActions($actionDataArray, $amount): float|int
    {
        if (array_key_exists('discount_percentage', $actionDataArray)) {
            $discountAmount = ($amount * $actionDataArray['discount_percentage']) / 100;
        } elseif (array_key_exists('discount_amount', $actionDataArray)) {
            $discountAmount = $actionDataArray['discount_amount'];
        } else {
            $discountAmount = 0;
        }
        return $discountAmount;
    }
}
