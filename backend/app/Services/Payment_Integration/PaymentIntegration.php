<?php

namespace App\Services\Payment_Integration;

use App\Models\Bank;
use App\Enums\OrderStatusEnum;
use App\Models\PaystackAccount;
use App\Models\User;
use App\Models\Order;
use App\Providers\OrderPaid;
use App\Traits\CurrencyTrait;
use App\Traits\PaymentTrait;
use Illuminate\Database\QueryException;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use Mockery\Exception;
use Psr\Container\ContainerExceptionInterface;
use Psr\Container\NotFoundExceptionInterface;
use Stripe\Exception\ApiConnectionException;
use Stripe\Exception\ApiErrorException;
use Stripe\Exception\AuthenticationException;
use Stripe\Exception\CardException;
use Stripe\Exception\InvalidRequestException;
use Stripe\Exception\RateLimitException;
use App\Notifications\OrderProcessedNotification;
use Stripe\StripeClient;


class PaymentIntegration
{
    use PaymentTrait;
    use CurrencyTrait;

    /**
     * @throws ContainerExceptionInterface
     * @throws NotFoundExceptionInterface
     */
    public function checkOutWithPayOption($order, $paymentGatewayOption, $type = 'order'): array
    {
        $paymentGateway = strtolower($paymentGatewayOption->name);
        switch ($paymentGateway) {
            case 'stripe':
                return $this->checkOutWithStripe($order, $paymentGatewayOption, $type);
            case 'paystack':
                return $this->checkOutWithPaystack($order, $paymentGatewayOption, $type);
            default:
                return [
                    'checkout_url' => "",
                    'error' => true,
                    'message' => 'Invalid payment gateway'
                ];
        }
    }

    public function checkPaymentStatus($paymentTransaction, $paymentGatewayOption, $type = 'order'): array
    {
        $paymentGateway = strtolower($paymentGatewayOption->name);
        switch ($paymentGateway) {
            case 'stripe':
                return $this->checkStatusWithStripe($paymentTransaction, $type);
            case 'paystack':
                return $this->checkStatusWithPaystack($paymentTransaction, $type);
            default:
                return ['error' => true, 'message' => 'Payment gateway not supported'];
        }
    }

