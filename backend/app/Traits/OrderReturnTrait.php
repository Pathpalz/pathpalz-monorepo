<?php

namespace App\Traits;

use App\Enums\OrderReturnStatusEnum;
use App\Enums\OrderStatusEnum;
use App\Models\OrderItem;
use App\Models\OrderReturn;
use App\Models\ShippingDetail;
use App\Models\User;
use App\Notifications\AdminOrderItemReturnCancelledByUserNotification;
use App\Notifications\AdminOrderItemReturnedByUserNotification;
use App\Notifications\AdminOrderReturnStatusUpdateNotificationToBuyer;
use App\Notifications\UserOrderItemReturnCancelledNotification;
use App\Notifications\UserOrderItemReturnedNotification;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Notification;
use Illuminate\Support\Str;
use Spatie\MediaLibrary\MediaCollections\Exceptions\FileDoesNotExist;
use Spatie\MediaLibrary\MediaCollections\Exceptions\FileIsTooBig;

trait OrderReturnTrait
{
    use MediaTrait;

    public function getReturns($userID, $perPage): JsonResponse
    {
        $orderReturns = OrderReturn::query()
            ->where('user_id', $userID)
            ->with(['order:id,total_price,order_number,currency', 'orderItem:id,product_id,quantity,completed_date',
                'orderItem.product:id,slug,name,sku'])
            ->paginate($perPage);
        return response()->json($orderReturns);
    }

    public function getAdminReturns($perPage, $status): JsonResponse
    {
        $query = OrderReturn::query();
        if ($status !== 'all') {
            $query->where('status', '=', OrderReturnStatusEnum::from($status));
        }
        $orderReturns = $query
            ->with(['order:id,total_price,order_number,currency', 'orderItem:id,product_id,quantity,completed_date',
                'orderItem.product:id,slug,name,sku'])
            ->paginate($perPage);
        return response()->json($orderReturns);
    }

    public function getBusinessReturns($perPage, $status): JsonResponse
    {
        $query = OrderReturn::query();
        if ($status !== 'all') {
            $query->where('status', '=', OrderReturnStatusEnum::from($status));
        }
        $orderReturns = $query
            ->whereHas('orderItem.product', function ($query) {
                $query->where('products.business_id', request()->user['id']);
            })
            ->with(['order:id,total_price,order_number,currency', 'orderItem:id,product_id,quantity,completed_date',
                'orderItem.product:id,slug,name,sku'])
            ->paginate($perPage);
        return response()->json($orderReturns);
    }

    public function singleReturn($userID, $slug): JsonResponse
    {
        $orderReturn = OrderReturn::query()->where('slug', $slug)->where('user_id', $userID)->first();
        if (!$orderReturn) {
            return response()->json(['message' => "Return Not found"], 404);
        }
        return response()->json($orderReturn);
    }

    public function singleAdminReturn($slug): JsonResponse
    {
        $orderReturn = OrderReturn::query()->where('slug', $slug)->first();
        if (!$orderReturn) {
            return response()->json(['message' => "Return Not found"], 404);
        }
        return response()->json($orderReturn);
    }

    public function singleBusinessReturn($slug): JsonResponse
    {
        $orderReturn = $this->getSingleReturnForBusiness($slug);
        if (!$orderReturn) {
            return response()->json(['message' => "Return Not found"], 404);
        }
        return response()->json($orderReturn);
    }

    public function adminRejectReturnRequest($slug, $reason = null): JsonResponse
    {
        $orderReturn = OrderReturn::query()->where('slug', $slug)
            ->with(['orderItem', 'orderItem.product:id,name', 'orderItem.order:id,order_number'])
            ->first();
        return $this->performReject($orderReturn, $reason);
    }

    public function businessRejectReturnRequest($slug, $reason = null): JsonResponse
    {
        $orderReturn = $this->getSingleReturnForBusiness($slug);
        return $this->performReject($orderReturn, $reason);
    }

    public function adminAcceptReturnRequest($slug): JsonResponse
    {
        $orderReturn = OrderReturn::query()->where('slug', $slug)->first();
        return $this->performAccept($orderReturn);
    }

    public function businessAcceptReturnRequest($slug): JsonResponse
    {
        $orderReturn = $this->getSingleReturnForBusiness($slug);
        return $this->performAccept($orderReturn);
    }

