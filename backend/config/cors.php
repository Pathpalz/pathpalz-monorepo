<?php

// return [
    
    
    
//     'paths' => ['api/*', 'sanctum/csrf-cookie'],

//     'allowed_methods' => ['*'], // Allow all HTTP methods

//     'allowed_origins' => [
//         'http://localhost:5173',
//         'https://demo-p-2rgn.vercel.app',
//         'https://palzync-frontend.vercel.app',
//         'https://palzync.pathpalz.com'
//     ],


//     'allowed_origins_patterns' => ['https://.*\.vercel\.app'],

//     'allowed_headers' => ['*'], // Allow all headers for testing; restrict later

//     'exposed_headers' => [],

//     'max_age' => 3600,

//     'supports_credentials' => true,
// ];


return [

    'paths' => ['api/*', 'sanctum/csrf-cookie'],

    'allowed_methods' => ['*'], // Allow all HTTP methods

    'allowed_origins' => [
        'http://localhost:5173',
        'https://demo-p-2rgn.vercel.app',
        'https://palzync-frontend.vercel.app',
        'https://palzync.pathpalz.com',
        'https://martzync.com' 
    ],

    'allowed_origins_patterns' => ['https://.*\.vercel\.app'],

    'allowed_headers' => ['*'], 

    'exposed_headers' => [],

    'max_age' => 3600,

    'supports_credentials' => true,
];