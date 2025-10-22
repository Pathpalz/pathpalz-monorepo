<!DOCTYPE html>
<html>
<head>
    <title>{{ $title }}</title>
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

        .age-restricted {
            padding: 10px;
            display: flex;
            align-items: center;
            gap: 8px;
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
        .product-item:last-child {
            border-bottom: none;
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
        .product-details p {
            margin: 0;
            padding: 0;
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
        <img src="{{ asset('/images/logo_full.png') }}" alt="Pathpalz Logo" id="logo">
        <p>Hello {{ $username }}</p>
        <p>{!! $body !!}</p>
    </div>
    @if ($isAgeRestricted)
        <p class="age-restricted"><span><svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 26 26" fill="none">
<path d="M12.9316 19H13.0648" stroke="#0078D9" stroke-width="1.92" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M25 13C25 6.3728 19.6272 1 13 1C6.3728 1 1 6.3728 1 13C1 19.6272 6.3728 25 13 25C19.6272 25 25 19.6272 25 13Z" stroke="#0078D9" stroke-width="1.28" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M13 12.9999V6.33301" stroke="#0078D9" stroke-width="1.28" stroke-linecap="round" stroke-linejoin="round"/>
</svg></span> <span>Age Restriction Delivery: Someone over the age of 18 with a valid must be present for this delivery. Learn more about age restrictions</span></p>
    @endif

    <p>Order Number: {{ $order->order_number }}</p>

    <h3>Item Detail:</h3>
    <div class="product-item">
        <img src="{{ $imageUrl }}" alt="{{ $item->product->name }}" class="product-image">
        <div class="product-details">
            <p class="product-quantity">{{ $name }}</p>
            <p class="product-quantity">Quantity: {{ $item->quantity }}</p>
            <p class="product-quantity">Price: {{ $currency }} {{ number_format($item->price - $item->discounted_amount, 2) }}</p>
        </div>
    </div>

    <p>{!! $subBody !!}</p>

    <p>Thank you for shopping with Palzync. If you have any questions or need assistance, feel free to contact our support team.</p>
    <p>Kind regards,</p>

    <div class="footer">
        <p>&copy; {{ date('Y') }} Palzync Ltd. All rights reserved.</p>
    </div>
</div>
</body>
</html>