    public function businessAddDeliveryInfoToReturn($slug, $request): JsonResponse
    {
        $orderReturn = $this->getSingleReturnForBusiness($slug);
        $orderShippingDetail = ShippingDetail::query()->whereNull('order_return_id')
            ->where('order_id', $orderReturn->order_id)
            ->where('order_item_id', $orderReturn->order_item_id)
            ->first();

        $returnShippingDetail = ShippingDetail::query()->create([
            'slug' => Str::uuid(),
            'tracking_number' => $this->generateTrackingNumber(),
            'order_id' => $orderReturn->order_id,
            'order_item_id' => $orderReturn->order_item_id,
            'order_return_id' => $orderReturn->id,
            'address_line1' => $orderShippingDetail ? $orderShippingDetail->address_line1 : $request->input('address_line1'),
            'address_line2' => $orderShippingDetail ? $orderShippingDetail->address_line2 : $request->input('address_line2', null),
            'city' => $orderShippingDetail ? $orderShippingDetail->city : $request->input('city', null),
            'state' => $orderShippingDetail ? $orderShippingDetail->state : $request->input('state', null),
            'postal_code' => $orderShippingDetail ? $orderShippingDetail->postal_code : $request->input('postal_code', null),
            'country' => $orderShippingDetail ? $orderShippingDetail->country : $request->input('country', null),
            'shipping_cost' => 0,
            'shipping_cost_currency' => $orderReturn->order->currency,
            'additional_info' => $request->input('delivery_information', null),
            'driver_plate_number' => $request->input('plate_number'),
            'driver_name' => $request->input('driver_name'),
            'driver_phone' => $request->input('driver_phone'),
        ]);
        $returnShippingDetail->refresh();
        $orderReturn->shipping_detail_id = $returnShippingDetail->id;
        $orderReturn->driver_id = $request->input('driver_id', null);
        $orderReturn->save();
        $orderReturn->refresh();
        $orderReturn->load(['order', 'orderItem', 'user', 'shippingDetail', 'driver']);
        return response()->json(['message' => "Delivery information added successfully.", 'data' => $orderReturn]);
    }

    public function updateStatusByAdmin($slug, $status): JsonResponse
    {
        $orderReturn = OrderReturn::query()->where('slug', $slug)->first();
        return $this->performUpdateStatus($status, $orderReturn);
    }

    public function businessUpdateStatus($slug, $status): JsonResponse
    {
        $orderReturn = $this->getSingleReturnForBusiness($slug);
        return $this->performUpdateStatus($status, $orderReturn);
    }

    /**
     * @throws FileDoesNotExist
     * @throws FileIsTooBig
     */
    public function storeAReturn($userID, $data): JsonResponse
    {
        $orderItem = OrderItem::query()->where('id', $data['order_item'])
            ->with(['order:id,status,order_number', 'product:id,name'])
            ->first();
        if (!$orderItem) {
            return response()->json(['message' => "Order Item Not Found"], 404);
        }

        if ($orderItem->order->status !== OrderStatusEnum::Completed)
        {
            return response()->json(['message' => "You can't return an item that is not Delivered or completed."], 422);
        }

        $dataArray = [
            'slug' => Str::uuid(),
            'comment' => $data['comment'],
            'reason' => $data['reason'],
            'user_id' => $userID,
            'order_item_id' => $orderItem->id,
            'order_id' => $orderItem->order_id,
        ];
        $orderReturn = OrderReturn::query()->create($dataArray);
        $this->saveModelImageAndVideo($data, $orderReturn);
        $orderReturn->refresh();

        // Send Notification
        $adminUsers = User::query()->where('usertype', '=', 'platform')->get();
        $buyer = User::query()->where('id', $userID)->first();
        if ($buyer && $adminUsers->isNotEmpty()) {
            Notification::send($adminUsers, new AdminOrderItemReturnedByUserNotification($orderItem, $orderReturn, $buyer));
            $buyer->notify(new UserOrderItemReturnedNotification($orderItem, $orderReturn));
        }

        return response()->json($orderReturn);
    }

    public function cancelAReturn($userID, $slug): JsonResponse
    {
        $orderReturn = OrderReturn::query()->where('slug', $slug)
            ->where('user_id', $userID)
            ->with(['orderItem', 'orderItem.product:id,name', 'orderItem.order:id,order_number'])
            ->first();
        if (!$orderReturn) {
            return response()->json(['message' => "Return Not found"], 404);
        }
        $orderReturn->status = OrderReturnStatusEnum::Cancelled;
        $orderReturn->save();
        $orderReturn->clearMediaCollection('*');

        // Send Notification
        $adminUsers = User::query()->where('usertype', '=', 'platform')->get();
        $buyer = User::query()->where('id', $userID)->first();
        if ($buyer && $adminUsers->isNotEmpty()) {
            Notification::send($adminUsers, new AdminOrderItemReturnCancelledByUserNotification($orderReturn->orderItem, $orderReturn, $buyer));
            $buyer->notify(new UserOrderItemReturnCancelledNotification($orderReturn->orderItem, $orderReturn));
        }

        return response()->json(['message' => "Order Item return cancelled successfully."]);
    }