    /**
     * @throws ContainerExceptionInterface
     * @throws NotFoundExceptionInterface
     */
    private function checkOutWithStripe($order, $paymentGatewayOption, $type): array
    {
        $checkoutUrl = '';
        try {
            $stripe = new StripeClient(config()->get('gateway.stripe.key'));
            $lineItems = [];
            $cancelUrl = request()->input('cancel_url', 'http://localhost:8000');
            $successUrl = request()->input('success_url', 'http://localhost:8000');

            if ($type == 'order') {
                $lineItems[] = [
                    'price_data' => [
                        'currency' => strtolower($order->currency),
                        'unit_amount' => (float) ($order->total_price - $order->discount_amount) * 100,
                        'product_data' => ['name' => "Order #{$order->order_number}"],
                    ],
                    'quantity' => 1,
                ];

                $lineItems[] = [
                    'price_data' => [
                        'currency' => strtolower($order->currency),
                        'unit_amount' => (float) $order->vat_amount * 100,
                        'product_data' => ['name' => "Vat"],
                    ],
                    'quantity' => 1,
                ];

                $lineItems[] = [
                    'price_data' => [
                        'currency' => strtolower($order->currency),
                        'unit_amount' => (float)$order->shipping_cost * 100,
                        'product_data' => ['name' => 'Shipping'],
                    ],
                    'quantity' => 1,
                ];

                $description = "Payment for Order #{$order->order_number}";

//                foreach ($order->items as $orderItem) {
//                    $orderItemAmount = $orderItem->variation ? $orderItem->variation->price : $orderItem->product->price;
//                    $orderItemName = $orderItem->variation
//                        ? $orderItem->product->name.' (size: '.(!is_null($orderItem->variation->size) ? $orderItem->variation->size : 'N/A') . ', color: '.(!is_null($orderItem->variation->color) ? $orderItem->variation->color : 'N/A').')'
//                        : $orderItem->product->name;
//                    if (!is_null($orderItem->product_id)) {
//                        $lineItems[] = [
//                            'price_data' => [
//                                'currency' => strtolower($order->currency),
//                                'unit_amount' => (float) $orderItemAmount * 100,
//                                'product_data' => ['name' => $orderItemName],
//                            ],
//                            'quantity' => $orderItem->quantity,
//                        ];
//                    } else {
//                        $lineItems[] = [
//                            'price_data' => [
//                                'currency' => strtolower($order->currency),
//                                'unit_amount' => (float)$orderItem->giftCardOrder->giftCard->amount * 100,
//                                'product_data' => ['name' => $orderItem->giftCardOrder->giftCard->name],
//                            ],
//                            'quantity' => $orderItem->quantity,
//                        ];
//                    }
//                }
            } elseif ($type == 'store') {
                $lineItems[] = [
                    'price_data' => [
                        'currency' => strtolower($this->getUserTargetCurrency() ?? 'NGN'),
                        'unit_amount' => 30 * 100, //Todo::Change to backend Value
                        'product_data' => ['name' => 'Storefront Business Card'],
                    ],
                    'quantity' => 1,
                ];
                $description = "Payment for Business Card - Storefront #{$order->id}";
            } else {
                return [
                    'checkout_url' => $checkoutUrl,
                    'error' => true,
                    'message' => 'Item been paid for is not a valid order'
                ];
            }

            $paymentReference = Str::upper(Str::random(16));

            if (str_contains($cancelUrl, '?')) {
                $cancelUrl = $cancelUrl . '&trxref='. $paymentReference. '&reference='. $paymentReference;
            } else {
                $cancelUrl = $cancelUrl . '?trxref='. $paymentReference. '&reference='. $paymentReference;
            }

            if (str_contains($successUrl, '?')) {
                $successUrl = $successUrl . '&trxref='. $paymentReference. '&reference='. $paymentReference;
            } else {
                $successUrl = $successUrl . '?trxref='. $paymentReference. '&reference='. $paymentReference;
            }

            $response = $stripe->checkout->sessions->create([
                'line_items' => $lineItems,
                'mode' => 'payment',
                'success_url' => $successUrl,
                'cancel_url' => $cancelUrl,
                'client_reference_id' => $paymentReference,
            ]);

            try {
                $order->payments()->create([
                    'payable_id' => $order->id,
                    'slug' => Str::uuid(),
                    'transaction_ref' => $response->id,
                    'payment_ref' => $paymentReference,
                    'amount_paid' => $response->amount_total,
                    'date' => Carbon::createFromTimestamp($response->created)->format('Y-m-d H:i:s'),
                    'currency' => strtoupper($order->currency),
                    'payment_method' => $response->payment_method_types[0],
                    'description' => $description,
                    'payment_gateway_option_id' => $paymentGatewayOption->id,
                    'order_id' => $order->id,
                    'user_id' => $order->user_id
                ]);
            } catch (QueryException $e) {
                return [
                    'checkout_url' => $checkoutUrl,
                    'error' => true,
                    'message' => $e->getMessage()
                ];
            }

            return [
                'checkout_url' => $response->url,
                'error' => false,
                'message' => 'Checkout url generated successfully',
            ];
        } catch(CardException $e) {
            $message = 'Status is:' . $e->getHttpStatus() . '\n';
            $message .= 'Message is:' . $e->getError()->message . '\n';
            return [
                'checkout_url' => $checkoutUrl,
                'error' => true,
                'message' => $message
            ];
        } catch (RateLimitException|ApiConnectionException|InvalidRequestException|AuthenticationException $e) {
            $message = $e->getError()->message;
            return [
                'checkout_url' => $checkoutUrl,
                'error' => true,
                'message' => $message
            ];
        } catch(ApiErrorException $e) {
            Log::error("Order ID: ". $order->id. " Payment checker failed", [$e]);
            $message = "Something went wrong. Please refresh the page and try again.";
            return [
                'checkout_url' => $checkoutUrl,
                'error' => true,
                'message' => $message
            ];
        } catch (Exception $e) {
            $message = $e->getMessage();
            return [
                'checkout_url' => $checkoutUrl,
                'error' => true,
                'message' => $message
            ];
        }
    }

    // private function checkOutWithPaystack($order, $paymentGatewayOption, $type): array
    // {
    //     try {
    //         $paymentReference = Str::upper(Str::random(16));
    //         $amountPaid = 0;
    //         if ($type === "order") {
    //             $cart_items = "";
    //             $subaccount_data = [];
    //           // foreach ($order->items as $orderItem) {
               
    //           foreach ($order->items ?? collect() as $orderItem) {
    //                 $orderItemName = $orderItem->variation
    //                     ? $orderItem->product->name . ' (size: ' . (!is_null($orderItem->variation->size) ? $orderItem->variation->size : 'N/A') . ', color: ' . (!is_null($orderItem->variation->color) ? $orderItem->variation->color : 'N/A') . ')'
    //                     : $orderItem->product->name;
    //                 !empty($cart_items) ? $cart_items .= ', ' : '';
    //                 $cart_items .= $orderItem->quantity . ' ' . !is_null($orderItem->product_id)
    //                     ? $orderItemName
    //                     : (!is_null($orderItem->gift_card_order_id) ? $orderItem->giftCardOrder->giftCard->name : "");

