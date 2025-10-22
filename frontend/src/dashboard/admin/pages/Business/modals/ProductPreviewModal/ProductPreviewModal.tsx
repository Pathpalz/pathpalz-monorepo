// Exact copy and classname of StorePreviewModal.tsx


import Modal from "react-modal";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import { openActiveModal, setActiveModal } from "@/store/slices/adminSlice/business";





Modal.setAppElement("#root");

const ProductPreviewModal = () => {

  const dispatch = useAppDispatch();
  

  const { activeModal, isActiveModalOpen, productPreviewData } = useAppSelector(
    (state) => state.adminBusiness
  );



  

    


  const closeBusinessInfoModal = () => {
    dispatch(openActiveModal(false));
  };


  const proceedBusinessInfoPreview = () => {
    console.log("proceed premium");
    dispatch(setActiveModal("customiseCardModal"));
  };


  
  const calculateModalLeft = () => {
    const totalWidth = window.innerWidth;
    const sideNavWidth = 250;
    const modalLeftValue = sideNavWidth + 0.5 * (totalWidth - sideNavWidth);
    return modalLeftValue;
  };


  


   


  return (
    <div>
      <div>
        <Modal
          isOpen={
            activeModal === "productPreviewModal" ? isActiveModalOpen : false
          }
          onRequestClose={closeBusinessInfoModal}
          contentLabel="Confirm Delete"
          className="adminbusiness__storepreview__modal"
          style={{
            overlay: { backgroundColor: "rgba(0, 0, 0, 0.5)" },
            content: {
              // maxWidth: "200px",
              // maxHeight: "900px",
              margin: "auto",
              padding: "20px",
              borderRadius: "8px",
              background: "#fff",
              position: "absolute",
              left: `${calculateModalLeft()}px`,
              top: "50%",
              zIndex: "50",
              transform: " translate(-50%, -50%)",

              // width: `${calculateModalWidth()}px`,
              width: "450px",
            },
          }}
        >
          {/* {deleteLoading ? <div>Deleting...</div> : <div>yes or no</div>} */}
          <div className="adminbusiness__storepreview__modal__container">
            <button
              className="adminbusiness__storepreview__modal__close__button"
              onClick={closeBusinessInfoModal}
            >
              &times;
            </button>
            <div className="adminbusiness__storepreview__modal__subcontainer">
              <div className="adminbusiness__storepreview__modal__subcontainer__content">
                <div className="adminbusiness__storepreview__modal_left">
                  Product name
                </div>
                <div className="adminbusiness__storepreview__modal_right">
                  {productPreviewData?.productName}
                </div>
                <div className="adminbusiness__storepreview__modal_left">
                  Product description
                </div>
                <div className="adminbusiness__storepreview__modal_right">
                  {/* Its plenty in the atmospher, it is actually a lot here, you have no idea */}

                  {productPreviewData?.product_description ?? "No description"}
                </div>
                <div className="adminbusiness__storepreview__modal_left">
                  Product price
                </div>
                <div className="adminbusiness__storepreview__modal_right">
                  {productPreviewData?.price }
                </div>
                <div className="adminbusiness__storepreview__modal_left">
                  Product Category
                </div>
                <div className="adminbusiness__storepreview__modal_right">
                  {productPreviewData?.category}
                </div>
                <div className="adminbusiness__storepreview__modal_left">
                  Product Image
                </div>
                <div className="adminbusiness__storepreview__modal_right">
                  {productPreviewData?.image}
                </div>
              </div>
            </div>
          </div>
        </Modal>
      </div>
    </div>
  );
}

export default ProductPreviewModal;
