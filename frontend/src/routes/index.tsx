import LandingPageProductDisplay from "@/components/LandingPageProductDisplay/LandingPageProductDisplay";
import Loader from "@/components/LazyLoader/LazyLoader";
import SearchResultBidding from "@/components/SectionComponent/SearchResultBidding/SearchResultBidding";
import SuspendedPage from "@/components/SuspendedPage/SuspendedPage";
import AdminNotification from "@/dashboard/admin/pages/Notification/Notification";
import CreateCategory from "@/dashboard/admin/pages/OccasionAndCategory/Components/Category/Components/createGiftCard/CreateNewCategory";
import CreateOccasion from "@/dashboard/admin/pages/OccasionAndCategory/Components/Occasion/Components/createGiftCard/CreateOccasion";
import OccasionAndCategory from "@/dashboard/admin/pages/OccasionAndCategory/OccasionAndCategory";
import DeliveryForm from "@/dashboard/admin/pages/PriceManagement/Components/DeliveryForm/DeliveryForm";
import CreateNewTag from "@/dashboard/admin/pages/Tag/Components/createGiftCard/CreateNewTag";
import Tag from "@/dashboard/admin/pages/Tag/Tag";
import CreateVat from "@/dashboard/admin/pages/Vat/Components/createGiftCard/CreateNewVat";
import Vat from "@/dashboard/admin/pages/Vat/Vat";
import BusinessCardPaySucessful from "@/dashboard/business/pages/BusinessCard/BusinessPayment/BusinessCardPaySucessful/BusinessCardPaySucessful";
import BusinessNotification from "@/dashboard/business/pages/BusinessNotification/BusinessNotification";
import LandingPage from "@/pages/landing/landing";
import UserIndex from "@/pages/productIndex";
import { useFetchIP } from "@/states/location";
import { useSetting } from "@/states/setting";
import { useAppDispatch } from "@/store/hook";
import { GetProductCategories } from "@/store/slices/categories";
import {
  GetCategoryDataAction,
  GetSubCategoryDataAction,
} from "@/store/slices/storefront";
import { lazy, Suspense, useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";

const DashboardLayout = lazy(
  () => import("@/dashboard/business/layout/DashboardLayout")
);
const UpdateBusinessProfile = lazy(
  () => import("@/dashboard/business/pages/BusinessUpdateProfile/updateProfile")
);
const AddProduct = lazy(
  () => import("@/dashboard/components/Storefront/AddProduct/AddProduct")
);
const Storefront = lazy(
  () => import("@/dashboard/components/Storefront/Storefront")
);
const UpdateUserProfile = lazy(
  () => import("@/dashboard/user/updateProfile/updateProfile")
);
const EscrowLogin = lazy(() => import("@/pages/auth/login/EscrowLogin"));
const Login = lazy(() => import("@/pages/auth/login/login"));
const AdminRegister = lazy(() => import("@/pages/auth/register/adminRegister"));
const Register = lazy(() => import("@/pages/auth/register/register"));
const Index = lazy(() => import("@/pages/authIndex"));
const ProtectedRoute = lazy(() => import("./protectedRoute"));
const AdminDashboardLayout = lazy(
  () => import("@/dashboard/admin/layout/DashboardLayout")
);
const AdminOverview = lazy(
  () => import("@/dashboard/admin/pages/Overview/overview")
);
const BusinessBidding = lazy(
  () => import("@/dashboard/business/pages/BusinessBidding/bidding")
);
const BuinessOverview = lazy(
  () => import("@/dashboard/business/pages/BusinessOverview/overview")
);
const CustomiseStorefront = lazy(
  () => import("@/dashboard/components/CustomiseStorefront/CustomiseStorefront")
);

const FormCustomiseStore = lazy(
  () =>
    import(
      "@/dashboard/components/CustomiseStorefront/ContentCustomiseStore/FormCustomiseStore/FormCustomiseStore"
    )
);

const Products = lazy(
  () => import("@/dashboard/components/Storefront/Products/Products")
);
const ShoppingCart = lazy(
  () => import("@/components/ShoppingCart/shoppingCart")
);
const EditCustomiseStore = lazy(
  () =>
    import(
      "@/dashboard/components/CustomiseStorefront/EditCustomiseStore/EditCustomiseStore"
    )
);

const DesignStorefront = lazy(
  () => import("@/dashboard/components/CustomiseStorefront/DesignStorefront")
);
const AdminBusiness = lazy(
  () => import("@/dashboard/admin/pages/Business/AdminBusiness")
);
const AdminGiftCard = lazy(
  () => import("@/dashboard/admin/pages/GiftCard/giftCard")
);
const ProtectAdminRoute = lazy(() => import("./ProtectAdminRoute"));
const ProtectBusinessRoute = lazy(() => import("./protectBusinessRoute"));
const Feedback = lazy(() => import("@/pages/QueryPages/Feedback/Feedback"));
const ReturnListOrders = lazy(
  () => import("@/pages/returnrefund/ReturnListOrders/ReturnListOrders")
);
const CustomerServiceOthers = lazy(
  () => import("@/pages/QueryPages/Others/Others")
);
const BusinessOrders = lazy(
  () => import("@/dashboard/business/pages/BusinessOrders/Orders")
);
const BusinessReturnRefund = lazy(
  () => import("@/dashboard/business/pages/BusinessReturnRefund/ReturnRefund")
);
const BusinessPayments = lazy(
  () => import("@/dashboard/business/pages/BusinessPayments/BusinessPayments")
);
const HelpCenter = lazy(() => import("@/pages/HelpCenter/HelpCenter"));
const Home = lazy(() => import("@/pages/HelpCenter/Home/Home"));
const Faq = lazy(() => import("@/pages/HelpCenter/Faq/Faq"));
const GettingStarted = lazy(
  () => import("@/pages/HelpCenter/GettingStarted/GettingStarted")
);
const Selling = lazy(() => import("@/pages/HelpCenter/Selling/Selling"));
const Buying = lazy(() => import("@/pages/HelpCenter/Buying/Buying"));
const ShippingAndDelivery = lazy(
  () => import("@/pages/HelpCenter/ShippingAndDelivery/ShippingAndDelivery")
);
const PaymentAndWithdrawal = lazy(
  () => import("@/pages/HelpCenter/PaymentAndWithdrawal/PaymentAndWithdrawal")
);
const TrustAndSafety = lazy(
  () => import("@/pages/HelpCenter/TrustAndSafety/TrustAndSafety")
);
const ReturnAndRefund = lazy(
  () => import("@/pages/HelpCenter/ReturnRefund/ReturnAndRefund")
);
const ReturnRefund = lazy(() => import("@/pages/returnrefund/ReturnRefund"));
const Policies = lazy(() => import("@/pages/Policies/Policies"));
const TermsAndConditions = lazy(
  () => import("@/pages/Policies/TermsAndConditions/TermsAndConditions")
);
const Disclaimer = lazy(() => import("@/pages/Policies/Disclaimer/Disclaimer"));
const PrivacyPolicy = lazy(
  () => import("@/pages/Policies/PrivacyPolicy/PrivacyPolicy")
);
const AdminTransaction = lazy(
  () => import("@/dashboard/admin/pages/Transaction/Transaction")
);
const AdminProduct = lazy(() => import("@/dashboard/admin/pages/Products"));
const AdminDeliveries = lazy(
  () => import("@/dashboard/admin/pages/Deliveries")
);
const ContactUs = lazy(() => import("@/pages/HelpCenter/ContactUs/ContactUs"));
const PriceManagement = lazy(
  () => import("@/dashboard/admin/pages/PriceManagement/PriceManagement")
);
const CreateNewPriceControl = lazy(
  () =>
    import(
      "@/dashboard/admin/pages/PriceManagement/Components/createGiftCard/CreateNewPriceControl"
    )
);
const ReturnDelivery = lazy(
  () => import("@/pages/returnrefund/ReturnDelivery/ReturnDelivery")
);
const AdminFeedback = lazy(
  () => import("@/dashboard/admin/pages/Feedback/Feedback")
);
const Orders = lazy(() => import("@/dashboard/admin/pages/Orders/Orders"));
const BusinessCard = lazy(
  () => import("@/dashboard/business/pages/BusinessCard/BusinessCard")
);
const BusinessCardOverview = lazy(
  () =>
    import(
      "@/dashboard/business/pages/BusinessCard/BusinessCardOverview/BusinessCardOverview"
    )
);
const BusinessFeedback = lazy(
  () => import("@/dashboard/business/pages/Feedback/Feedback")
);
const EditProduct = lazy(
  () => import("@/dashboard/components/Storefront/EditProduct/EditProduct")
);
const QueryPages = lazy(() => import("@/pages/QueryPages/QueryPages"));
const Bidding = lazy(() => import("@/pages/bidding/bidding"));

const BiddingPageProductDisplay = lazy(
  () =>
    import("@/components/BiddingPageProductDisplay/BiddingPageProductDisplay")
);
const BiddingProductDetails = lazy(
  () => import("@/components/BiddingProductDetail/biddingProductDetail")
);
const Showbids = lazy(() => import("@/components/ShowBids/showbids"));
const SearchResult = lazy(
  () => import("@/components/SearchResult/searchResult")
);
const Checkout = lazy(() => import("@/pages/checkout/checkout"));
const OrderedProduct = lazy(
  () => import("@/components/OrderedProduct/orderedProduct")
);
const AdminUsers = lazy(() => import("@/dashboard/admin/pages/Users/users"));
const GiftCardLandingPage = lazy(
  () => import("@/pages/LandingGiftCards/GiftCardLandingPage")
);
const GiftCardLandingPageProductDisplay = lazy(
  () =>
    import(
      "@/components/GiftCardLandingPageProductDisplay/GiftCardLandingPageProductDisplay"
    )
);
const GiftCardDetails = lazy(
  () => import("@/components/GiftCardDetails/GiftCardDetails")
);
const ApplyGiftCardByEmail = lazy(
  () =>
    import(
      "@/dashboard/user/GiftCard/ApplyGiftCardByEmail/ApplyGiftCardByEmail"
    )
);
const GiftCardAdded = lazy(
  () => import("@/dashboard/user/GiftCard/GiftCardAdded/GiftCardAdded")
);
const GiftCardBalance = lazy(
  () => import("@/dashboard/user/GiftCard/GiftCardBalance/GiftCardBalance")
);
const RedeemGiftCard = lazy(
  () => import("@/dashboard/user/GiftCard/RedeemGiftCard/RedeemGiftCard")
);
const ProductDetails = lazy(
  () => import("@/components/ProductDetails/ProductDetails")
);
const TransferGiftCard = lazy(
  () => import("@/dashboard/user/GiftCard/TransferGiftCard/TransferGiftCard")
);
const ReviewProduct = lazy(
  () => import("@/dashboard/user/ReviewProduct/ReviewProduct")
);
const MainStore = lazy(
  () => import("@/dashboard/components/UserStore/MainStore")
);
const CustomerService = lazy(
  () => import("@/pages/QueryPages/customerservice/CustomerService")
);
const ReturnSpecific = lazy(
  () => import("@/pages/returnrefund/ReturnSpecific/ReturnSpecific")
);
const PaymentNotification = lazy(
  () => import("@/pages/PaymentNotification/PaymentNotification")
);
const WhySell = lazy(() => import("@/pages/QueryPages/WhySell/WhySell"));

const languages = [
  { code: "GB", country: "United Kingdom", currency: "GBP" },
  { code: "US", country: "United States", currency: "USD" },
  { code: "NG", country: "Nigeria", currency: "NGN" },
  { code: "EU", country: "Eurozone", currency: "EUR" },
];
function AppRoutes() {
  const dispatch = useAppDispatch();
  const location = useLocation();

  const { data: userLocation } = useFetchIP();
  const updateCountry = useSetting((state) => state.updateCountry);
  const updateSelected = useSetting((state) => state.updateSelected);

  async function loadLocation() {
    const countryCode = userLocation?.country?.toUpperCase();
    const matchedLang = languages.find((lang) => lang.code === countryCode);

    if (matchedLang) {
      updateCountry({
        value: matchedLang.country,
        code: matchedLang.code,
        currency: matchedLang.currency,
      });
      updateSelected({
        currency: matchedLang.currency,
        code: matchedLang.code,
      });
    }
  }

  useEffect(() => {
    loadLocation();
    if (location.pathname === "/") {
      dispatch(GetProductCategories());
      dispatch(GetSubCategoryDataAction() as unknown as any);
      dispatch(GetCategoryDataAction() as unknown as any);
    }
  }, [dispatch, location.pathname, userLocation]);

  return (
    <Suspense fallback={<Loader />}>
      <Routes>
        <Route path="/account-suspended" element={<SuspendedPage />} />
        <Route path="/auth" element={<Index />}>
          <Route path="login" element={<Login />} />
          <Route path="perform-kyc" element={<UpdateBusinessProfile />} />
          <Route path="adminlogin" element={<Login />} />
          <Route path="escrow-login" element={<EscrowLogin />} />
          <Route path="signup" element={<Register />} />
          <Route path="admin-signup" element={<AdminRegister />} />
        </Route>
        {/* BELOW CONTAINS THE ADMIN ROUTING SYSTEM */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute>
              <ProtectAdminRoute>
                <AdminDashboardLayout />
              </ProtectAdminRoute>
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminOverview />} />
          <Route path="overview" element={<AdminOverview />} />
          <Route path="transactions" element={<AdminTransaction />} />
          <Route path="products" element={<AdminProduct />} />
          <Route path="deliveries" element={<AdminDeliveries />} />
          <Route path="feedback" element={<AdminFeedback />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="gift-card" element={<AdminGiftCard />} />
          <Route path="business" element={<AdminBusiness />} />
          <Route path="order" element={<Orders />} />
          <Route path="notification" element={<AdminNotification />} />
          <Route path="settings">
            <Route index element={<PriceManagement />} />
            <Route path="New" element={<CreateNewPriceControl />} />
            <Route path="new-delivery" element={<DeliveryForm />} />
          </Route>
          <Route path="tag">
            <Route index element={<Tag />} />
            <Route path="New" element={<CreateNewTag />} />
          </Route>
          <Route path="vat">
            <Route index element={<Vat />} />
            <Route path="New" element={<CreateVat />} />
          </Route>
          <Route path="category-occasion">
            <Route index element={<OccasionAndCategory />} />
            <Route path="new-occasion" element={<CreateOccasion />} />
            <Route path="new-category" element={<CreateCategory />} />
          </Route>

          <Route path="update-profile" element={<UpdateBusinessProfile />} />
        </Route>
        {/* BELOW CONTAINS THE BUSINESS ROUTING SYSTEM */}
        <Route
          path="/business/dashboard"
          element={
            <ProtectedRoute>
              <ProtectBusinessRoute>
                <DashboardLayout />
              </ProtectBusinessRoute>
            </ProtectedRoute>
          }
        >
          <Route index element={<BuinessOverview />} />
          <Route path="overview" element={<BuinessOverview />} />
          <Route path="bidding" element={<BusinessBidding />} />
          <Route path="orders" element={<BusinessOrders />} />
          <Route path="return-refund" element={<BusinessReturnRefund />} />
          <Route path="notification" element={<BusinessNotification />} />
          <Route path="payments" element={<BusinessPayments />} />
          {/* <Route
              path="gift-card"
              element={<BusinessGiftCard />}
            /> */}
          <Route path="customise-store">
            <Route index element={<CustomiseStorefront />} />
            <Route path="new" element={<FormCustomiseStore />} />

            <Route path=":storeId" element={<EditCustomiseStore />} />
            <Route path=":storeId/design" element={<DesignStorefront />} />
          </Route>
          <Route path="storefront">
            {/* Subroute under storefront */}

            <Route index element={<Storefront />} />

            <Route path="addproduct" element={<AddProduct />} />
            <Route path="edit-product/:slug" element={<EditProduct />} />
            <Route path="products" element={<Products />} />
          </Route>
          <Route path="business-card">
            <Route index element={<BusinessCardOverview />} />
            <Route path="new-card" element={<BusinessCard />} />
            <Route path="overview" element={<BusinessCardOverview />} />
          </Route>
          <Route path="feedback" element={<BusinessFeedback />} />
          <Route path="update-profile" element={<UpdateBusinessProfile />} />
        </Route>
        {/* BELOW CONTAINS THE USER ROUTING SYSTEM */}
        <Route path="/user" element={<UserIndex />}>
          <Route
            path="update-profile"
            element={
              <ProtectedRoute>
                <UpdateUserProfile />
              </ProtectedRoute>
            }
          />
        </Route>
        {/* BELOW CONTAINS THE LANDING PAGE */}

        <Route path="/" element={<UserIndex />}>
          <Route path="bids" element={<Showbids />} />

          <Route path="bids" element={<Showbids />} />
          <Route path="/" element={<LandingPage />}>
            <Route index element={<LandingPageProductDisplay />} />
            <Route path="checkout" element={<Checkout />} />

            {/* I changed the route below from .../:slug to .../product/:slug the ".../:slug" is reserved for the user storefront. the one customers buy from */}
            <Route path="product/:slug" element={<ProductDetails />} />
            <Route path="orders" element={<OrderedProduct />} />

            <Route path="product-review" element={<ReviewProduct />} />
            <Route path="search" element={<SearchResult />} />
            <Route path="cart" element={<ShoppingCart />} />
          </Route>

          <Route path="/bidding" element={<Bidding />}>
            <Route index element={<BiddingPageProductDisplay />} />
            <Route path=":slug" element={<BiddingProductDetails />} />
            <Route path="search" element={<SearchResultBidding />} />
          </Route>
          <Route path="/gift-cards" element={<GiftCardLandingPage />}>
            <Route index element={<GiftCardLandingPageProductDisplay />} />
            <Route path="claim/:id" element={<ApplyGiftCardByEmail />} />
            <Route path="added-successfully/:id" element={<GiftCardAdded />} />
            <Route path="redeem" element={<RedeemGiftCard />} />
            <Route path="balance" element={<GiftCardBalance />} />
            <Route path="transfer" element={<TransferGiftCard />} />
            <Route path=":id" element={<GiftCardDetails />} />
          </Route>
          {/* User information pages */}
          <Route path="enquiry" element={<QueryPages />}>
            <Route path="help-center" element={<HelpCenter />}>
              <Route index element={<Home />} />

              <Route path="faq" element={<Faq />} />
              <Route path="getting-started" element={<GettingStarted />} />
              <Route path="selling" element={<Selling />} />
              <Route path="buying" element={<Buying />} />
              <Route
                path="shipping-delivery"
                element={<ShippingAndDelivery />}
              />
              <Route
                path="payments-withdrawals"
                element={<PaymentAndWithdrawal />}
              />
              <Route path="trust-safety" element={<TrustAndSafety />} />
              <Route path="return-refund" element={<ReturnAndRefund />} />
              <Route path="contact" element={<ContactUs />} />
            </Route>
            <Route path="why-choose-us" element={<WhySell />} />
            <Route index element={<CustomerService />} />
            <Route path="feedback" element={<Feedback />} />
            <Route path="others" element={<CustomerServiceOthers />} />
            <Route path="return-refund" element={<ReturnRefund />}>
              <Route index element={<ReturnListOrders />} />
              <Route path="delivery" element={<ReturnDelivery />} />
              <Route path=":id" element={<ReturnSpecific />} />
            </Route>
          </Route>
          <Route path="policies" element={<Policies />}>
            <Route path="terms-conditions" element={<TermsAndConditions />} />
            <Route path="disclaimer" element={<Disclaimer />} />
            <Route path="privacy-policy" element={<PrivacyPolicy />} />
          </Route>
        </Route>
        <Route
          path="payment/business-card/success"
          element={<BusinessCardPaySucessful />}
        />
        <Route path="payment" element={<PaymentNotification />} />

        <Route path="/:storefrontId/:storefrontText" element={<MainStore />} />
        <Route path="/:storefrontId/*" element={<MainStore />} />
      </Routes>
    </Suspense>
  );
}

export default AppRoutes;