    /**
     * @throws FileDoesNotExist
     * @throws FileIsTooBig
     */
    public function addMediaToAnOrderReturn($data, $slug, $userID): JsonResponse
    {
        $orderReturn = OrderReturn::query()->where('slug', $slug)->where('user_id', $userID)->first();
        if (!$orderReturn) {
            return response()->json(['message' => "Return Not found"], 404);
        }
        if ($orderReturn->status !== OrderReturnStatusEnum::Pending) {
            return response()->json(['message' =>
                "You can't add more images for return request that is already ".strtolower($orderReturn->status->value)],
                404);
        }
        $this->saveModelImageAndVideo($data, $orderReturn);
        return response()->json(['message' => "Media added successfully."]);
    }

    public function removeMediaFromAnOrderReturn($mediaID, $slug, $userID): JsonResponse
    {
        $orderReturn = OrderReturn::query()->where('slug', $slug)->where('user_id', $userID)->first();
        if (!$orderReturn) {
            return response()->json(['message' => "Return Not found"], 404);
        }
        if ($orderReturn->status !== OrderReturnStatusEnum::Pending) {
            return response()->json(['message' =>
                "You can't add more images for return request that is already ".strtolower($orderReturn->status->value)],
                404);
        }
        $isSuccessful = $this->removeImageOrVideoFromModelRecord($orderReturn, $mediaID);
        return $isSuccessful ? response()->json(['message' => "Media removed successfully."])
            : response()->json(['message' => "Error removing media, try again."]);
    }

    /**
     * @throws FileDoesNotExist
     * @throws FileIsTooBig
     */
    public function businessAddMediaToAnOrderReturn($data, $slug): JsonResponse
    {
        $orderReturn = $this->getSingleReturnForBusiness($slug);
        if (!$orderReturn) {
            return response()->json(['message' => "Return Not found"], 404);
        }
        if ($orderReturn->status !== OrderReturnStatusEnum::Returned) {
            return response()->json(['message' =>
                "You can't add more images for return request that is ".strtolower($orderReturn->status->value)],
                404);
        }
        $this->saveModelImageAndVideo($data, $orderReturn, 'delivery_images');
        return response()->json(['message' => "Media added successfully."]);
    }

    public function businessRemoveMediaFromAnOrderReturn($mediaID, $slug): JsonResponse
    {
        $orderReturn = $this->getSingleReturnForBusiness($slug);
        if (!$orderReturn) {
            return response()->json(['message' => "Return Not found"], 404);
        }
        $isSuccessful = $this->removeImageOrVideoFromModelRecord($orderReturn, $mediaID, 'delivery_images');
        return $isSuccessful ? response()->json(['message' => "Media removed successfully."])
            : response()->json(['message' => "Error removing media, try again."]);
    }

    /**
     * @param object|null $orderReturn
     * @param mixed $reason
     * @return JsonResponse
     */
    public function performReject(object|null $orderReturn, mixed $reason): JsonResponse
    {
        if (!$orderReturn) {
            return response()->json(['message' => "Return Not found"], 404);
        }
        if ($orderReturn->status === OrderReturnStatusEnum::Rejected) {
            return response()->json(['message' => "This order return request is already rejected."], 422);
        }
        if ($orderReturn->status === OrderReturnStatusEnum::Cancelled) {
            return response()->json(['message' => "This order return request as been cancelled by buyer."], 422);
        }
        try {
            DB::transaction(function () use ($orderReturn, $reason) {
                $orderReturn->status = OrderReturnStatusEnum::Rejected;
                $orderReturn->save();
                $orderReturn->clearMediaCollection('*');

                // Send Notification
                $buyer = User::query()->where('id', $orderReturn->user_id)->first();
                if ($buyer) {
                    $subject = "Order Item Request as Been Rejected";
                    $message = "Your initiated return for order item {$orderReturn->orderItem->product->name},
            with order number {$orderReturn->orderItem->order->order_number} as been rejected.<p><b>Reason: </b>{$reason}</p>";
                    $buyer->notify(new AdminOrderReturnStatusUpdateNotificationToBuyer($subject, $message));
                }
            });
            return response()->json(['message' => "Order Item return rejected successfully."]);
        } catch (\Exception $e) {
            return response()->json(['message' => "Something went wrong, please try again."], 422);
        }
    }

