<?php

return [

    'stripe' => [
        'base_url' => env('STRIPE_BASE_URL', 'https://api.stripe.com'),
        'key' => env('STRIPE_API_KEY'),
        'publishable' => env('STRIPE_PUBLISHABLE_KEY'),
        'endpoint_secret' => env('STRIPE_ENDPOINT_SECRET'),
    ],

    'paystack' => [
        'base_url' => env('PAYSTACK_BASE_URL', 'https://api.paystack.co'),
        'key' => env('PAYSTACK_SECRET_KEY'),
    ],
];
