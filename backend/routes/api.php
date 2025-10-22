<?php

use App\Http\Controllers\API\Admin\AdminAuctionController;
use App\Http\Controllers\API\Admin\AdminBankController;
use App\Http\Controllers\API\Admin\AdminController;
use App\Http\Controllers\API\Admin\AdminAuctionCategoryController;
use App\Http\Controllers\API\Admin\AdminCategoryController;
use App\Http\Controllers\API\Admin\AdminDashboardController;
use App\Http\Controllers\API\Admin\AdminDiscountCodeController;
use App\Http\Controllers\API\Admin\AdminGiftCardController;
use App\Http\Controllers\API\Admin\AdminOccasionController;
use App\Http\Controllers\API\Admin\AdminOrderController;
use App\Http\Controllers\API\Admin\AdminOrderReturnController;
use App\Http\Controllers\API\Admin\AdminPaymentGatewayOptionController;
use App\Http\Controllers\API\Admin\AdminPaymentTransactionController;
use App\Http\Controllers\API\Admin\AdminPlatformOverallFeedbackController;
use App\Http\Controllers\API\Admin\AdminProductController;
use App\Http\Controllers\API\Admin\AdminProductSettingController;
use App\Http\Controllers\API\Admin\AdminProductTagController;
use App\Http\Controllers\API\Admin\AdminRefundController;
use App\Http\Controllers\API\Admin\AdminReviewController;
use App\Http\Controllers\API\Admin\AdminShippingOptionController;
use App\Http\Controllers\API\Admin\AdminSubCategoryController;
use App\Http\Controllers\API\Admin\AdminTransferController;
use App\Http\Controllers\API\Admin\AdminVatController;
use App\Http\Controllers\API\AuctionCategoryController;
use App\Http\Controllers\API\AuctionController;
use App\Http\Controllers\API\Business\BusinessAuctionBidController;
use App\Http\Controllers\API\Business\BusinessAuctionController;
use App\Http\Controllers\API\Business\BusinessBusinessCardController;
use App\Http\Controllers\API\Business\BusinessDashboardController;
use App\Http\Controllers\API\Business\BusinessOrderController;
use App\Http\Controllers\API\Business\BusinessOrderReturnController;
use App\Http\Controllers\API\Business\BusinessPaymentTransactionController;
use App\Http\Controllers\API\Business\BusinessProductController;
use App\Http\Controllers\API\Business\BusinessReviewController;
use App\Http\Controllers\API\Business\BusinessStoreCustomizationController;
use App\Http\Controllers\API\Business\BusinessStorefrontController;
use App\Http\Controllers\API\Business\BusinessTransferController;
use App\Http\Controllers\API\BusinessCardController;
use App\Http\Controllers\API\CartController;
use App\Http\Controllers\API\CategoryController;
use App\Http\Controllers\API\CityController;
use App\Http\Controllers\API\CountryController;
use App\Http\Controllers\API\Dispatch\DispatchedOrderController;
use App\Http\Controllers\API\General\ContactFormController;
use App\Http\Controllers\API\General\PlatformOverallFeedbackController;
use App\Http\Controllers\API\GiftCardController;
use App\Http\Controllers\API\Mobile\OrderMobileController;
use App\Http\Controllers\API\NotificationController;
use App\Http\Controllers\API\OrderController;
use App\Http\Controllers\API\PaymentGatewayOptionController;
use App\Http\Controllers\API\ProductBrowsingHistoryController;
use App\Http\Controllers\API\ProductController;
use App\Http\Controllers\API\ShippingOptionController;
use App\Http\Controllers\API\StateController;
use App\Http\Controllers\API\StorefrontController;
use App\Http\Controllers\API\SubCategoryController;
use App\Http\Controllers\API\User\UserAuctionBidController;
use App\Http\Controllers\API\User\UserAuctionController;
use App\Http\Controllers\API\User\UserCartController;
use App\Http\Controllers\API\User\UserGiftCardController;
use App\Http\Controllers\API\User\UserOrderController;
use App\Http\Controllers\API\User\UserOrderReturnController;
use App\Http\Controllers\API\User\UserReviewController;
use App\Http\Controllers\API\User\UserShippingAddressController;
use App\Http\Controllers\API\User\UserWishlistController;
use App\Http\Controllers\API\WebhookController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\API\FeedbackController;
use App\Http\Controllers\API\DriverController;
use App\Http\Controllers\API\DataSyncController;
use App\Http\Controllers\API\BankController;
use App\Http\Controllers\API\ForexController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| is assigned the "api" middleware group. Enjoy building your API!
|
*/

Route::get('/test-slack-log', function () {
    \Log::error('Testing Slack log from Laravel via Log::error()');
    return 'Slack test log sent!';
});


/* *
 * *
 * * GENERAL ROUTES
 * *
 * */
