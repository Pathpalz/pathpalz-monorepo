<?php

namespace App\Http\Controllers\API\Business;

use App\Enums\AuctionBidStatusEnum;
use App\Enums\OrderStatusEnum;
use App\Http\Controllers\Controller;
use App\Models\AuctionBid;
use App\Models\OrderItem;
use App\Models\Product;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class BusinessDashboardController extends Controller
{
    public function statistics(Request $request): JsonResponse
    {
        $request->validate([
            'start_date' => 'nullable|sometimes|date',
            'end_date' => 'nullable|sometimes|date|after_or_equal:start_date',
        ]);

        $orderStats = OrderItem::query()->whereHas('product', function ($query) {
            $query->where('business_id', '=', request()->user['id']);
        })->selectRaw("COALESCE(COUNT(CASE WHEN status = ? OR status = ? OR status = ? OR status = ? OR status = ? OR status = ? THEN 1 ELSE 0 END), 0) as total_sales,
        COALESCE(COUNT(CASE WHEN status = ? THEN 1 ELSE 0 END), 0) as total_pending_orders",
            [
                OrderStatusEnum::Confirmed->value,
                OrderStatusEnum::Paid->value,
                OrderStatusEnum::Shipped->value,
                OrderStatusEnum::In_Transit->value,
                OrderStatusEnum::Delivered_to_Customer->value,
                OrderStatusEnum::Completed->value,
                OrderStatusEnum::Processing->value,
            ])->first();

        $transactionStats = OrderItem::query()->whereNotIn('status', [
            OrderStatusEnum::Processing->value,
            OrderStatusEnum::Cancelled->value,
            OrderStatusEnum::Returned->value,
        ])->whereHas('product', function ($query) {
            $query->where('business_id', '=', request()->user['id']);
        })->select(
            DB::raw('SUM(price - discounted_amount) as total_transactions')
        )->first();

        return response()->json([
            'total_sales' => $orderStats->total_sales,
            'total_pending_orders' => $orderStats->total_pending_orders,
            'total_amount' => $transactionStats->total_transactions,
        ]);
    }

    public function getYearlySalesStats(Request $request): JsonResponse
    {
        $request->validate([
            'year' => 'nullable|sometimes|numeric',
            'storefront' => 'nullable|sometimes|numeric|exists:storefronts,id',
        ]);

        $year = $request->input('year', date('Y'));

        $monthlyStats = [];
        $userTypes = User::USERTYPE;

        for ($month = 1; $month <= 12; $month++) {
            $monthName = strtolower(date('M', mktime(0, 0, 0, $month, 10)));
            $monthlyStats[$monthName] = array_fill_keys($userTypes, 0);
        }

        $orderQuery = OrderItem::query()->whereNotNull('order_items.product_id')
            ->leftJoin('products', 'products.id', '=', 'order_items.product_id')
            ->where('products.business_id', '=', request()->user['id'])
            ->leftjoin('product_storefront', 'product_storefront.product_id', '=', 'products.id')
            ->leftjoin('orders', 'orders.id', '=', 'order_items.order_id');

        if ($request->has('storefront')) {
            $orderQuery->where('product_storefront.storefront_id', '=', $request->input('storefront'));
        }

        $results = $orderQuery->select(
            DB::raw('DATE_FORMAT(order_items.created_at, "%b") as month'),
            DB::raw('SUM(order_items.price) as total_amount'),
        )->whereYear('order_items.created_at', $year)
            ->groupBy(DB::raw('DATE_FORMAT(order_items.created_at, "%b")'))
            ->get();


        foreach ($results as $result) {
            $monthName = strtolower($result->month);
            if (isset($monthlyStats[$monthName])) {
                $monthlyStats[$monthName][$result->usertype] = $result->count;
            }
        }

        return response()->json($monthlyStats);
    }

    public function getTopSellingProducts(Request $request): JsonResponse
    {
        $request->validate([
            'year' => 'nullable|sometimes|numeric',
            'storefront' => 'nullable|sometimes|numeric|exists:storefronts,id',
        ]);

        $year = $request->input('year', date('Y'));

        $query = DB::table('order_items')
            ->select(
                'products.name',
                DB::raw('COUNT(*) as total_sales'),
            )
            ->whereIn('order_items.status', [OrderStatusEnum::Confirmed->value,
                OrderStatusEnum::Paid->value,
                OrderStatusEnum::Shipped->value,
                OrderStatusEnum::In_Transit->value,
                OrderStatusEnum::Delivered_to_Customer->value,
                OrderStatusEnum::Completed->value,
            ])
            ->whereNotNull('order_items.product_id')
            ->leftJoin('products', 'products.id', '=', 'order_items.product_id')
            ->where('products.business_id', '=', request()->user['id'])
            ->leftjoin('product_storefront', 'product_storefront.product_id', '=', 'products.id');

        if ($request->has('storefront')) {
            $query->where('product_storefront.storefront_id', '=', $request->input('storefront'));
        }

        $results = $query->whereYear('order_items.created_at', $year)
            ->groupBy('products.name')
            ->orderByDesc('total_sales')
            ->limit(5)
            ->get();

        return response()->json($results);
    }

    public function getAuctionBidStats(Request $request): JsonResponse
    {
        $request->validate([
            'auction' => 'nullable|exists:auctions,slug',
        ]);

        $auctionStats = AuctionBid::query()
            ->whereHas('auction', function ($query) use ($request) {
                $query->where('business_id', '=', request()->user['id']);
                if ($request->has('auction')) {
                    $query->where('slug', '=', $request->input('auction'));
                }
            })
            ->selectRaw("COALESCE(COUNT(*), 0) as total_bids,
            COALESCE(COUNT(CASE WHEN status = ? THEN 1 ELSE 0 END), 0) as total_won_bids,
            COALESCE(COUNT(CASE WHEN status = ? OR status = ? THEN 1 ELSE 0 END), 0) as total_lost_bids",
                [
                    AuctionBidStatusEnum::Successful->value,
                    AuctionBidStatusEnum::Outbid->value,
                    AuctionBidStatusEnum::Cancelled->value,
                ])->first();

        return response()->json($auctionStats);
    }

    public function storefrontProductAndOrderStats(Request $request): JsonResponse
    {
        $request->validate([
            'storefront' => 'required|exists:storefronts,id',
        ]);

        $productQuery = Product::query()->where('business_id', '=', request()->user['id'])
            ->leftjoin('product_storefront', 'product_storefront.product_id', '=', 'products.id');

        if ($request->has('storefront')) {
            $productQuery->where('product_storefront.storefront_id', '=', $request->input('storefront'));
        }

        $productStats = $productQuery->selectRaw("COALESCE(COUNT(*), 0) as total_products")->first();

        $orderQuery = OrderItem::query()
            ->whereNotNull('order_items.product_id')
            ->leftJoin('products', 'products.id', '=', 'order_items.product_id')
            ->where('products.business_id', '=', request()->user['id'])
            ->leftjoin('product_storefront', 'product_storefront.product_id', '=', 'products.id')
            ->leftjoin('orders', 'orders.id', '=', 'order_items.order_id');

        if ($request->has('storefront')) {
            $orderQuery->where('product_storefront.storefront_id', '=', $request->input('storefront'));
        }

        $orderStats = $orderQuery->selectRaw("COALESCE(COUNT(*), 0) as total_orders,
            COALESCE(COUNT(CASE WHEN order_items.status = ? THEN 1 ELSE 0 END), 0) as total_cancelled_orders,
            COALESCE(COUNT(CASE WHEN order_items.status = ? THEN 1 ELSE 0 END), 0) as total_shipped_orders,
            COALESCE(COUNT(CASE WHEN order_items.status = ? THEN 1 ELSE 0 END), 0) as total_delivered_orders,
            COALESCE(COUNT(CASE WHEN order_items.status = ? THEN 1 ELSE 0 END), 0) as total_completed_orders",
            [
                OrderStatusEnum::Cancelled->value,
                OrderStatusEnum::Shipped->value,
                OrderStatusEnum::Delivered_to_Customer->value,
                OrderStatusEnum::Completed->value,
            ])->first();

        return response()->json([
            'total_products' => $productStats->total_products,
            'total_orders' => $orderStats->total_orders,
            'total_cancelled_orders' => $orderStats->total_cancelled_orders,
            'total_shipped_orders' => $orderStats->total_shipped_orders,
            'total_delivered_orders' => $orderStats->total_delivered_orders + $orderStats->total_completed_orders,
        ]);
    }

    public function getInventoryStats(Request $request): JsonResponse
    {
        $request->validate([
            'storefront' => 'nullable|exists:storefronts,id',
            'product' => 'nullable|exists:products,id',
        ]);

        $storefrontId = $request->input('storefront');
        $productId = $request->input('product');

        $productsQuery = Product::query()
            ->where('business_id', '=', request()->user['id']);

        if ($request->has('storefront')) {
            $productsQuery->leftjoin('product_storefront', 'product_storefront.product_id', '=', 'products.id')
                ->where('product_storefront.storefront_id', '=', $storefrontId);
        }

        if ($request->has('product')) {
            $productsQuery->where('products.id', '=', $productId);
        }

        $inventoryStats = $productsQuery->leftJoin('order_items', 'order_items.product_id', '=', 'products.id')
            ->selectRaw("COALESCE(SUM( CASE WHEN order_items.status IN ('confirmed', 'paid', 'shipped', 'in transit', 'delivered to customer', 'completed') THEN order_items.quantity ELSE 0 END), 0) as total_sold,
            COALESCE(SUM(products.qty), 0) as total_inventory")->first();

//    CASE WHEN order_items.status IN ('confirmed', 'paid', 'shipped', 'in transit', 'delivered to customer', 'completed') THEN order_items.quantity
        //TODO:: check this
//        $totalSalesAmount = OrderItem::query()->whereNotNull('product_id')
//            ->leftJoin('products', 'products.id', '=', 'order_items.product_id')
//            ->where('products.business_id', '=', request()->user['id'])
//            ->where('order_items.status', 'completed')
//            ->where('order_items.product_id', '=', $productId)
//            ->sum('order_items.price');

        return response()->json([
            'total_unit' => $inventoryStats->total_inventory + $inventoryStats->total_sold,
            'total_sold' => (float) $inventoryStats->total_sold,
            'percentage_sold' => $inventoryStats->total_sold / ($inventoryStats->total_inventory + $inventoryStats->total_sold) * 100,
        ]);
    }
}
