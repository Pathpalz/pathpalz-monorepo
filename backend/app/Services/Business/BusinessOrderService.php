<?php

namespace App\Services\Business;

use App\Enums\OrderStatusEnum;
use App\Helpers\AgeRestrictedProductChecker;
use App\Models\Order;
use App\Models\ShippingDetail;
use App\Traits\DBQueryTrait;
use App\Traits\GetAuthUserProfileTrait;
use App\Notifications\order\OrderItemsCancelledNotification;
use App\Notifications\order\OrderItemsCompletedNotification;
use App\Notifications\order\OrderItemsConfirmedNotification;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Http\JsonResponse;

class BusinessOrderService
{
    
    
    use GetAuthUserProfileTrait;
    use DBQueryTrait;
    // public function getAll(array $validatedData): LengthAwarePaginator
    // {

    //     $orderQuery = Order::query();
    //     if (!is_null($validatedData['status'])) {
    //         $orderQuery->where('status', $validatedData['status']);
    //     } else {
    //         $orderQuery->where('status', '=', OrderStatusEnum::Paid);
    //     }
    //     return $orderQuery->whereHas('items', function ($query) {
    //         $query->whereHas('product', function ($query) {
    //             $query->where('business_id', request()->user['id']);
    //         });
    //     })->with(['user:id,first_name,last_name'])->withCount(['items' => function ($query) {
    //         $query->whereHas('product', function ($query) {
    //             $query->where('business_id', request()->user['id']);
    //         });
    //     }])->paginate($validatedData['per_page'] ?? 15);
    // }


    public function getAll(array $validatedData): LengthAwarePaginator
{
    $orderQuery = Order::query();

    $status = $validatedData['status'] ?? null;

    if (!is_null($status)) {
        $orderQuery->where('status', $status);
    } else {
        $orderQuery->where('status', '=', OrderStatusEnum::Paid);
    }

    return $orderQuery->whereHas('items', function ($query) {
        $query->whereHas('product', function ($query) {
            $query->where('business_id', request()->user['id']);
        });
    })
    ->with(['user:id,first_name,last_name'])
    ->withCount(['items' => function ($query) {
        $query->whereHas('product', function ($query) {
            $query->where('business_id', request()->user['id']);
        });
    }])
    ->paginate($validatedData['per_page'] ?? 15);
}