Route::get('/list/countries', [CountryController::class, 'index']);
Route::get('/list/states', [StateController::class, 'index']);
Route::get('/list/cities', [CityController::class, 'index']);
Route::get('/gift-cards/by-occasion', [GiftCardController::class, 'getByOccasion']);
Route::get('/gift-cards/by-price', [GiftCardController::class, 'getByPrice']);
Route::get('/products/{slug}/also-bought', [ProductController::class, 'alsoBought']);
Route::get('/getBanks', [BankController::class, 'ngnBanksApiList']);
Route::post('/submit-contact-form', [ContactFormController::class, 'submitForm']);
Route::post('/submit-feedback-form', [PlatformOverallFeedbackController::class, 'submitFeedback']);
Route::get('/forex-rates', [ForexController::class, 'getRates']);

/* *
 * *
 * * WEBHOOK ROUTES - ACCESSIBLE BY MACHINE API CALL - SHOULD NOT BE USER PROTECTED
 * *
 * */
Route::post('/webhook/stripe', [WebhookController::class, 'stripeWebhook']);
Route::post('/webhook/paystack', [WebhookController::class, 'payStackWebhook']);

Route::get('/driver/assign-storefronts', [DriverController::class, 'assignDriverToStorefront']);
Route::get('/driver/storefronts', [DriverController::class, 'getDriverWithStorefronts']);
Route::get('/admin/feedback', [FeedbackController::class, 'getAllFeedback']);
Route::get('/admin/feedback/{id}/responses', [FeedbackController::class, 'getFeedbackResponses']);
Route::post('/feedback', [FeedbackController::class, 'store']);
Route::post('/deliveries/request/{storeId}', [DriverController::class, 'sendDeliveryRequest']);
Route::post('/deliveries/respond', [DriverController::class, 'respondToDelivery']);
Route::post('/deliveries/tracking/update', [DriverController::class, 'updateDeliveryTracking']);
Route::post('/delivery/send-to-driver/{driver_id}', [DriverController::class, 'sendDeliveryToDriver']);
Route::get('/delivery/available', [DriverController::class, 'getAvailableDeliveries']);
Route::post('/delivery/claim', [DriverController::class, 'claimDelivery']);
Route::get('/driver/deliveries/status', [DriverController::class, 'getDeliveriesByStatus']);
Route::get('/gift-cards/getAllGiftCards', [GiftCardController::class, 'index']);
Route::post('/webhook/sync-user', [DataSyncController::class, 'syncUser']);


/* *
 * *
 * * BUSINESS ROUTES - ACCESSIBLE BY LOGGED IN BUSINESS TYPE ONLY
 * *
 * */