    //                 //GET SPLIT PRICE FOR ITEM
    //                 $item_price_split_array = [];
    //                 if (!empty($orderItem->product)) {
    //                         $item_price_split_array['share'] = ($orderItem->price - $orderItem->discounted_amount) * 100;
    //                 }
    //                 $paystack_account_for_item_seller = $this->getSellerPayStackSubAccountCode($orderItem->product->business_id);
    //                 if (!empty($paystack_account_for_item_seller) && $item_price_split_array['share'] > 0) {
    //                     $item_price_split_array['subaccount'] = $paystack_account_for_item_seller->sub_account_code;
    //                 }
    //                 if (!empty($item_price_split_array)
    //                     && (!empty($paystack_account_for_item_seller) && $item_price_split_array['share'] > 0)) {
    //                     $subaccount_data[] = $item_price_split_array;
    //                 }
    //             }
    //             $amountPaid = ($order->total_price - $order->discount_amount) + $order->shipping_cost + $order->vat_amount;

    //             $requestData = [
    //                 'email' => $order->user->email,
    //                 'amount' => $amountPaid * 100,
    //                 'currency' => strtoupper($order->currency),
    //                 'reference' => $paymentReference,
    //                 'metadata' => [
    //                     'order_id' => $order->id,
    //                     'cancel_action' => request()->input('cancel_url', 'http://localhost:8000'),
    //                     'custom_fields' => [
    //                         [
    //                             "display_name" => "Order Items",
    //                             "variable_name" => "order_items",
    //                             "value" => $cart_items
    //                         ]
    //                     ],
    //                 ],
    //                 'callback_url' => request()->input('success_url', 'http://localhost:8000'),
    //             ];

    //             if (!empty($subaccount_data)) {
    //                 $splitData = [
    //                     'type' => 'flat',
    //                     'bearer_type' => "all-proportional", // or account
    //                     'subaccounts' => $subaccount_data,
    //                 ];
    //                 $requestData['split'] = $splitData;
    //             }
    //         } elseif ($type == 'store') {
    //             $amountPaid = 30; //Todo::Change to backend Value
    //             $requestData = [
    //                 'email' => $order->business->email,
    //                 'amount' => $amountPaid * 100,
    //                 'currency' => $order->currency ?? $this->getUserTargetCurrency() ?? 'NGN',
    //                 'reference' => $paymentReference,
    //                 'metadata' => [
    //                     'order_id' => $order->id,
    //                     'cancel_action' => request()->input('cancel_url', 'http://localhost:8000'),
    //                     'custom_fields' => [
    //                         [
    //                             "display_name" => "Store Business Card Purchase",
    //                             "variable_name" => "business_card_purchase",
    //                             "value" => $order->name." Business Card Purchase",
    //                         ]
    //                     ],
    //                 ],
    //                 'callback_url' => request()->input('success_url', 'http://localhost:8000'),
    //             ];
    //         }

    //         $response = Http::withToken(config()->get('gateway.paystack.key'))->post(config()->get('gateway.paystack.base_url') . '/transaction/initialize', $requestData);

    //         $response_decoded = json_decode($response);

    //         if ($response->status() === 200 && $response_decoded->status === true) {
    //             $currency = $type === "order" ? strtoupper($order->currency)
    //                 : ($type === "store" ? $this->getUserTargetCurrency() ?? 'NGN' : 'NGN');
    //             $user_id = $type === "order" ? $order->user_id
    //                 : ($type === 'store' ? $order->business_id : request()->user['id']);
                    
    //         $description = "Payment for Order #{$order->order_number}";

    //             $order->payments()->create([
    //                 'slug' => Str::uuid(),
    //                 'transaction_ref' => $response_decoded->data->reference,
    //                 'payment_ref' => $response_decoded->data->reference,
    //                 'amount_paid' => $amountPaid,
    //                 'date' => now(),
    //                 'currency' => $currency,
    //                 'payment_method' => 'card',
    //                 'description' => $description,
    //                 'payment_gateway_option_id' => $paymentGatewayOption->id,
    //                 'order_id' => $order->id,
    //                 'user_id' => $user_id,
    //             ]);
                

    //             return [
    //                 'checkout_url' => $response_decoded->data->authorization_url,
    //                 'error' => false,
    //                 'message' => 'Checkout url generated successfully'
    //             ];
    //         } else {
    //             return [
    //                 'checkout_url' => '',
    //                 'error' => true,
    //                 'message' => $response_decoded->message
    //             ];
    //         }

