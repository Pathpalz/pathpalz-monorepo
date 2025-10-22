<!DOCTYPE html>
<html>
<head>
    <title>Order Created</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333;
            font-size: 14px;
        }
        #logo {
            width: 150px;
            height: auto;
            display: block;
            margin: 0 auto 15px auto;
        }
        .container {
            width: 100%;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
            border: 1px solid #ddd;
            border-radius: 5px;
        }
        .product-item {
            display: flex;
            align-items: center;
            margin-bottom: 15px;
            padding-bottom: 15px;
            border-bottom: 1px solid #eee;
        }
        .product-image {
            width: 80px;
            height: 80px;
            margin-right: 15px;
            object-fit: cover;
            border-radius: 4px;
        }
        .product-details {
            flex-grow: 1;
        }
        .product-details .product-name {
            font-weight: bold;
            font-size: 1.1em;
        }
        .product-details .product-quantity {
            color: #666;
            font-size: 0.9em;
        }
        .footer {
            margin-top: 20px;
            text-align: center;
            font-size: 0.8em;
            color: #888;
        }
    </style>
</head>
<body>
<div class="container">
    <div>
        <img src="{{ asset('/images/logo_full.png') }}" alt="Palzync Logo" id="logo">
        <p>Hello {{ $username }},</p>
        {!! $body !!}
    </div>

    <p><strong>Order Number:</strong> {{ $order->order_number }}</p>

    <h3>Item Details:</h3>
    @foreach($order->items as $item)
        @php
            if (!is_null($item->variation_id)) {
                $imageUrl = $item->variation->image->first()['url'];
            } elseif (!is_null($item->giftCardOrder)) {
                $imageUrl = $item->giftCardOrder->giftCard->image->first()['url'];
            } else {
                $imageUrl = $item->product->image->first()['url'];
            }
            $name = !is_null($item->product_id)
                ? optional($item->product)->name
                : optional(optional($item->giftCardOrder)->giftCard)->name;
            $variationString = !is_null($item->variation_id)
                ? "(Variation) - Color: ".$item->variation->color
                : '';
        @endphp
        <div class="product-item">
            <img src="{{ $imageUrl }}" alt="{{ $name }}" class="product-image">
            <div class="product-details">
                <p class="product-name">{{ $name }}</p>
                <p class="product-quantity">Quantity: {{ $item->quantity }} {{ $variationString }}</p>
                <p class="product-quantity">Price: {{ $currency }} {{ number_format($item->price - $item->discounted_amount, 2) }}</p>
            </div>
        </div>
    @endforeach

    <p><strong>Total Price: {{ $currency.' '.number_format(($order->total_price - $order->discount_amount) + $order->shipping_cost + $order->vat_amount, 2) }}</strong></p>

    @if($subBody)
        {!! $subBody !!}
    @endif

    <p>Thank you for shopping with Palzync. Please complete your payment to process this order.</p>
    <p>Kind regards,<br>PMartzync Team</p>

    <div class="footer">
        <p>&copy; {{ date('Y') }} Martzync Ltd. All rights reserved.</p>
    </div>
</div>
</body>
</html>