Route::middleware('check.auth.user:business')->prefix('business')->group(function () {
    Route::prefix('dashboard')->group(function() {
        Route::get('/statistics', [BusinessDashboardController::class, 'statistics']);
        Route::get('/yearly-sales-stats', [BusinessDashboardController::class, 'getYearlySalesStats']);
        Route::get('/top-selling-stats', [BusinessDashboardController::class, 'getTopSellingProducts']);
        Route::get('/auction-bid-stats', [BusinessDashboardController::class, 'getAuctionBidStats']);
        Route::get('/product-and-order-stats', [BusinessDashboardController::class, 'storefrontProductAndOrderStats']);
        Route::get('/inventory-stats', [BusinessDashboardController::class, 'getInventoryStats']);
    });

    Route::prefix('storefronts')->group(function () {
        Route::get('/', [BusinessStorefrontController::class, 'index']);
        Route::post('/', [BusinessStorefrontController::class, 'store']);
        Route::get('/{storefrontId}', [BusinessStorefrontController::class, 'show']);
        Route::put('/{storefrontId}', [BusinessStorefrontController::class, 'update']);
        Route::delete('/{storefrontId}', [BusinessStorefrontController::class, 'destroy']);
        Route::get('/fetch-single-storefront/{id}', [BusinessStorefrontController::class, 'getById']);
        Route::post('/fetch/data', [BusinessStorefrontController::class, 'getStorefrontBySlug']);
        Route::get('/storefront/{id}/drivers', [DriverController::class, 'getStorefrontWithDrivers']);
    });

    //Bank
    Route::put('updateBank/{bankid}', [BankController::class, 'updateBank']);
    Route::post('addBank', [BankController::class, 'addBank']);
    Route::get('getBankPerUser', [BankController::class, 'getBankPerUser']);
    Route::delete('bank/{id}', [BankController::class, 'bank']);

    Route::get('product-with-without-store', [BusinessStorefrontController::class, 'productsWithorWithoutStore']);

    Route::prefix('orders')->group(function () {
        Route::get('/list', [BusinessOrderController::class, 'index']);
        Route::post('/{order}/confirm', [BusinessOrderController::class, 'confirmOrder']);
        Route::post('/{order}/dispatch', [BusinessOrderController::class, 'dispatchOrder']);
        Route::post('/{order}/mark-completed', [BusinessOrderController::class, 'markCompleted']);
        Route::get('/{order}', [BusinessOrderController::class, 'single']);
    });

    Route::prefix('order-returns')->group(function() {
        Route::get('/', [BusinessOrderReturnController::class, 'index']);
        Route::get('/{return}', [BusinessOrderReturnController::class, 'show']);
        Route::put('/update-status/{return}', [BusinessOrderReturnController::class, 'updateStatus']);
        Route::post('/add-delivery-details/{return}', [BusinessOrderReturnController::class, 'addDeliveryDetails']);
        Route::post('/reject/{return}', [BusinessOrderReturnController::class, 'rejectReturnRequest']);
        Route::post('/accept/{return}', [BusinessOrderReturnController::class, 'acceptReturnRequest']);
        Route::post('/add-media/{return}', [BusinessOrderReturnController::class, 'addMedia']);
        Route::post('/remove-media/{return}', [BusinessOrderReturnController::class, 'removeMedia']);
    });

    Route::prefix('products')->group(function () {
        Route::get('/list-ordered-products', [BusinessProductController::class, 'listOrderedProducts']);
        Route::get('/get-excel-file', [BusinessProductController::class, 'getExcelFile']);
        Route::post('/import-bulk-excel', [BusinessProductController::class, 'import']);
        Route::post('/add-to-store-front', [BusinessProductController::class, 'addToStoreFront']);
        Route::get('/ordered-product-details/{product}', [BusinessProductController::class, 'AnOrderedProductDetails']);
        Route::post('/add-image/{product}', [BusinessProductController::class, 'addImage']);
        Route::post('/remove-image/{product}', [BusinessProductController::class, 'removeImage']);
        Route::get('/{product}', [BusinessProductController::class, 'show']);
        Route::delete('/{product}', [BusinessProductController::class, 'destroy']);
        Route::put('/{product}', [BusinessProductController::class, 'update']);
        Route::post('/', [BusinessProductController::class, 'store']);
        Route::get('/', [BusinessProductController::class, 'index']);
    });

    Route::prefix('categories')->group(function () {
        Route::get('/', [CategoryController::class, 'index']);
        Route::get('/{category}', [CategoryController::class, 'show']);
    });

    Route::prefix('sub-categories')->group(function () {
        Route::get('/', [SubCategoryController::class, 'index']);
        Route::get('/{subCategory}', [SubCategoryController::class, 'show']);
    });

    Route::prefix('auction-categories')->group(function() {
        Route::get('/', [AuctionCategoryController::class, 'index']);
        Route::get('/{auctionCategory}', [AuctionCategoryController::class, 'show']);
    });

    Route::prefix('reviews')->name('reviews')->group(function() {
        Route::get('/', [BusinessReviewController::class, 'index']);
        Route::get('/{review}', [BusinessReviewController::class, 'show']);
    });

    Route::prefix('auctions')->group(function () {
        Route::get('/get-filters', [BusinessAuctionController::class, 'getFilters']);
        Route::get('/statistics', [BusinessAuctionController::class, 'statistics']);
        Route::get('/', [BusinessAuctionController::class, 'index']);
        Route::get('/{auction}', [BusinessAuctionController::class, 'show']);
        Route::post('/', [BusinessAuctionController::class, 'store']);
        Route::post('/add-image/{auction}', [BusinessAuctionController::class, 'addImage']);
        Route::post('/remove-image/{auction}', [BusinessAuctionController::class, 'removeImage']);
        Route::delete('/{auction}', [BusinessAuctionController::class, 'destroy']);
        Route::put('/{auction}', [BusinessAuctionController::class, 'update']);

        Route::prefix('auction-bids')->group(function() {
            Route::get('/{auction}', [BusinessAuctionBidController::class, 'index']);
            Route::get('/{slug}', [BusinessAuctionBidController::class, 'show']);
        });
    });

    Route::prefix('business-cards')->group(function() {
        Route::post('/pay/{storeId}', [BusinessBusinessCardController::class, 'payForBusinessCard']);
        Route::get('/{storeId}/checkout/payment/{reference}/status', [BusinessBusinessCardController::class, 'checkPaymentStatus']);
        Route::post('/{storeId}', [BusinessBusinessCardController::class, 'createBusinessCard']);
        Route::put('/{businessCardSlug}/{storeId}', [BusinessBusinessCardController::class, 'updateBusinessCard']);
        Route::get('/{businessCardSlug}/{storeId}', [BusinessBusinessCardController::class, 'getBusinessCard']);
        // Route::get('/by-business/{business_id}', [BusinessBusinessCardController::class, 'getBusinessCardsByBusinessIds']);
    });

    Route::get('/business-cards', [BusinessBusinessCardController::class, 'getBusinessCardsByBusinessId']);

    Route::post('/create-store-customization/{storeId}', [BusinessStoreCustomizationController::class, 'StoreCustomization']);
    Route::post('update-store-customization/{Id}', [BusinessStoreCustomizationController::class, 'UpdateStoreCustomization']);
    Route::get('show-store-customization/{Id}', [BusinessStoreCustomizationController::class, 'FetchStoreCustomization']);
    Route::get('get/all/customization/per/business', [BusinessStoreCustomizationController::class, 'getAllCustomizations']);

    Route::prefix('payment-gateway-options')->group(function () {
        Route::get('/', [PaymentGatewayOptionController::class, 'index']);
        Route::get('/{payment-gateway-option}', [PaymentGatewayOptionController::class, 'show']);
    });

    Route::prefix('shipping-options')->group(function() {
        Route::get('/', [ShippingOptionController::class, 'index']);
        Route::get('/{shippingOption}', [ShippingOptionController::class, 'show']);
    });

    Route::post('/feedback', [FeedbackController::class, 'store']);
    Route::get('/feedbacks/perUser', [FeedbackController::class, 'index']);
    Route::get('/adminReplyPerUser', [FeedbackController::class, 'AdminReplyPerUser']);
    Route::get('/adminReplyPerUserById/{id}', [FeedbackController::class, 'AdminReplies']);
    Route::get('/feedbacks/{id}', [FeedbackController::class, 'show']);
    Route::post('/feedbacks/{id}', [FeedbackController::class, 'update']);
    Route::delete('/feedback/{id}', [FeedbackController::class, 'destroy']);
    Route::post('/admin-reply/{feedback_id}/user-reply', [FeedbackController::class, 'userReply']);

    Route::prefix('/notifications')->group(function() {
        Route::get('/all', [NotificationController::class, 'allNotifications']);
        Route::get('/unread', [NotificationController::class, 'unreadNotifications']);
        Route::patch('/mark-all-as-read', [NotificationController::class, 'markAllAsRead']);
        Route::patch('/{notification}', [NotificationController::class, 'markAsRead']);
        Route::delete('/delete-all', [NotificationController::class, 'deleteAllNotifications']);
        Route::delete('/{notification}', [NotificationController::class, 'deleteANotification']);
    });

    Route::prefix('payment-transactions')->group(function() {
        Route::prefix('transfers')->group(function() {
            Route::get('/{transfer}', [BusinessTransferController::class, 'show']);
            Route::get('/', [BusinessTransferController::class, 'index']);
            Route::post('/', [AdminTransferController::class, 'store']);
        });

        Route::get('/', [BusinessPaymentTransactionController::class, 'index']);
        Route::get('/{orderItem}/{transaction}', [BusinessPaymentTransactionController::class, 'show']);
        Route::get('/download', [BusinessPaymentTransactionController::class, 'downloadList']);
    });
});
//});