    //     } catch (Exception $e) {
    //         return [
    //             'checkout_url' => '',
    //             'error' => true,
    //             'message' => $e->getMessage()
    //         ];
    //     }
    // }
    
    private function checkOutWithPaystack($order, $paymentGatewayOption, $type): array
{
    try {
        $paymentReference = Str::upper(Str::random(16));
        $amountPaid = 0;

        if ($type === "order") {
            $cart_items = [];
            $subaccount_data = [];

            foreach ($order->items ?? collect() as $orderItem) {
                // Build order item name safely
                $orderItemName = $orderItem->product->name ?? '';
                if ($orderItem->variation) {
                    $size = $orderItem->variation->size ?? 'N/A';
                    $color = $orderItem->variation->color ?? 'N/A';
                    $orderItemName .= " (size: $size, color: $color)";
                }

                // Add item quantity and name to cart_items
                $cart_items[] = $orderItem->quantity . ' ' . $orderItemName;

                // Prepare Paystack split account data
                if (!empty($orderItem->product)) {
                    $shareAmount = ($orderItem->price - $orderItem->discounted_amount) * 100;
                    $paystackAccount = $this->getSellerPayStackSubAccountCode($orderItem->product->business_id);

                    if ($paystackAccount && $shareAmount > 0) {
                        $subaccount_data[] = [
                            'share' => $shareAmount,
                            'subaccount' => $paystackAccount->sub_account_code
                        ];
                    }
                }
            }

            $amountPaid = ($order->total_price - $order->discount_amount) + $order->shipping_cost + $order->vat_amount;

            $requestData = [
                'email' => $order->user->email,
                'amount' => $amountPaid * 100,
                'currency' => strtoupper($order->currency),
                'reference' => $paymentReference,
                'metadata' => [
                    'order_id' => $order->id,
                    'cancel_action' => request()->input('cancel_url', 'http://localhost:8000'),
                    'custom_fields' => [
                        [
                            "display_name" => "Order Items",
                            "variable_name" => "order_items",
                            "value" => implode(', ', $cart_items),
                        ]
                    ],
                ],
                'callback_url' => request()->input('success_url', 'http://localhost:8000'),
            ];

            if (!empty($subaccount_data)) {
                $requestData['split'] = [
                    'type' => 'flat',
                    'bearer_type' => 'all-proportional',
                    'subaccounts' => $subaccount_data,
                ];
            }
        } elseif ($type === 'store') {
            $amountPaid = 30; // Todo: replace with backend value
            $requestData = [
                'email' => $order->business->email,
                'amount' => $amountPaid * 100,
                'currency' => $order->currency ?? $this->getUserTargetCurrency() ?? 'NGN',
                'reference' => $paymentReference,
                'metadata' => [
                    'order_id' => $order->id,
                    'cancel_action' => request()->input('cancel_url', 'http://localhost:8000'),
                    'custom_fields' => [
                        [
                            "display_name" => "Store Business Card Purchase",
                            "variable_name" => "business_card_purchase",
                            "value" => $order->name . " Business Card Purchase",
                        ]
                    ],
                ],
                'callback_url' => request()->input('success_url', 'http://localhost:8000'),
            ];
        }

        $response = Http::withToken(config()->get('gateway.paystack.key'))
            ->post(config()->get('gateway.paystack.base_url') . '/transaction/initialize', $requestData);

        $responseDecoded = json_decode($response);

        if ($response->status() === 200 && $responseDecoded->status === true) {
            $currency = $type === "order" ? strtoupper($order->currency)
                : ($type === "store" ? $this->getUserTargetCurrency() ?? 'NGN' : 'NGN');

            $userId = $type === "order" ? $order->user_id
                : ($type === 'store' ? $order->business_id : request()->user['id']);

            $description = "Payment for Order #{$order->order_number}";

            $order->payments()->create([
                'slug' => Str::uuid(),
                'transaction_ref' => $responseDecoded->data->reference,
                'payment_ref' => $responseDecoded->data->reference,
                'amount_paid' => $amountPaid,
                'date' => now(),
                'currency' => $currency,
                'payment_method' => 'card',
                'description' => $description,
                'payment_gateway_option_id' => $paymentGatewayOption->id,
                'order_id' => $order->id,
                'user_id' => $userId,
            ]);

            return [
                'checkout_url' => $responseDecoded->data->authorization_url,
                'error' => false,
                'message' => 'Checkout URL generated successfully'
            ];
        }

        return [
            'checkout_url' => '',
            'error' => true,
            'message' => $responseDecoded->message ?? 'Failed to initialize transaction'
        ];
    } catch (Exception $e) {
        return [
            'checkout_url' => '',
            'error' => true,
            'message' => $e->getMessage()
        ];
    }
}


