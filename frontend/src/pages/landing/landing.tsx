import { useEffect } from "react";
import { Outlet } from "react-router-dom";
import ProductSection from "@/components/SectionComponent/SectionComponent";
import GeneralPageNav from "@/components/GeneralPageNav.tsx/GeneralPageNav";
import ProductBoxRow from "@/components/ProductBoxRow/ProductBoxRow";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import { decodedAuthToken } from "@/store/helpers/authToken";
import { LoadUserBrowsingHistory } from "@/store/slices/auth";
import { Bidding_GetProducts } from "@/store/slices/bidding";
import { sendSlackAlert } from "@/n8n-alert"; // 👈 Slack alert function
import "./landing.css";
import { useGetGiftcards } from "@/states/giftcard";

function LandingPage() {
  const { data: giftcards, isLoading: loadingGiftcards } = useGetGiftcards({});
  const dispatch = useAppDispatch();

  const bidStore = useAppSelector((store) => store.bidding.allProducts);
  const { loading: historyLoading } = useAppSelector(
    (store) => store.auth.loadBrowsingHistory
  );
  const browsingData = useAppSelector(
    (store) => store.auth.loadBrowsingHistory.data
  )?.data?.map((v: any) => v.product);

  // 🔁 Fetch user history and bidding products for regular users
  useEffect(() => {
    if (
      decodedAuthToken()?.usertype !== "business" &&
      decodedAuthToken()?.usertype !== "platform"
    ) {
      dispatch(LoadUserBrowsingHistory());
    }
    dispatch(Bidding_GetProducts({}));
  }, [dispatch, decodedAuthToken()?.usertype]);

  useEffect(() => {
    sendSlackAlert();
  }, []);

  return (
    <div className="landing-page">
      <GeneralPageNav />
      <Outlet />
      <div className="landing-page__content">
        {browsingData?.length > 0 &&
          historyLoading !== true &&
          decodedAuthToken()?.usertype === "user" && (
            <ProductSection
              sectionTitle={"Browsing History"}
              products={browsingData}
              loading={historyLoading}
            />
          )}
        {giftcards?.data && giftcards?.data?.length > 0 && (
          <ProductSection
            sectionTitle={"Gift cards"}
            giftcards={giftcards?.data}
            loading={loadingGiftcards}
          />
        )}
        {bidStore?.products?.data?.length > 0 && (
          <ProductSection
            sectionTitle={"Bid for items"}
            bidding={bidStore?.products?.data}
            loading={bidStore.loading}
          />
        )}
        <ProductBoxRow product title="Limited Time Offer" />
      </div>
    </div>
  );
}

export default LandingPage;