/* *
 * *
 * * PLATFORM ROUTES - ACCESSIBLE BY LOGGED IN PLATFORM TYPE ONLY
 * *
 * */

Route::middleware('check.auth.user:platform')->prefix('admin')->group(function () {
    Route::prefix('dashboard')->group(function() {
        Route::get('/statistics', [AdminDashboardController::class, 'statistics']);
        Route::get('/yearly-onboarding-stats', [AdminDashboardController::class, 'getYearlyOnboardingStats']);
        Route::get('/yearly-income-stats', [AdminDashboardController::class, 'getYearlyIncomeStats']);
    });

    Route::get('/getAllStorefrontAndProducts', [AdminController::class, 'getAllStorefrontAndProducts']);
    Route::get('/showAllStorefrontById/{id}', [AdminController::class, 'showAllStorefrontById']);
    Route::get('/showAStorefrontWithProduct/{slug}', [AdminController::class, 'showAllStorefrontById']);
    Route::get('gift-card/transactions', [AdminController::class, 'getAdminTransactions']);
    Route::post('/admin/set-platform-limit', [AdminGiftCardController::class, 'setPlatformLimit']);
    Route::post('/feedback/{id}/reply', [FeedbackController::class, 'reply']);

    Route::resource('general-feedbacks', AdminPlatformOverallFeedbackController::class);

    Route::get('/admin/feedbacks', [AdminController::class, 'getAllFeedbacks']);
    Route::put('/feedbacks/{id}/complete', [FeedbackController::class, 'markAsCompleted']);
    Route::post('/create-occassion', [AdminOccasionController::class, 'store']);

    Route::prefix('payment-transactions')->group(function() {
        Route::prefix('refunds')->group(function() {
            Route::post('/{transaction}', [AdminRefundController::class, 'store']);
            Route::get('/{refund}', [AdminRefundController::class, 'show']);
            Route::get('/', [AdminRefundController::class, 'index']);
        });

        Route::prefix('transfers')->group(function() {
            Route::get('/{transfer}', [AdminTransferController::class, 'show']);
            Route::get('/', [AdminTransferController::class, 'index']);
            Route::post('/', [AdminTransferController::class, 'store']);
        });

        Route::get('/', [AdminPaymentTransactionController::class, 'index']);
        Route::get('/{transaction}', [AdminPaymentTransactionController::class, 'show']);
        Route::get('/download', [AdminPaymentTransactionController::class, 'downloadList']);
    });

    Route::prefix('bank-details')->group(function() {
        Route::get('/', [AdminBankController::class, 'index']);
        Route::get('/{id}', [AdminBankController::class, 'show']);
        Route::put('/{id}', [AdminBankController::class, 'update']);
        Route::delete('/{id}', [AdminBankController::class, 'destroy']);
    });

    Route::prefix('orders')->group(function() {
        Route::put('/cancel-an-order/{order}', [AdminOrderController::class, 'cancelAnOrder']);
        Route::put('/update-status/{order}', [AdminOrderController::class, 'updateStatus']);
        Route::delete('/{order}', [AdminOrderController::class, 'destroy']);
        Route::get('/', [AdminOrderController::class, 'index']);
        Route::get('/{order}', [AdminOrderController::class, 'show']);
        Route::get('/{order}/payment-transactions', [AdminOrderController::class, 'getPaymentTransactions']);
        Route::get('/{order}/checkout/payment/{reference}/status', [AdminOrderController::class, 'checkPaymentStatus']);
    });

    Route::prefix('order-returns')->group(function() {
        Route::get('/', [AdminOrderReturnController::class, 'index']);
        Route::get('/{return}', [AdminOrderReturnController::class, 'show']);
        Route::put('/update-status/{return}', [AdminOrderReturnController::class, 'updateStatus']);
        Route::post('/reject/{return}', [AdminOrderReturnController::class, 'rejectReturnRequest']);
        Route::post('/accept/{return}', [AdminOrderReturnController::class, 'acceptReturnRequest']);
    });

    Route::get('/get-all-products', [AdminController::class, 'getAllProducts']);
    Route::get('/products/active', [AdminController::class, 'getActiveProducts']);
    Route::get('/products/business/{businessId}', [AdminController::class, 'getProductsByBusiness']);
    Route::put('/feedbacks/{id}/complete', [FeedbackController::class, 'markAsCompleted']);

    Route::resource('discount-codes', AdminDiscountCodeController::class);
    Route::resource('shipping-options', AdminShippingOptionController::class);
    Route::resource('payment-gateway-options', AdminPaymentGatewayOptionController::class);
    Route::resource('auction-categories', AdminAuctionCategoryController::class);
    Route::resource('categories', AdminCategoryController::class);
    Route::resource('sub-categories', AdminSubCategoryController::class);

    Route::prefix('reviews')->group(function() {
        Route::get('/', [AdminReviewController::class, 'index']);
        Route::get('/{review}', [AdminReviewController::class, 'show']);
        Route::delete('/{review}', [AdminReviewController::class, 'destroy']);
        Route::put('/update-status/{review}', [AdminReviewController::class, 'updateReviewStatus']);
    });

    Route::prefix('products')->group(function () {
        Route::get('/get-filters', [AdminProductController::class, 'getFilters']);
        Route::post('/add-image/{product}', [AdminProductController::class, 'addImage']);
        Route::post('/remove-image/{product}', [AdminProductController::class, 'removeImage']);
        Route::delete('/{product}', [AdminProductController::class, 'destroy']);
        Route::get('/', [AdminProductController::class, 'index']);
        Route::get('/{product}', [AdminProductController::class, 'show']);
        Route::post('/', [AdminProductController::class, 'store']);
        Route::put('/{product}', [AdminProductController::class, 'update']);
        Route::post('/add-to-store-front', [AdminProductController::class, 'addToStoreFront']);
        Route::post('/add-remove-tags', [AdminProductController::class, 'addOrRemoveTags']);

        Route::prefix('global-product-reviews')->group(function () {
            Route::get('/pending-review', [AdminProductController::class, 'pendingReview']);
            Route::get('/pending-review/{product}', [AdminProductController::class, 'singleReview']);
            Route::put('/{product}/review', [AdminProductController::class, 'submitReview']);
        });
    });

    Route::prefix('auctions')->group(function () {
        Route::get('/get-filters', [AuctionController::class, 'getFilters']);
        Route::get('/statistics', [AdminAuctionController::class, 'statistics']);
        Route::get('/', [AdminAuctionController::class, 'index']);
        Route::get('/{auction}/{businessId}', [AdminAuctionController::class, 'show']);
        Route::post('/', [AdminAuctionController::class, 'store']);
        Route::post('/add-image/{auction}', [AdminAuctionController::class, 'addImage']);
        Route::post('/remove-image/{auction}', [AdminAuctionController::class, 'removeImage']);
        Route::delete('/{auction}/{businessId}', [AdminAuctionController::class, 'destroy']);
        Route::put('/{auction}', [AdminAuctionController::class, 'update']);
    });

    Route::prefix('gift-cards')->group(function() {
        Route::get('/active', [AdminController::class, 'getActiveGiftCards']);
        Route::get('/fetch-all/gift-cards/per-business/{businessId}', [AdminGiftCardController::class, 'getGiftCardsByBusinessId']);
        Route::get('/stats', [AdminGiftCardController::class, 'viewGiftCardStats']);
        Route::post('/create-cards', [AdminGiftCardController::class, 'create']);
        Route::put('/update-cards/{id}', [AdminGiftCardController::class, 'update']);
        Route::get('/{giftCard}', [AdminGiftCardController::class, 'getGiftCardById']);
        Route::get('/storefront/{storeId}', [AdminController::class, 'getGiftCardsByStore']);
        Route::get('/', [AdminController::class, 'getAllGiftCards']);
    });

    Route::prefix('gift-card-limits')->group(function () {
        Route::get('/', [AdminGiftCardController::class, 'getAllLimit']);
        Route::post('/', [AdminGiftCardController::class, 'createLimit']);
        Route::get('/{id}', [AdminGiftCardController::class, 'showAUniqueLimit']);
        Route::put('/{id}', [AdminGiftCardController::class, 'updateLimit']);
    });

    Route::prefix('vats')->group(function () {
        Route::get('/purchased-item-vat', [AdminVatController::class, 'listPurchasedItemVats']);
        Route::get('/{vat}', [AdminVatController::class, 'show']);
        Route::delete('/{vat}', [AdminVatController::class, 'destroy']);
        Route::put('/{vat}', [AdminVatController::class, 'update']);
        Route::post('/', [AdminVatController::class, 'store']);
        Route::get('/', [AdminVatController::class, 'index']);
    });

    Route::prefix('/notifications')->group(function() {
        Route::get('/all', [NotificationController::class, 'allNotifications']);
        Route::get('/unread', [NotificationController::class, 'unreadNotifications']);
        Route::patch('/mark-all-as-read', [NotificationController::class, 'markAllAsRead']);
        Route::patch('/{notification}', [NotificationController::class, 'markAsRead']);
        Route::delete('/delete-all', [NotificationController::class, 'deleteAllNotifications']);
        Route::delete('/{notification}', [NotificationController::class, 'deleteANotification']);
    });

    // Route::prefix('/product-tags')->group(function() {
    //     Route::get('/list-tag-actions', [AdminProductTagController::class, 'listTagActions']);
    // });
    // Route::resource('product-tags', AdminProductTagController::class)->except(['show']);
    
    Route::prefix('product-tags')->group(function () {
    Route::get('list-tag-action', [AdminProductTagController::class, 'listTagActions']);
});

Route::resource('product-tags', AdminProductTagController::class)
     ->except(['show'])
     ->where(['product_tag' => '[0-9]+']);

    

    Route::prefix('product-settings')->group(function() {
        Route::get('/', [AdminProductSettingController::class, 'index']);
        Route::put('/', [AdminProductSettingController::class, 'update']);
    });
});