    // private function checkStatusWithStripe($paymentTransaction, $type): array
    // {
    //     $error = true;
    //     $status = 'failed';
    //     try {
    //         $stripe = new StripeClient(config()->get('gateway.stripe.key'));
    //         $response = $stripe->checkout->sessions->retrieve(
    //             $paymentTransaction->transaction_ref,
    //             [
    //                 'expand' => ['line_items'],
    //             ]
    //         );
    //         $signature = $this->generateTransactionSignature($response->toJSON(), config('gateway.stripe.key'));
    //         if ($response->payment_status != 'unpaid') {
    //             $paymentTransaction->status = 'successful';
    //             $status = 'successful';
    //             if (!$this->checkIfNotificationHasBeenProcessed($signature)) {
    //                 $paymentTransaction->signature = $signature;
    //             }
    //             $paymentTransaction->save();
    //              $message = "Payment is successful";
    //             if ($type === 'order') {
    //                 // Fire your event
    //                 OrderPaid::dispatch(null, $paymentTransaction->payable_id);
                
    //                 // Get the order
    //                 $order = Order::find($paymentTransaction->payable_id);
                
    //                 if ($order) {
    //                     // Handle auth user vs guest
    //                     if ($order->user) {
    //                         $userName  = $order->user->first_name . ' ' . $order->user->last_name;
    //                         $userEmail = $order->user->email;
    //                     } else {
    //                         // assuming guest_name / guest_email columns exist
    //                         $userName  = $order->guest_name ?? 'Guest Customer';
    //                         $userEmail = $order->guest_email ?? 'sunday4oged@yahoo.com';
    //                     }
                
                
    //                     // Fire the email
    //                     self::orderMailer(
    //                         OrderStatusEnum::Processing->value,
    //                         $order,
    //                         $userEmail,
    //                         $userName
    //                     );
    //                 }
    //             }
    //         } else {
    //             $paymentTransaction->status = 'processing';
    //             $status = 'processing';
    //             $paymentTransaction->signature = $signature;
    //             $paymentTransaction->save();
    //             $message = "Payment is Processing. Please refresh page in a few seconds or later check your order status";
    //         }
    //         $error = false;
    //     } catch(CardException $e) {
    //         $message = 'Status is:' . $e->getHttpStatus() . '\n';
    //         $message .= 'Message is:' . $e->getError()->message . '\n';
    //     } catch (RateLimitException|ApiConnectionException|InvalidRequestException|AuthenticationException $e) {
    //         $message = $e->getError()->message;
    //     } catch(ApiErrorException $e) {
    //         Log::error("Order ID: ". $paymentTransaction->payable_id. " Payment checker failed", [$e]);
    //         $message = "Something went wrong. Please refresh the page and try again.";
    //     } catch (Exception $e) {
    //         $message = $e->getMessage();
    //     } finally {
    //         return [
    //             'error' => $error,
    //             'message' => $message,
    //             'status' => $status
    //         ];
    //     }
    // }
    
    private function checkStatusWithStripe($paymentTransaction, $type): array
{
    $error = true;
    $status = 'failed';
    $message = 'Unknown error occurred';
    
    try {
        if (!$paymentTransaction || empty($paymentTransaction->transaction_ref)) {
            return [
                'error' => true,
                'message' => 'Payment transaction or reference is missing',
                'status' => 'failed'
            ];
        }

        $stripe = new StripeClient(config()->get('gateway.stripe.key'));
        $response = $stripe->checkout->sessions->retrieve(
            $paymentTransaction->transaction_ref,
            ['expand' => ['line_items']]
        );

        $signature = $this->generateTransactionSignature($response->toJSON(), config('gateway.stripe.key'));

        if ($response->payment_status !== 'unpaid') {
            $paymentTransaction->status = 'successful';
            $status = 'successful';

            if (!$this->checkIfNotificationHasBeenProcessed($signature)) {
                $paymentTransaction->signature = $signature;
            }

            $paymentTransaction->save();
            $message = "Payment is successful";

            if ($type === 'order') {
                // Fire your event
                OrderPaid::dispatch(null, $paymentTransaction->payable_id);

                // Get the order
                $order = Order::find($paymentTransaction->payable_id);

                if ($order) {
                    // Safe user info
                    $userName  = $order->user ? 
                        trim(($order->user->first_name ?? '') . ' ' . ($order->user->last_name ?? '')) 
                        : ($order->guest_name ?? 'Guest Customer');

                    $userEmail = $order->user->email ?? ($order->guest_email ?? 'guest@example.com');

                    // Fire the email
                    self::orderMailer(
                        OrderStatusEnum::Processing->value,
                        $order,
                        $userEmail,
                        $userName
                    );
                }
            }
        } else {
            $paymentTransaction->status = 'processing';
            $status = 'processing';
            $paymentTransaction->signature = $signature;
            $paymentTransaction->save();
            $message = "Payment is processing. Please refresh page in a few seconds or later check your order status";
        }


        $error = false;
    } catch (CardException $e) {
        $message = 'Status: ' . $e->getHttpStatus() . "\nMessage: " . $e->getError()->message;
    } catch (RateLimitException|ApiConnectionException|InvalidRequestException|AuthenticationException $e) {
        $message = $e->getError()->message ?? $e->getMessage();
    } catch (ApiErrorException $e) {
        Log::error("Order ID: " . $paymentTransaction->payable_id . " Payment checker failed", [$e]);
        $message = "Something went wrong. Please refresh the page and try again.";
    } catch (Exception $e) {
        $message = $e->getMessage();
    } finally {
        return [
            'error' => $error,
            'message' => $message,
            'status' => $status
        ];
    }
}


