import { useEffect, useState } from "react";
import "./BusinessCardOverview.css";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import cardBg from "@/assets/images/cardbg.png";
import cardBg2 from "@/assets/images/cardbg2.png";
import plusicon from "@/assets/dashboardscreen/storefront/dashboard_storefront_plus_icon.png";

import { getFromLocalStorage } from "@/utils/localStorageHandler";
import { AllBusinessCardDataAction, setActiveModal } from "@/store/slices/customisestore";
import { BusinessCardType } from "@/interfaces/businessCard";
import { BiEdit, BiShare } from "react-icons/bi";
import { GoShareAndroid } from "react-icons/go";
import CustomiseCardModal from "./Modal/CustomiseBusinessCard";

const BusinessCardOverview = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [showEditModal, setShowEditModal] = useState(false);
  const [cardId, setCardId] = useState("");
  const { data, loading } = useAppSelector(
    (state) => state.customiseStore.storefrontWithProductData
  );
  const businessCards = useAppSelector(
    (state) => state.customiseStore.allBusinessCard
  );

  const EditBusinessCard = (id: string) => {
    console.log(id, "id");
    setShowEditModal(true);
    setCardId(id);


  };
  const createNewStoreClick = () => {

    navigate("/business/dashboard/business-card/new-card");
  };

  useEffect(() => {
    dispatch(AllBusinessCardDataAction());
    return () => {
    };
  }, [dispatch]);
  useEffect(() => {
    if (!businessCards.loading) {
      if (businessCards?.data?.length === 0) {
        navigate("/business/dashboard/business-card/new-card");
      }
    }
    return () => { };
  }, [businessCards?.loading]);
  if (loading && data.data.length === 0) return <div> Loading...</div>;
  else
    return (
      <div className="business-card-overview">
        <div className="business-card-overview__banner-image"></div>

        <div className="business-card-overview-container ">
          <div className="business-card-overview-sub-container">
            <div className="business-card-overview-top">
              <div className="business-card-overview-sub-top business-card-overview-sub-top--active">
                Card Overview
              </div>
              <div className="business-card-overview-sub-top">Deleted Card</div>
            </div>
            <div className="business-card-overview-botttom">
              <div className="business-card-overview-sub-bottom">
                <div className="business-card-overview-sub-bottom-header">
                  <div className="business-card-overview-sub-bottom-header-text">
                    All your created business cards are displayed here. Click to
                    customize, view, edit or share business card for each store.
                  </div>
                  <div
                    className="business-card-overview-sub-bottom-header-button"
                    onClick={createNewStoreClick}
                  >
                    <img
                      src={plusicon}
                      alt="plusicon"
                    />
                    New card
                  </div>
                </div>
                <div className="business-card-overview-sub-bottom-content">
                  {(businessCards?.data?.length > 0) ? businessCards.data?.map((value: BusinessCardType, index) => (
                    <div
                      // to={`/business/dashboard/customise-store/${value.id}`}
                      className="business-card-overview-sub-bottom-content-card-container"
                      style={{ backgroundImage: `url(${index % 2 !== 0 ? cardBg : cardBg2})` }}

                      key={index}

                    >
                      <div className="business-card-overview-sub-bottom-content-card-tite">

                        {value.store_name}
                      </div>
                      <div className="business-card-overview-sub-bottom-content-card">
                        <div ><BiEdit color="var(--lighter-green)" size={25} onClick={() => EditBusinessCard(value.id)} /> </div>
                        <div>
                          <GoShareAndroid size={25} color="var(--light--navyblue)" />
                        </div>
                      </div>
                    </div>
                  )) : <div className="not-available">No Business-card found</div>}

                </div>
              </div>
            </div>
          </div>
        </div>
        <CustomiseCardModal id={cardId} setFunc={setShowEditModal} state={showEditModal} />
      </div>
    );
};

export default BusinessCardOverview;