/* *
 * *
 * * BUYER ROUTES - ACCESSIBLE BY LOGGED-IN USER TYPE ONLY
 * *
 * */
Route::middleware('check.auth.user:user')->prefix('users')->group(function () {

    Route::prefix('products')->group(function () {
        Route::get('/', [ProductController::class, 'index']);
        Route::get('/all-products-web', [ProductController::class, 'indexWeb']);
        Route::get('/{product}', [ProductController::class, 'show']);
    });

    Route::prefix('categories')->group(function () {
        Route::get('/', [CategoryController::class, 'index']);
        Route::get('/{category}', [CategoryController::class, 'show']);
    });

    Route::prefix('sub-categories')->group(function () {
        Route::get('/', [SubCategoryController::class, 'index']);
        Route::get('/{subCategory}', [SubCategoryController::class, 'show']);
    });
    

    Route::prefix('auction-categories')->group(function() {
        Route::get('/', [AuctionCategoryController::class, 'index']);
        Route::get('/{auctionCategory}', [AuctionCategoryController::class, 'show']);
    });

    Route::prefix('reviews')->name('reviews')->group(function() {
        Route::get('/pending', [UserReviewController::class, 'listPendingReviews']);
        Route::get('/', [UserReviewController::class, 'index']);
        Route::post('/', [UserReviewController::class, 'store']);
        Route::get('/{review}', [UserReviewController::class, 'show']);
        Route::put('/{review}', [UserReviewController::class, 'update']);
        Route::post('/remove-media/{review}', [UserReviewController::class, 'removeMedia']);
    });

    Route::prefix('auctions')->name('auctions')->group(function() {
        Route::get('/', [AuctionController::class, 'index']);
        Route::get('/get-filters', [AuctionController::class, 'getFilters']);
        Route::get('/{auction}', [AuctionController::class, 'show']);
        Route::prefix('buyer-history')->name('buyer-history')->group(function() {
            Route::get('/list-auctions', [UserAuctionController::class, 'index']);
            Route::get('/single-auction/{auctionBid}', [UserAuctionController::class, 'show']);
        });
    });

    Route::prefix('shipping-address')->group(function() {
        Route::put('/set-as-default/{shippingAddressId}', [UserShippingAddressController::class, 'setAsDefault']);
        Route::put('/{shippingAddressId}', [UserShippingAddressController::class, 'update']);
        Route::delete('/{shippingAddressId}', [UserShippingAddressController::class, 'destroy']);
        Route::resource('', UserShippingAddressController::class);
    });

    Route::prefix('orders')->group(function() {
        Route::get('/list-by-items-details', [UserOrderController::class, 'listByItemsDetails']);
        Route::put('/cancel-an-order/{order}', [UserOrderController::class, 'cancelAnOrder']);
        Route::put('/{order}', [UserOrderController::class, 'update']);
        Route::get('/{order}', [UserOrderController::class, 'show']);
        Route::post('/apply-gift-card/{order}', [UserOrderController::class, 'applyGiftCardToOrder']);
        Route::post('/{order}/pay', [UserOrderController::class, 'pay']);
        Route::get('/{order}/checkout/payment/{reference}/status', [UserOrderController::class, 'checkPaymentStatus']);
        Route::resource('', UserOrderController::class);
    });

    Route::prefix('order-returns')->group(function() {
        Route::get('/', [UserOrderReturnController::class, 'index']);
        Route::get('/{return}', [UserOrderReturnController::class, 'show']);
        Route::post('/', [UserOrderReturnController::class, 'store']);
        Route::put('/cancel/{return}', [UserOrderReturnController::class, 'cancel']);
        Route::post('/add-media/{return}', [UserOrderReturnController::class, 'addMedia']);
        Route::post('/remove-media/{return}', [UserOrderReturnController::class, 'removeMedia']);
    });

    Route::prefix('cart')->group(function() {
        Route::get('/', [UserCartController::class, 'index']);
        Route::post('/add-to-cart', [UserCartController::class, 'addToCart']);
        Route::put('/remove-from-cart', [UserCartController::class, 'removeFromCart']);
        Route::put('/apply-discount', [UserCartController::class, 'applyDiscount']);
        Route::delete('clear', [UserCartController::class, 'clearCart']);
    });


    Route::resource('wishlists', UserWishlistController::class)->except(['show', 'update']);

    Route::prefix('auction-bids')->name('auction-bids')->group(function() {
        Route::get('/{auction}', [UserAuctionBidController::class, 'index']);
        Route::post('/place-bid/{auction}', [UserAuctionBidController::class, 'store']);
        Route::put('/{auctionBid}', [UserAuctionBidController::class, 'update']);
        Route::put('/set-bid/{auctionBid}', [UserAuctionBidController::class, 'setBidAmount']);
        Route::get('/single/{auctionBid}', [UserAuctionBidController::class, 'show']);
    });

    Route::prefix('shipping-options')->group(function() {
        Route::get('/', [ShippingOptionController::class, 'index']);
        Route::get('/{shippingOption}', [ShippingOptionController::class, 'show']);
    });

    Route::prefix('gift-cards')->group(function () {
        Route::get('/get-activities', [UserGiftCardController::class, 'getActivities']);
        Route::get('/get-stats', [UserGiftCardController::class, 'getStatistics']);
        Route::get('/received', [UserGiftCardController::class, 'getReceivedGiftCards']);
        Route::get('/{giftCard}', [UserGiftCardController::class, 'getGiftCardById']);
        Route::post('/{giftCardId}/purchase', [UserGiftCardController::class, 'purchase']);
        Route::post('/{giftCardCode}/redeem', [UserGiftCardController::class, 'redeem']);
        Route::post('/{giftCardCode}/claim', [UserGiftCardController::class, 'applyToAccount']);
        Route::post('/{giftCardId}/transfer', [UserGiftCardController::class, 'transfer']);
    });

    Route::prefix('payment-gateway-options')->group(function () {
        Route::get('/', [PaymentGatewayOptionController::class, 'index']);
        Route::get('/{payment-gateway-option}', [PaymentGatewayOptionController::class, 'show']);
    });

    Route::prefix('browsing-history')->group(function() {
        Route::post('/', [ProductBrowsingHistoryController::class, 'store']);
        Route::delete('/', [ProductBrowsingHistoryController::class, 'clearAll']);
        Route::get('/', [ProductBrowsingHistoryController::class, 'index']);
    });

    Route::prefix('/notifications')->group(function() {
        Route::get('/all', [NotificationController::class, 'allNotifications']);
        Route::get('/unread', [NotificationController::class, 'unreadNotifications']);
        Route::patch('/mark-all-as-read', [NotificationController::class, 'markAllAsRead']);
        Route::patch('/{notification}', [NotificationController::class, 'markAsRead']);
        Route::delete('/delete-all', [NotificationController::class, 'deleteAllNotifications']);
        Route::delete('/{notification}', [NotificationController::class, 'deleteANotification']);
    });
});