    public function singleOrder($orderSlug): JsonResponse
    {
        $order = Order::query()
            ->where('slug', $orderSlug)
            ->orWhere('id', $orderSlug)
            ->whereHas('items', function ($query) {
                $query->whereHas('product', function ($query) {
                    $query->where('business_id', request()->user['id']);
                });
            })->with(['shippingDetails', 'user:id,first_name,last_name,phone_number', 'buyerIdentities', 'items' => function ($query) {
                $query->whereHas('product', function ($query) {
                    $query->where('business_id', request()->user['id']);
                })->with(['product:id,name', 'variation:id,color,size']);
            }])->first();
        if (!$order) {
            return response()->json(['message' => 'Order not found'], 404);
        } else {
            return response()->json($order);
        }
    }

//     public function confirmOrder($orderSlug, $validatedRequest): JsonResponse
//     {
//         $order = Order::query()
//             ->where('slug', $orderSlug)
//             ->orWhere('id', $orderSlug)
//             ->whereHas('items', function ($query) {
//                 $query->whereHas('product', function ($query) {
//                     $query->where('business_id', request()->user['id']);
//                 });
//             })->with(['user:id,first_name,last_name,phone_number,email',
//                     'items' => function ($query) {
//                         $query->whereHas('product', function ($query) {
//                             $query->where('business_id', request()->user['id']);
//                         })->with(['product:id,name,business_id,category_id', 'product.category:id,name',
//                             'product.business:id,first_name,last_name', 'variation:id,color,size'
//                         ]);
//                     }]
//             )->first();
//         if (!$order) {
//             return response()->json(['message' => 'Order not found'], 404);
//         } else {
//             $items = $order->items;
//             $username = $order->user->first_name." ".$order->user->last_name;
//             $delay = now()->addMinute();
//             if ((bool)$validatedRequest['is_confirmed'] === true) {
//                 $status = OrderStatusEnum::Confirmed;
//                 $order->status = $status;
//                 $order->save();
//                 $order->appendStatusLog($status->value);
//                 $ageRestrictedProductChecker = new AgeRestrictedProductChecker();
//                 foreach ($items as $index => $item) {
//                     $isAgeRestricted = $ageRestrictedProductChecker->isAgeRestrictedProduct($item->product->name, $item->product->category->name);
//                     $item->status = $status;
//                     $item->save();
//                     $delay = $delay->copy()->addSeconds($index * 30);
//                     $order->user->notify(new OrderItemsConfirmedNotification($order, $item, $username, $isAgeRestricted));
//                 }
//             } else {
//                 $status = OrderStatusEnum::Cancelled;
//                 $reason = !is_null($validatedRequest['reason'])
//                     ? $validatedRequest['reason']
//                     : "";
//                 foreach ($items as $index => $item) {
//                     $item->status = $status;
//                     $item->save();
//                     $delay = $delay->copy()->addSeconds($index * 30);
//                     $order->user->notify(new OrderItemsCancelledNotification($order, $item, $username, $reason));
//                 }
//             }
//             return response()->json(['message' => "Order Items have been ". $status->value]);
//         }
//     }

//     public function dispatchOrder($orderSlug, $validatedRequest): JsonResponse
//     {
//         $order = Order::query()
//             ->where('slug', $orderSlug)
//             ->orWhere('id', $orderSlug)
//             ->whereHas('items', function ($query) {
//                 $query->whereHas('product', function ($query) {
//                     $query->where('business_id', request()->user['id']);
//                 });
//             })->with(['user:id,first_name,last_name,phone_number,email',
//                     'items' => function ($query) {
//                         $query->whereHas('product', function ($query) {
//                             $query->where('business_id', request()->user['id']);
//                         })->with(['product:id,name,business_id', 'product.business:id,first_name,last_name', 'variation:id,color,size']);
//                     }]
//             )->first();

//         if (!$order) {
//             return response()->json(['message' => 'Order not found'], 404);
//         } else {
//             $orderItemsId = $order->items->pluck('id')->toArray();

//             $shippingDetails = ShippingDetail::query()
//                 ->where('order_id', $order->id)
//                 ->whereIn('order_item_id', $orderItemsId)
//                 ->get();

//             foreach ($shippingDetails as $shippingDetail) {
//                 $shippingDetail->driver_plate_number = $validatedRequest['plate_number'];
//                 $shippingDetail->driver_name = $validatedRequest['drivers_name'];
//                 $shippingDetail->driver_phone = $validatedRequest['dispatch_phone_number'];
//                 $shippingDetail->additional_info = $validatedRequest['delivery_information'];
//                 $shippingDetail->save();
//             }

//             $status = OrderStatusEnum::Shipped;
//             $order->status = $status;
//             $order->save();
//             foreach ($order->items as $item) {
//                 $item->status = $status;
//                 $item->save();
//             }
//             return response()->json(['message' => "Order Items have been ". $status->value]);
//         }
//     }

//     public function markCompleted($orderSlug, $validatedRequest): JsonResponse
//     {
//         $query = Order::query();
//         $query->where('slug', $orderSlug)
//             ->orWhere('id', $orderSlug);
//         if (!empty($validatedRequest) && array_key_exists('order_items', $validatedRequest)) {
//             $query->whereHas('items', function ($query) use ($validatedRequest) {
//                 $query->whereHas('product', function ($query) {
//                     $query->where('business_id', request()->user['id']);
//                 })->whereIn('order_items.slug', $validatedRequest['order_items'])
//                     ->where('status', OrderStatusEnum::Delivered_to_Customer->value);
//             });
//         } else {
//             $query->whereHas('items', function ($query) {
//                 $query->whereHas('product', function ($query) {
//                     $query->where('business_id', request()->user['id']);
//                 })->where('status', OrderStatusEnum::Delivered_to_Customer->value);
//             });
//         }
//         $order = $query->with(['user:id,first_name,last_name,phone_number,email',
//                 'items' => function ($query) {
//                     $query->whereHas('product', function ($query) {
//                         $query->where('business_id', request()->user['id']);
//                     })->with(['product:id,name,business_id', 'product.business:id,first_name,last_name', 'variation:id,color,size']);
//                 }]
//         )->first();

//         if (!$order) {
//             return response()->json(['message' => 'Order not found'], 404);
//         } else {
//             $items = $order->items;
//             $username = $order->user->first_name." ".$order->user->last_name;
//             $delay = now()->addMinute();
//             $status = OrderStatusEnum::Completed;
//             $order->status = $status;
//             $order->save();
//             foreach ($items as $index => $item) {
//                 $item->status = $status;
//                 $item->completed_date = now();
//                 $item->save();
//                 $delay = $delay->copy()->addSeconds($index * 30);
//                 $order->user->notify(new OrderItemsCompletedNotification($order, $item, $username));
//             }
//             return response()->json(['message' => "Order Items have been marked as ". $status->value]);
//         }
//     }


// public function confirmOrder($orderSlug, $validatedRequest): JsonResponse
// {
//     $order = Order::query()
//         ->where('slug', $orderSlug)
//         ->orWhere('id', $orderSlug)
//         ->whereHas('items', function ($query) {
//             $query->whereHas('product', function ($query) {
//                 $query->where('business_id', request()->user['id']);
//             });
//         })->with(['user:id,first_name,last_name,phone_number,email',
//                 'items' => function ($query) {
//                     $query->whereHas('product', function ($query) {
//                         $query->where('business_id', request()->user['id']);
//                     })->with(['product:id,name,business_id,category_id', 'product.category:id,name',
//                         'product.business:id,first_name,last_name', 'variation:id,color,size'
//                     ]);
//                 }]
//         )->first();

//     if (!$order) {
//         return response()->json(['message' => 'Order not found'], 404);
//     }

//     $items = $order->items;
//     $username = $order->user->first_name." ".$order->user->last_name;
//     $delay = now()->addMinute();

//     if ((bool)$validatedRequest['is_confirmed'] === true) {
//         $status = OrderStatusEnum::Confirmed;
//         $order->status = $status;
//         $order->save();
//         $order->appendStatusLog($status->value);

//         $ageRestrictedProductChecker = new AgeRestrictedProductChecker();
//         foreach ($items as $index => $item) {
//             $isAgeRestricted = $ageRestrictedProductChecker->isAgeRestrictedProduct($item->product->name, $item->product->category->name);
//             $item->status = $status;
//             $item->save();

//             $delay = $delay->copy()->addSeconds($index * 30);
//             $order->user->notify(new OrderItemsConfirmedNotification($order, $item, $username, $isAgeRestricted));
//         }
//     } else {
//         $status = OrderStatusEnum::Cancelled;
//         $order->status = $status;
//         $order->save();
//         $order->appendStatusLog($status->value);

//         $reason = $validatedRequest['reason'] ?? "";
//         foreach ($items as $index => $item) {
//             $item->status = $status;
//             $item->save();

//             $delay = $delay->copy()->addSeconds($index * 30);
//             $order->user->notify(new OrderItemsCancelledNotification($order, $item, $username, $reason));
//         }
//     }

//     return response()->json(['message' => "Order Items have been ". $status->value]);
// }


public function confirmOrder($orderSlug, $validatedRequest): JsonResponse
{
    $token = request()->bearerToken();
    $userProfile = $this->getAuthUserProfile($token);
    $businessId = $userProfile['id'];

    $order = Order::query()
        ->where('slug', $orderSlug)
        ->orWhere('id', $orderSlug)
        ->whereHas('items.product', function ($q) use ($businessId) {
            $q->where('business_id', $businessId);
        })
        ->with([
            'user:id,first_name,last_name,phone_number,email',
            'items' => function ($q) use ($businessId) {
                $q->whereHas('product', function ($p) use ($businessId) {
                    $p->where('business_id', $businessId);
                })->with([
                    'product:id,name,business_id,category_id',
                    'product.category:id,name',
                    'product.business:id,first_name,last_name',
                    'variation:id,color,size',
                ]);
            },
        ])
        ->first();

    if (!$order) {
        return response()->json(['message' => 'Order not found'], 404);
    }

    if ($order->items->isEmpty()) {
        return response()->json(['message' => 'No order items found for this business'], 404);
    }

    $username = trim(($order->user->first_name ?? '') . ' ' . ($order->user->last_name ?? ''));
    $delay = now()->addMinute();
    $isConfirmed = (bool) $validatedRequest['is_confirmed'];
    $status = $isConfirmed ? OrderStatusEnum::Confirmed : OrderStatusEnum::Cancelled;

    $order->status = $status;
    $order->save();
    $order->appendStatusLog($status->value);

    $ageRestrictedProductChecker = new AgeRestrictedProductChecker();
    $reason = $validatedRequest['reason'] ?? '';

    foreach ($order->items as $index => $item) {
        $item->status = $status;
        $item->save();

        $delay = $delay->copy()->addSeconds($index * 30);
        
                if ($isConfirmed) {
            $isAgeRestricted = $ageRestrictedProductChecker->isAgeRestrictedProduct(
                $item->product->name,
                $item->product->category->name
            );
        
            if ($order->user) {
                $order->user->notify(
                    new OrderItemsConfirmedNotification($order, $item, $username, $isAgeRestricted)
                );
            }
        
        } else {
            if ($order->user) {
                $order->user->notify(
                    new OrderItemsCancelledNotification($order, $item, $username, $reason)
                );
            }
}


       
    }

    return response()->json(['message' => "Order items have been {$status->value}"]);
}





// public function dispatchOrder($orderSlug, $validatedRequest): JsonResponse
// {
//     $order = Order::query()
//         ->where('slug', $orderSlug)
//         ->orWhere('id', $orderSlug)
//         ->whereHas('items', function ($query) {
//             $query->whereHas('product', function ($query) {
//                 $query->where('business_id', request()->user['id']);
//             });
//         })->with(['user:id,first_name,last_name,phone_number,email',
//                 'items' => function ($query) {
//                     $query->whereHas('product', function ($query) {
//                         $query->where('business_id', request()->user['id']);
//                     })->with(['product:id,name,business_id', 'product.business:id,first_name,last_name', 'variation:id,color,size']);
//                 }]
//         )->first();

//     if (!$order) {
//         return response()->json(['message' => 'Order not found'], 404);
//     }

//     $orderItemsId = $order->items->pluck('id')->toArray();

//     $shippingDetails = ShippingDetail::query()
//         ->where('order_id', $order->id)
//         ->whereIn('order_item_id', $orderItemsId)
//         ->get();

//     foreach ($shippingDetails as $shippingDetail) {
//         $shippingDetail->driver_plate_number = $validatedRequest['plate_number'];
//         $shippingDetail->driver_name = $validatedRequest['drivers_name'];
//         $shippingDetail->driver_phone = $validatedRequest['dispatch_phone_number'];
//         $shippingDetail->additional_info = $validatedRequest['delivery_information'];
//         $shippingDetail->save();
//     }

//     $status = OrderStatusEnum::Shipped;
//     $order->status = $status;
//     $order->save();
//     $order->appendStatusLog($status->value);

//     foreach ($order->items as $item) {
//         $item->status = $status;
//         $item->save();
//     }

//     return response()->json(['message' => "Order Items have been ". $status->value]);
// }

// public function dispatchOrder($orderSlug, $validatedRequest): JsonResponse
// {
//     $order = Order::query()
//         ->where('slug', $orderSlug)
//         ->orWhere('id', $orderSlug)
//         ->whereHas('items', function ($query) {
//             $query->whereHas('product', function ($query) {
//                 $query->where('business_id', request()->user['id']);
//             });
//         })->with(['user:id,first_name,last_name,phone_number,email',
//                 'items' => function ($query) {
//                     $query->whereHas('product', function ($query) {
//                         $query->where('business_id', request()->user['id']);
//                     })->with(['product:id,name,business_id', 'product.business:id,first_name,last_name', 'variation:id,color,size']);
//                 }]
//         )->first();

//     if (!$order) {
//         return response()->json(['message' => 'Order not found'], 404);
//     }

//     $orderItemsId = $order->items->pluck('id')->toArray();

//     $shippingDetails = ShippingDetail::query()
//         ->where('order_id', $order->id)
//         ->whereIn('order_item_id', $orderItemsId)
//         ->get();

//     foreach ($shippingDetails as $shippingDetail) {
//         $shippingDetail->additional_info = $validatedRequest['delivery_information'];

//         if ($validatedRequest['delivery_information'] === 'Dispatch driver') {
//             $shippingDetail->driver_plate_number = $validatedRequest['plate_number'] ?? null;
//             $shippingDetail->driver_name = $validatedRequest['drivers_name'] ?? null;
//             $shippingDetail->driver_phone = $validatedRequest['dispatch_phone_number'] ?? null;
//         } else {
//             // Clear driver-related fields if not "Dispatch driver"
//             $shippingDetail->driver_plate_number = null;
//             $shippingDetail->driver_name = null;
//             $shippingDetail->driver_phone = null;
//         }

//         $shippingDetail->save();
//     }

//     $status = OrderStatusEnum::Shipped;
//     $order->status = $status;
//     $order->save();
//     $order->appendStatusLog($status->value);

//     foreach ($order->items as $item) {
//         $item->status = $status;
//         $item->save();
//     }

//     return response()->json(['message' => "Order Items have been ". $status->value]);
// }