    private function checkStatusWithPaystack($paymentTransaction, $type): array
    {
        try {
            $response = Http::withToken(config()->get('gateway.paystack.key'))
                ->get(config()->get('gateway.paystack.base_url') . '/transaction/verify/'. $paymentTransaction->transaction_ref);
            $response_decoded = json_decode($response);
            $signature = $this->generateTransactionSignature($response, config('gateway.paystack.key'));
            if ($response->status() === 200 && $response_decoded->status === true) {
                return $this->processPaystackCheckStatusUsingTransactionData($signature, $paymentTransaction, $response_decoded, $type);
            } else {
                return [
                    'error' => true,
                    'message' => $response_decoded->message,
                    'status' => 'failed',
                ];
            }
        } catch (Exception $e) {
            return [
                'error' => true,
                'message' => $e->getMessage(),
                'status' => 'failed'
            ];
        }
    }

    public function processPaystackCheckStatusUsingTransactionData($signature, $paymentTransaction, $response_decoded, $type = null): array
    {
        if ($response_decoded->data->status == 'success') {
            $channel = $this->getInHouseChannelPaystack($response_decoded->data->channel);
            $paymentTransaction->status = 'successful';
            $status = 'successful';
            $paymentTransaction->payment_method = $channel;
            $paymentTransaction->date = Carbon::parse(strtotime($response_decoded->data->paid_at))->format('Y-m-d H:i:s');
            if (!$this->checkIfNotificationHasBeenProcessed($signature)) {
                $paymentTransaction->signature = $signature;
            }
            
           $message = "Payment is successful";
        if ($type === 'order') {
            // Fire your event
            OrderPaid::dispatch(null, $paymentTransaction->payable_id);
        
            // Get the order
            $order = Order::find($paymentTransaction->payable_id);
        
            if ($order) {
                // Handle auth user vs guest
                if ($order->user) {
                    $userName  = $order->user->first_name . ' ' . $order->user->last_name;
                    $userEmail = $order->user->email;
                } else {
                    // assuming guest_name / guest_email columns exist
                    $userName  = $order->guest_name ?? 'Guest Customer';
                    $userEmail = $order->guest_email ?? 'sunday4oged@yahoo.com';
                }
        
                // Fire the email
                self::orderMailer(
                    OrderStatusEnum::Processing->value,
                    $order,
                    $userEmail,
                    $userName
                );
            }
        }
        

        } elseif ($response_decoded->data->status == 'abandoned' || $response_decoded->data->status == 'failed') {
            $paymentTransaction->status = 'failed';
            $status = 'failed';
            if (!$this->checkIfNotificationHasBeenProcessed($signature)) {
                $paymentTransaction->signature = $signature;
            }
            $message = "Payment failed, please try again.";
        } elseif ($response_decoded->payment_status == 'ongoing' || $response_decoded->payment_status == 'queued') {
            $paymentTransaction->status = 'processing';
            $status = 'processing';
            if (!$this->checkIfNotificationHasBeenProcessed($signature)) {
                $paymentTransaction->signature = $signature;
            }
            $message = "Payment is pending. Please refresh page in a few seconds or later check your order status";
        } elseif ($response_decoded->payment_status == 'reversed') {
            $status = 'reversed';
            $paymentTransaction->status = 'reversed';
            if (!$this->checkIfNotificationHasBeenProcessed($signature)) {
                $paymentTransaction->signature = $signature;
            }
            $message = "Payment was reversed, please try again.";
        } else {
            $status = 'processing';
            $paymentTransaction->status = 'pending';
            $paymentTransaction->signature = $signature;
            $message = "Payment is pending.";
        }
        $paymentTransaction->save();
        return [
            'error' => false,
            'message' => $message,
            'status' => $status,
        ];
    }