/* *
 * *
 * * GUEST ROUTES - ACCESSIBLE BY NON LOGGED IN USERS
 * *
 * */
Route::prefix('products')->group(function () {
    Route::get('/', [ProductController::class, 'index']);
    Route::get('/all-products-web', [ProductController::class, 'indexWeb']);
    Route::get('/{product}', [ProductController::class, 'show']);
});

Route::prefix('categories')->group(function () {
    Route::get('/', [CategoryController::class, 'index']);
    Route::get('/{category}', [CategoryController::class, 'show']);
});

Route::prefix('sub-categories')->group(function () {
    Route::get('/', [SubCategoryController::class, 'index']);
    Route::get('/{subCategory}', [SubCategoryController::class, 'show']);
});

Route::prefix('auction-categories')->group(function() {
    Route::get('/', [AuctionCategoryController::class, 'index']);
    Route::get('/{auctionCategory}', [AuctionCategoryController::class, 'show']);
});

Route::prefix('shipping-options')->group(function() {
    Route::get('/', [ShippingOptionController::class, 'index']);
    Route::get('/{shippingOption}', [ShippingOptionController::class, 'show']);
});

Route::prefix('auctions')->name('auctions')->group(function() {
    Route::get('/', [AuctionController::class, 'index']);
    Route::get('/get-filters', [AuctionController::class, 'getFilters']);
    Route::get('/{auction}', [AuctionController::class, 'show']);
});