    public function dispatchOrder($orderSlug, $validatedRequest): \Illuminate\Http\JsonResponse
    {
        $token = request()->bearerToken();
         $userProfile = $this->getAuthUserProfile($token);
         $businessId = request()->user['id'] ?? null;
    
        $order = Order::query()
            ->where('slug', $orderSlug)
            ->orWhere('id', $orderSlug)
            ->whereHas('items', function ($query) use ($businessId) {
                $query->whereHas('product', function ($query) use ($businessId) {
                    $query->where('business_id', $businessId);
                });
            })
            ->with([
                'user:id,first_name,last_name,phone_number,email',
                'items' => function ($query) use ($businessId) {
                    $query->whereHas('product', function ($query) use ($businessId) {
                        $query->where('business_id', $businessId);
                    })->with(['product:id,name,business_id', 'product.business:id,first_name,last_name', 'variation:id,color,size']);
                }
            ])
            ->first();
    
        if (!$order) {
            return response()->json(['message' => 'Order not found'], 404);
        }
    
        $deliveryType = $validatedRequest['delivery_information'] ?? null;
        if (!$deliveryType) {
            return response()->json(['message' => 'Delivery information is required'], 422);
        }
    
        $orderItemsId = $order->items->pluck('id')->toArray();
    
        $shippingDetails = ShippingDetail::query()
            ->where('order_id', $order->id)
            ->whereIn('order_item_id', $orderItemsId)
            ->get();
    
        foreach ($shippingDetails as $shippingDetail) {
            $shippingDetail->additional_info = $deliveryType;
    
            if ($deliveryType === 'Dispatch driver') {
                $shippingDetail->driver_plate_number = $validatedRequest['plate_number'] ?? null;
                $shippingDetail->driver_name = $validatedRequest['drivers_name'] ?? null;
                $shippingDetail->driver_phone = $validatedRequest['dispatch_phone_number'] ?? null;
    
                // Clear post-related fields
                $shippingDetail->post_tracking_number = null;
                $shippingDetail->post_logistics_url = null;
            } elseif ($deliveryType === 'Post') {
                $trackingNumber = $validatedRequest['tracking_number'] ?? null;
                $logisticsUrl = $validatedRequest['logistics_url'] ?? null;
    
                if (!$trackingNumber || !$logisticsUrl) {
                    return response()->json([
                        'message' => 'Tracking number and logistics URL are required for Post delivery.'
                    ], 422);
                }
    
                $shippingDetail->post_tracking_number = $trackingNumber;
                $shippingDetail->post_logistics_url = $logisticsUrl;
    
                // Clear driver-related fields
                $shippingDetail->driver_plate_number = null;
                $shippingDetail->driver_name = null;
                $shippingDetail->driver_phone = null;
            } else {
                return response()->json(['message' => 'Invalid delivery information provided.'], 422);
            }
    
            $shippingDetail->save();
        }
    
        $status = OrderStatusEnum::Shipped;
        $order->status = $status;
        $order->save();
        $order->appendStatusLog($status->value);
    
        foreach ($order->items as $item) {
            $item->status = $status;
            $item->save();
        }
    
        return response()->json(['message' => "Order Items have been " . $status->value]);
    }

public function markCompleted($orderSlug, $validatedRequest): JsonResponse
{
    $token = request()->bearerToken();
    $userProfile = $this->getAuthUserProfile($token);
    $businessId = $userProfile['id'];
    $query = Order::query();
    $query->where('slug', $orderSlug)
        ->orWhere('id', $orderSlug);

    if (!empty($validatedRequest) && array_key_exists('order_items', $validatedRequest)) {
        $query->whereHas('items', function ($query) use ($validatedRequest) {
            $query->whereHas('product', function ($query) {
                $query->where('business_id', $businessId);
            })->whereIn('order_items.slug', $validatedRequest['order_items'])
                ->where('status', OrderStatusEnum::Delivered_to_Customer->value);
        });
    } else {
        $query->whereHas('items', function ($query) {
            $query->whereHas('product', function ($query) {
                $query->where('business_id', $businessId);
            })->where('status', OrderStatusEnum::Delivered_to_Customer->value);
        });
    }

    $order = $query->with(['user:id,first_name,last_name,phone_number,email',
            'items' => function ($query) {
                $query->whereHas('product', function ($query) {
                    $query->where('business_id', $businessId);
                })->with(['product:id,name,business_id', 'product.business:id,first_name,last_name', 'variation:id,color,size']);
            }]
    )->first();

    if (!$order) {
        return response()->json(['message' => 'Order not found'], 404);
    }

    $items = $order->items;
    $username = $order->user->first_name." ".$order->user->last_name;
    $delay = now()->addMinute();

    $status = OrderStatusEnum::Completed;
    $order->status = $status;
    $order->save();
    $order->appendStatusLog($status->value);

    foreach ($items as $index => $item) {
        $item->status = $status;
        $item->completed_date = now();
        $item->save();

        $delay = $delay->copy()->addSeconds($index * 30);
        $order->user->notify(new OrderItemsCompletedNotification($order, $item, $username));
    }

    return response()->json(['message' => "Order Items have been marked as ". $status->value]);
}


}