    private function getInHouseChannelPaystack($paystackChannel): string
    {
        return match ($paystackChannel) {
            'card', 'apple_pay' => 'card',
            'bank' => 'bank',
            'mobile_money', 'ussd', 'qr', 'bank_transfer' => 'account_transfer',
            default => 'wallet',
        };
    }

    public function payUsingStripeOnMobile($order, $paymentGatewayOption)
    {
        $client_secret = '';
        $publishable_key = '';
        $error = true;
        try {
            $stripe = new StripeClient(config()->get('gateway.stripe.key'));
            $response = $stripe->paymentIntents->create([
                'amount' => $order->total_price * 100,
                'currency' => strtoupper($order->currency),
                'automatic_payment_methods' => ['enabled' => true],
                'metadata' => ['order_id' => $order->order_number],
            ]);
            $client_secret = $response->client_secret;
            $publishable_key = config()->get('gateway.stripe.publishable');
            $message = "Intent created successfully";
            $error = false;

            $order->payments()->create([
                'slug' => Str::uuid(),
                'transaction_ref' => $response->id,
                'payment_ref' => "",
                'amount_paid' => $response->amount,
                'date' => now(),
                'currency' => strtoupper($order->currency),
                'payment_method' => $response->payment_method_types[0],
                'description' => "Payment for Order #{$order->id}",
                'payment_gateway_option_id' => $paymentGatewayOption->id,
                'order_id' => $order->id,
                'user_id' => $order->user_id,
                'platform' => 'mobile',
            ]);
        } catch(CardException $e) {
            $message = 'Status is:' . $e->getHttpStatus() . '\n';
            $message .= 'Message is:' . $e->getError()->message . '\n';
        } catch (RateLimitException|ApiConnectionException|InvalidRequestException|AuthenticationException $e) {
            $message = $e->getError()->message;
        } catch(ApiErrorException $e) {
            Log::error("Order ID: ". $order->id. " Payment checker failed", [$e]);
            $message = "Something went wrong. Please try again.";
        } catch (Exception $e) {
            $message = $e->getMessage();
        } finally {
            return [
                'error' => $error,
                'client_secret' => $client_secret,
                'publishable_key' => $publishable_key,
                'message' => $message,
            ];
        }
    }

    public function payUsingPaystackOnMobile($order, $paymentGatewayOption): array
    {
        return [
            'error' => true,
            'client_secret' => '',
            'publishable_key' => '',
            'message' => "Pay with Paystack Mobile is not yet available",
        ];
    }

    public function confirmStripeMobileTransaction($order, $payment_transaction): JsonResponse
    {
        try {
            $stripe = new StripeClient(config()->get('gateway.stripe.key'));
            $response = $stripe->paymentIntents->retrieve($payment_transaction->transaction_ref);
            $signature = $this->generateTransactionSignature($response->toJSON(), config('gateway.stripe.key'));
            if ($response->status == 'succeeded') {
                $payment_transaction->status = 'successful';
                if (!$this->checkIfNotificationHasBeenProcessed($signature)) {
                    $payment_transaction->signature = $signature;
                }
                $payment_transaction->save();
                OrderPaid::dispatch(null, $order->id);
                return response()->json(['message' => "Payment is successful", 'error' => false], 200);
            } elseif ($response->status == 'payment_failed' || $response->status == 'canceled') {
                $payment_transaction->status = 'failed';
                if (!$this->checkIfNotificationHasBeenProcessed($signature)) {
                    $payment_transaction->signature = $signature;
                }
                $payment_transaction->save();
                return response()->json(['message' => "Payment failed", 'error' => true], 200);
            } elseif ($response->status == 'processing') {
                $payment_transaction->status = 'processing';
                if (!$this->checkIfNotificationHasBeenProcessed($signature)) {
                    $payment_transaction->signature = $signature;
                }
                $payment_transaction->save();
                return response()->json(['message' => "Payment is processing", 'error' => false], 200);
            } elseif ($response->status == 'created' || $response->status == 'requires_payment_method') {
                $payment_transaction->status = 'pending';
                if (!$this->checkIfNotificationHasBeenProcessed($signature)) {
                    $payment_transaction->signature = $signature;
                }
                $payment_transaction->save();
                return response()->json(['message' => "Payment is pending", 'error' => false], 200);
            } else {
                return response()->json(['message' => "You have either made a partial payment or your payment method is awaiting confirmation", 'error' => false], 200);
            }
        } catch(CardException $e) {
            $message = 'Status is:' . $e->getHttpStatus() . '\n';
            $message .= 'Message is:' . $e->getError()->message . '\n';
            return response()->json(['message' => $message, 'error' => true], 200);
        } catch (RateLimitException|ApiConnectionException|InvalidRequestException|AuthenticationException $e) {
            $message = $e->getError()->message;
            return response()->json(['message' => $message, 'error' => true], 200);
        } catch(ApiErrorException $e) {
            Log::error("Order ID: ". $order->id. " Payment checker failed", [$e]);
            $message = "Something went wrong. Please try again.";
            return response()->json(['message' => $message, 'error' => true], 200);
        } catch (Exception $e) {
            $message = $e->getMessage();
            return response()->json(['message' => $message, 'error' => true], 200);
        }
    }

