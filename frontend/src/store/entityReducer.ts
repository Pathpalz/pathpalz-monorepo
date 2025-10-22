import { combineReducers } from "@reduxjs/toolkit";
import { adminBusinessReducer } from "./slices/adminSlice/business";
import { feedbackReviewReducer } from "./slices/adminSlice/feedback";
import { GiftCardReducer as adminGiftCardReducer } from "./slices/adminSlice/giftcard";
import { adminNotificationsReducer } from "./slices/adminSlice/notification";
import { orderReducer as adminOrderReducer } from "./slices/adminSlice/orders";
import { storefrontReducer as adminStorefrontReducer } from "./slices/adminSlice/storefront";
import { tagReducer as adminTagReducer } from "./slices/adminSlice/tag";
// import { adminTransactionsReducer } from './slices/adminSlice/transaction';
import { userReducer as adminUsersReducer } from "./slices/adminSlice/users";
import { VatReducer } from "./slices/adminSlice/vat";
import { authReducer } from "./slices/auth";
import { BiddingProductReducer } from "./slices/bidding";
import { businessNotificationsReducer } from "./slices/businessSlice/notification";
import { businessOrderReducer } from "./slices/businessSlice/orders";
import { cartReducer } from "./slices/cart";
import { categoryReducer } from "./slices/categories";
import { customiseStorefrontReducer } from "./slices/customisestore";
import { feedbackReducer } from "./slices/feedback";
import { GiftCardReducer as businessGiftCardReducer } from "./slices/giftcard";
import { notificationsReducer as userNotificationsReducer } from "./slices/notification";
import { orderReducer as userOrderReducer } from "./slices/order";
import { PaymentReducer } from "./slices/payment";
import { ShippingReducer } from "./slices/shipping";
import { storefrontReducer } from "./slices/storefront";
import { userStoreReducer } from "./slices/userstore";
import { TransactionReducer as adminTransactionReducer } from "./slices/adminSlice/transaction";
import { TransactionReducer as businessTransactionReducer } from "./slices/businessSlice/transaction";
import { ProductReducer as adminProductReducer } from "./slices/adminSlice/product";
import { adminOverviewReducer } from "./slices/adminSlice/overview";
import { businessOverviewReducer } from "./slices/businessSlice/overview";
import { ReviewReducer } from "./slices/review";
import { ReturnReducer } from "./slices/businessSlice/returnRefund";

export default combineReducers({
  auth: authReducer,
  storefront: storefrontReducer,
  customiseStore: customiseStorefrontReducer,
  cart: cartReducer,
  category: categoryReducer,
  userShipping: ShippingReducer,
  feedback: feedbackReducer,
  userStore: userStoreReducer,
  userOrder: userOrderReducer,
  userNotification: userNotificationsReducer,

  // Include business reducers below
  giftCard: businessGiftCardReducer,
  bidding: BiddingProductReducer,
  businessOrder: businessOrderReducer,
  businessNotification: businessNotificationsReducer,
  businessOverview: businessOverviewReducer,
  bussinessTransaction: businessTransactionReducer,

  // Include admin reducers below
  adminUsers: adminUsersReducer,
  adminGiftCard: adminGiftCardReducer,
  adminStorefront: adminStorefrontReducer,
  adminBusiness: adminBusinessReducer,
  adminTransactions: adminTransactionReducer,
  adminFeedback_Review: feedbackReviewReducer,
  adminOrder: adminOrderReducer,
  adminTag: adminTagReducer,
  adminNotification: adminNotificationsReducer,
  adminOverview: adminOverviewReducer,
  adminVat: VatReducer,
  adminProducts: adminProductReducer,

  // miscellanous Reducers
  payment: PaymentReducer,

  reviews: ReviewReducer,

  returnRefund: ReturnReducer,
});