    /**
     * @param object|null $orderReturn
     * @return JsonResponse
     */
    public function performAccept(object|null $orderReturn): JsonResponse
    {
        if (!$orderReturn) {
            return response()->json(['message' => "Return Not found"], 404);
        }
        if ($orderReturn->status === OrderReturnStatusEnum::Rejected) {
            return response()->json(['message' => "This order return request is already rejected."], 422);
        }
        if ($orderReturn->status === OrderReturnStatusEnum::Cancelled) {
            return response()->json(['message' => "This order return request as been cancelled by buyer."], 422);
        }
        try {
            DB::transaction(function () use ($orderReturn) {
                $orderReturn->status = OrderReturnStatusEnum::Accepted;
                $orderReturn->save();

                // Send Notification
                $buyer = User::query()->where('id', $orderReturn->user_id)->first();
                if ($buyer) {
                    $subject = "Order Item Request Accepted";
                    $message = "Your initiated return for order item {$orderReturn->orderItem->product->name}, with order number {$orderReturn->orderItem->order->order_number} as been accepted. ";
                    $message .= "We will initiate a order item return delivery process which will be communicated to you soon. Item should be returned within the days specified in our return policy.";
                    $buyer->notify(new AdminOrderReturnStatusUpdateNotificationToBuyer($subject, $message));
                }
            });

            return response()->json(['message' => "Order Item return accepted successfully."]);
        } catch (\Exception $e) {
            return response()->json(['message' => "Something went wrong please try again"], 422);
        }
    }

    /**
     * @param $slug
     * @return Model|null
     */
    public function getSingleReturnForBusiness($slug): null|Model
    {
        return OrderReturn::query()->where('slug', $slug)
            ->whereHas('orderItem.product', function ($query) {
                $query->where('products.business_id', request()->user['id']);
            })->with(['order', 'orderItem', 'user', 'shippingDetail', 'driver'])
            ->first();
    }

    /**
     * @param $status
     * @param Model|Builder|null $orderReturn
     * @return JsonResponse
     */
    public function performUpdateStatus($status, Model|Builder|null $orderReturn): JsonResponse
    {
        if (in_array($status, [OrderReturnStatusEnum::Cancelled->value, OrderReturnStatusEnum::Rejected->value])) {
            return response()->json(['message' => "Error occurred, please use the reject endpoint"], 422);
        }
        if ($status === OrderReturnStatusEnum::Accepted->value) {
            return response()->json(['message' => "Error occurred, please use the acceptance endpoint"], 422);
        }
        if (!$orderReturn) {
            return response()->json(['message' => "Return Not found"], 404);
        }
        if ($orderReturn->status === OrderReturnStatusEnum::Rejected) {
            return response()->json(['message' => "This order return request is already rejected."], 422);
        }
        if ($orderReturn->status === OrderReturnStatusEnum::Cancelled) {
            return response()->json(['message' => "This order return request as been cancelled by buyer."], 422);
        }
        $orderReturn->status = OrderReturnStatusEnum::from($status);
        $orderReturn->save();
        $orderReturn->refresh();

        // Send Notification
        $buyer = User::query()->where('id', $orderReturn->user_id)->first();
        if ($buyer) {
            $subject = null;
            $message = null;
            switch (OrderReturnStatusEnum::from($status)->value) {
                case OrderReturnStatusEnum::Processing->value:
                    $message = "Your order item return requested as been received and is undergoing review.";
                    $subject = "Order Return Request is Been Processed.";
                    break;
                case OrderReturnStatusEnum::Returned->value:
                    //TODO::Perform a refund operation here.
                    $message = "Your order item as been confirmed as returned. You should expect a refund into your wallet soon.";
                    $subject = "Order Item Return Successful.";
                    break;
                case OrderReturnStatusEnum::Under_Inspection->value:
                    $message = "Your order item request is under further investigation. Kindly wait patiently.";
                    $subject = "Order Return Request is Undergoing Further Review.";
                    break;
                default:
                    break;
            }
            if (!is_null($message) && !is_null($subject)) {
                $buyer->notify(new AdminOrderReturnStatusUpdateNotificationToBuyer($subject, $message));
            }
        }
        return response()->json(['message' => "Order Return status changed to " . OrderReturnStatusEnum::from($status)->value, 'data' => $orderReturn]);
    }

    private function generateTrackingNumber($prefix = 'SHIP', $length = 6): string
    {
        $timestamp = now()->format('YmdHisv');
        $randomString = strtoupper(Str::random($length));
        return $prefix . $timestamp . $randomString;
    }
}