    public function confirmPaystackMobileTransaction($order, $payment_transaction): JsonResponse
    {
        return response()->json([
            'error' => true,
            'message' => "Pay with Paystack Mobile is not yet available",
        ]);
    }

    public function cancelStripeMobilePayment($payment_transaction): JsonResponse
    {
        try {
            $stripe = new StripeClient(config()->get('gateway.stripe.key'));
            $response = $stripe->paymentIntents->retrieve($payment_transaction->transaction_ref);

            if ($response->status == 'requires_payment_method' ||
                $response->status == 'requires_capture' ||
                $response->status == 'requires_confirmation' ||
                $response->status == 'requires_action') {
                $stripe->paymentIntents->cancel($payment_transaction->transaction_ref);
                return response()->json(['message' => "Payment intent has been cancelled", 'error' => false]);
            } else {
                return response()->json(['message' => "You cannot cancel this payment intent", 'error' => true]);
            }
        } catch(CardException $e) {
            $message = 'Status is:' . $e->getHttpStatus() . '\n';
            $message .= 'Message is:' . $e->getError()->message . '\n';
            return response()->json(['message' => $message, 'error' => true], 200);
        } catch (RateLimitException|ApiConnectionException|InvalidRequestException|AuthenticationException $e) {
            $message = $e->getError()->message;
            return response()->json(['message' => $message, 'error' => true], 200);
        } catch(ApiErrorException $e) {
            $message = "Something went wrong. Please try again.";
            return response()->json(['message' => $message, 'error' => true], 200);
        } catch (Exception $e) {
            $message = $e->getMessage();
            return response()->json(['message' => $message, 'error' => true], 200);
        }
    }

    public function cancelPaystackMobilePayment($payment_transaction): JsonResponse
    {
        return response()->json([
            'error' => true,
            'message' => "Cancel Payment with Paystack Mobile is not yet available",
        ]);
    }

    protected function getSellerPayStackSubAccountCode($businessId): object|null
    {
        $paystack_account = PaystackAccount::query()->where('business_id', $businessId)
            ->first();
        if (!$paystack_account) {
            $businessBank = Bank::query()->where('user_id', $businessId)->first();
            if (!$businessBank) {
                Log::emergency("Business user with id:".$businessId." doesn't have a bank details saved,
                paystack sub account code cannot be generated, hence order made won't split payment to this seller.");
                return null;
            }
            $bizUser = User::find($businessId);
            if (!$bizUser) {
                Log::error("Business User id: ". $businessId." not found");
                return null;
            }
            $response = Http::withToken(config()->get('gateway.paystack.key'))->post(config()->get('gateway.paystack.base_url') . '/subaccount', [
                'business_name' => $bizUser->first_name.' '.$bizUser->last_name, // TODO::Should be replaced with business name
                'bank_code' => $businessBank->bankCode,
                'account_number' => $businessBank->account_number,
                'primary_contact_email' => $bizUser->email,
                'percentage_charge' => 30,
            ]);

            $response_decoded = json_decode($response);

            if ($response->status() === 200 && $response_decoded->status === true) {
                $data = $response_decoded->data;
                return PaystackAccount::query()->create([
                    'business_id', $businessId,
                    'account_number' => $data->account_number,
                    'account_name' => $data->account_name,
                    'bank_code' => $businessBank->bankCode,
                    'settlement_bank' => $data->settlement_bank,
                    'sub_account_code' => $data->subaccount_code,
                    'sub_account_id' => $data->id,
                    'currency' => $data->currency,
                ]);
            }
            return null;
        }
        return $paystack_account;
    }
}