Route::get('/business-cards/{storeId}/{businessCardSlug}', [BusinessCardController::class, 'getBusinessCard']);


Route::prefix('gift-cards')->group(function () {
    Route::get('/{id}', [GiftCardController::class, 'show']);
});

Route::get('reviews', [ProductController::class, 'productReviews']);

Route::prefix('storefronts')->group(function () {
    Route::get('/{storefrontId}', [StorefrontController::class, 'show']);
    Route::post('/fetch/data', [StorefrontController::class, 'getStorefrontByUrl']);
});

Route::prefix('cart')->group(function() {
    Route::get('/', [CartController::class, 'index']);
    Route::post('/add-to-cart', [CartController::class, 'addToCart']);
    Route::put('/remove-from-cart', [CartController::class, 'removeFromCart']);
    Route::put('/apply-discount', [CartController::class, 'applyDiscount']);
    Route::delete('/clear', [CartController::class, 'clearCart']);
});


Route::prefix('orders')->group(function() {
    Route::put('/cancel-an-order/{order}', [OrderController::class, 'cancelAnOrder']);
    Route::put('/{order}', [OrderController::class, 'update']);
    Route::get('/{order}', [OrderController::class, 'show']);
    Route::post('/apply-gift-card/{order}', [OrderController::class, 'applyGiftCardToOrder']);
    Route::post('/{order}/pay', [OrderController::class, 'pay']);
    Route::get('/{order}/checkout/payment/{reference}/status', [OrderController::class, 'checkPaymentStatus']);
    Route::resource('', OrderController::class);
});

