import "./CardViewerModal.css";
import Modal from "react-modal";
import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import { openActiveModal } from "@/store/slices/customisestore";
import businesscard from "@/assets/dashboardscreen/storefront/business-card.png";
import { useParams } from "react-router-dom";
import { GetBusinessCardDataAction } from "@/store/slices/customisestore";
import { storefrontType } from "@/interfaces/storefront";

const CardViewerModal = () => {
  const dispatch = useAppDispatch();
  const { storeId } = useParams();

  useEffect(() => {
    // dispatch(GetBusinessCardDataAction({ storeId }));

    console.log("card viewer");
    console.log("card viewer store id", storeId);
  }, [dispatch, storeId]);

  const { activeModal, isActiveModalOpen } = useAppSelector(
    (state) => state.customiseStore
  );

  const { data } = useAppSelector(
    (state) => state.customiseStore.storefrontWithProductData
  );

  const www = data.data.find((data:storefrontType) => data.id == storeId);
  console.log(www);

  const { business_card_image } = useAppSelector(
    (state) => state.customiseStore.businessCard.businessCardInfo
  );

  const { getBusinessCardSuccess, getBusinessCardLoading , getBusinessCardErrors} = useAppSelector(
    (state) => state.customiseStore.businessCard
  );

  console.log("card loading", getBusinessCardLoading);
  console.log("card success", getBusinessCardSuccess);

  console.log("business card image ", business_card_image);

  const closeCardPreviewModal = () => {
    dispatch(openActiveModal(false));
  };

  const calculateModalLeft = () => {
    const totalWidth = window.innerWidth;
    const sideNavWidth = 250;
    const modalLeftValue = sideNavWidth + 0.5 * (totalWidth - sideNavWidth);
    return modalLeftValue;
  };

  const generateAndSaveImage = () => {};

  return (
    <div>
      <div>
        <Modal
          isOpen={activeModal === "cardViewModal" ? isActiveModalOpen : false}
          onRequestClose={closeCardPreviewModal}
          contentLabel="Confirm Delete"
          className="customisestore__cardviewer__modal"
          style={{
            overlay: { backgroundColor: "rgba(0, 0, 0, 0.5)" },
            content: {
              // maxWidth: "200px",
              // maxHeight: "900px",

              margin: "auto",
              padding: "20px",
              borderRadius: "8px",
              background: "rgba(217, 217, 217, 1)",
              position: "absolute",
              left: `${calculateModalLeft()}px`,
              top: "50%",
              transform: " translate(-50%, -50%)",

              // width: `${calculateModalWidth()}px`,
              width: "600px",
            },
          }}
        >
          {/* {deleteLoading ? <div>Deleting...</div> : <div>yes or no</div>} */}
          <div className="customisestore__cardviewer__modal__subcontainer">
            {/* {getBusinessCardLoading || business_card_image === "" ? (
              <div>Loading...</div>
            ) : getBusinessCardSuccess  ? (
              <div className="customisestore__cardviewer__modal__wrapper">
                <div>
                  <img
                    src={business_card_image || businesscard}
                    alt="businesscard_image"
                  />
                </div>
                <div className="customisestore__cardviewer__buttons">
                  <div
                    onClick={generateAndSaveImage}
                    className="customise__cardviewer__businesscard-download"
                  >
                    <span>{"Download"}</span>
                  </div>
                  <div
                    onClick={generateAndSaveImage}
                    className="customise__businesscard-share"
                  >
                    <span>{ "Share"}</span>
                  </div>
                </div>
              </div>
            ) : (
              <div>Failed to load business card data.</div>
            )} */}

            {/* {getBusinessCardLoading ? (
              <div>Loading...</div>
            ) : business_card_image === "" ? (
              <div>No business card available</div>
            ) : getBusinessCardSuccess ? (
              <div className="customisestore__cardviewer__modal__wrapper">
                <div>
                  <img
                    src={business_card_image || businesscard}
                    alt="businesscard_image"
                  />
                </div>
                <div className="customisestore__cardviewer__buttons">
                  <div
                    onClick={generateAndSaveImage}
                    className="customise__cardviewer__businesscard-download"
                  >
                    <span>Download</span>
                  </div>
                  <div
                    onClick={generateAndSaveImage}
                    className="customise__businesscard-share"
                  >
                    <span>Share</span>
                  </div>
                </div>
              </div>
            ) : (
              <div>Failed to load business card data.</div>
            )} */}

            {getBusinessCardLoading ? (
              <div>Loading...</div>
            ) : getBusinessCardErrors?.message ===
              "No business card data available" ? (
              <div>No business card available</div>
            ) : business_card_image === "" ? (
              <div>No business card available</div>
            ) : getBusinessCardSuccess ? (
              <div className="customisestore__cardviewer__modal__wrapper">
                <div className="customisestore__cardviewer__modal__image__container">
                  <img
                    src={business_card_image || businesscard}
                    alt="businesscard_image"
                  />
                </div>
                <div className="customisestore__cardviewer__buttons">
                  <div
                    onClick={generateAndSaveImage}
                    className="customise__cardviewer__businesscard-download"
                  >
                    <span>Download</span>
                  </div>
                  <div
                    onClick={generateAndSaveImage}
                    className="customise__businesscard-share"
                  >
                    <span>Share</span>
                  </div>
                </div>
              </div>
            ) : (
              <div>Failed to load business card data.</div>
            )}

            {/* <div className="customisestore__cardviewer__modal__wrapper">
              <div>
                <img
                  src={business_card_image || businesscard}
                  alt="businesscard_image"
                />
              </div>
              <div className="customisestore__cardviewer__buttons">
                <div
                  onClick={generateAndSaveImage}
                  className="customise__cardviewer__businesscard-download"
                >
                  <span>{loading ? "loading..." : "Download"}</span>
                </div>
                <div
                  onClick={generateAndSaveImage}
                  className="customise__businesscard-share"
                >
                  <span>{loading ? "loading..." : "Share"}</span>
                </div>
              </div>
            </div> */}
          </div>
        </Modal>
      </div>
    </div>
  );
};

export default CardViewerModal;
