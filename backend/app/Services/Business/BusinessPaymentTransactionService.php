<?php

namespace App\Services\Business;

use App\Models\OrderItem;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Carbon;

class BusinessPaymentTransactionService
{
    // public function getTransactions(array $filterData): LengthAwarePaginator
    // {
    //     $perPage = $filterData['per_page'] ?? 15;

    //     $query = OrderItem::query()
    //         ->leftJoin('products', 'products.id', '=', 'order_items.product_id')
    //         ->leftJoin('orders', 'orders.id', '=', 'order_items.order_id')
    //         ->leftJoin('users', 'users.id', '=', 'orders.user_id')
    //         ->leftJoin('payment_transactions', function ($join) {
    //             $join->on('payment_transactions.payable_id', '=', 'orders.id')
    //                 ->where('payment_transactions.payable_type', '=', 'App\Models\Order');
    //         });

    //     if (isset($filterData['start_date']) && isset($filterData['end_date'])) {
    //         $start_date = Carbon::parse($filterData['start_date'])->startOfDay();
    //         $end_date = Carbon::parse($filterData['end_date'])->endOfDay();
    //         $query->whereBetween('payment_transactions.date', [$start_date, $end_date]);
    //     }

    //     if (isset($filterData['status'])) {
    //         $query->where('payment_transactions.status', $filterData['status']);
    //     }

    //     return $query->where('products.business_id', '=', request()->user['id'])
    //         ->with(['product:id'])
    //         ->paginate($perPage);
    // }
    
//     public function getTransactions(array $filterData): LengthAwarePaginator
// {
//     $perPage = $filterData['per_page'] ?? 15;

//     $query = OrderItem::query()
//         ->select([
//             'order_items.*',
//             'orders.status as order_status',               
//             'payment_transactions.status as transaction_status', 
//             'payment_transactions.date as transaction_date',
//             'payment_transactions.id as transaction_id',
//         ])
//         ->leftJoin('products', 'products.id', '=', 'order_items.product_id')
//         ->leftJoin('orders', 'orders.id', '=', 'order_items.order_id')
//         ->leftJoin('users', 'users.id', '=', 'orders.user_id')
//         ->leftJoin('payment_transactions', function ($join) {
//             $join->on('payment_transactions.payable_id', '=', 'orders.id')
//                 ->where('payment_transactions.payable_type', '=', 'App\Models\Order');
//         });

//     if (isset($filterData['start_date']) && isset($filterData['end_date'])) {
//         $start_date = Carbon::parse($filterData['start_date'])->startOfDay();
//         $end_date = Carbon::parse($filterData['end_date'])->endOfDay();
//         $query->whereBetween('payment_transactions.date', [$start_date, $end_date]);
//     }

//     if (isset($filterData['status'])) {
//         $query->where('payment_transactions.status', $filterData['status']);
//     }

//     return $query->where('products.business_id', '=', request()->user['id'])
//         ->with(['product:id'])
//         ->paginate($perPage);
// }

    public function getTransactions(array $filterData): LengthAwarePaginator
    {
        $perPage = $filterData['per_page'] ?? 15;
    
        $query = OrderItem::query()
            ->select([
                'order_items.*',
                'orders.status as order_status',
                'payment_transactions.status as transaction_status',
                'payment_transactions.date as transaction_date',
                'payment_transactions.id as transaction_id',
            ])
            ->leftJoin('products', 'products.id', '=', 'order_items.product_id')
            ->leftJoin('orders', 'orders.id', '=', 'order_items.order_id')
            ->leftJoin('users', 'users.id', '=', 'orders.user_id')
            ->leftJoin('payment_transactions', function ($join) {
                $join->on('payment_transactions.payable_id', '=', 'orders.id')
                    ->where('payment_transactions.payable_type', '=', 'App\Models\Order');
            });
    
        // Apply filters
        if (!empty($filterData['start_date']) && !empty($filterData['end_date'])) {
            $start_date = Carbon::parse($filterData['start_date'])->startOfDay();
            $end_date = Carbon::parse($filterData['end_date'])->endOfDay();
            $query->whereBetween('payment_transactions.date', [$start_date, $end_date]);
        }
    
        if (!empty($filterData['status'])) {
            $query->where('payment_transactions.status', $filterData['status']);
        }
    
        return $query->where('products.business_id', request()->user['id'])
            ->with('product') 
            ->paginate($perPage);
    }


    public function findByUuid(int $orderItemId, string $transactionSlug): ?OrderItem
    {
        return OrderItem::query()
            ->where('id', $orderItemId)
            ->leftJoin('products', 'products.id', '=', 'order_items.product_id')
            ->leftJoin('orders', 'orders.id', '=', 'order_items.order_id')
            ->leftJoin('users', 'users.id', '=', 'orders.user_id')
            ->leftJoin('payment_transactions', function ($join) use ($transactionSlug) {
                $join->on('payment_transactions.payable_id', '=', 'orders.id')
                     ->where('payment_transactions.payable_type', '=', 'App\Models\Order')
                     ->where('payment_transactions.slug', '=', $transactionSlug);
            })
            ->with(['product:id,name,business_id'])
            ->first();
    }



    // public function findByUuid(int $orderItemId, string $transactionSlug): object|null
    // {
    //     return OrderItem::query()
    //         ->where('id', $orderItemId)
    //         ->leftJoin('products', 'products.id', '=', 'order_items.product_id')
    //         ->leftJoin('orders', 'orders.id', '=', 'order_items.order_id')
    //         ->leftJoin('users', 'users.id', '=', 'orders.user_id')
    //         ->leftJoin('payment_transactions', function ($join) use ($transactionSlug) {
    //             $join->on('payment_transactions.payable_id', '=', 'orders.id')
    //                 ->where('payment_transactions.payable_type', '=', 'App\Models\Order')
    //                 ->where('slug', $transactionSlug);
    //         })->with(['product:id']);
    // }
}