Route::prefix('payment-gateway-options')->group(function () {
    Route::get('/', [PaymentGatewayOptionController::class, 'index']);
    Route::get('/{slug}', [PaymentGatewayOptionController::class, 'show']);
});

Route::get('/get/all/occassions', [AdminOccasionController::class, 'getOccassions']);

Route::prefix('browsing-history')->group(function() {
    Route::post('/', [ProductBrowsingHistoryController::class, 'store']);
    Route::get('/', [ProductBrowsingHistoryController::class, 'index']);
});

Route::post('/transfers/verify-bank-details', [AdminPaymentTransactionController::class, 'verifyBankDetails']);

/* *
 * *
 * * DISPATCHER ROUTES - ACCESSIBLE BY DELIVERY USERS
 * *
 * */
Route::prefix('dispatcher')->group(function () {
    Route::prefix('orders')->group(function () {
        Route::get('/list-id-types', [DispatchedOrderController::class, 'getIdentityTypes']);
        Route::post('/collect-buyer-identity', [DispatchedOrderController::class, 'collectBuyerIdentity']);
    });
});

/* *
 * *
 * * MOBILE ROUTES - ACCESSIBLE BY MOBILE USERS
 * *
 * */
Route::prefix('mobile')->group(function() {
    Route::prefix('orders')->group(function () {
        Route::post('/{order}/pay', [OrderMobileController::class, 'pay']);
        Route::post('/{order}/cancel-payment', [OrderMobileController::class, 'cancelPayment']);
        Route::get('/confirm-transaction/{order}', [OrderMobileController::class, 'confirmTransaction']);
    });
});



