import "./OrderedItemsModal.css"
import Modal from "react-modal";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import { openActiveModal, setActiveModal } from "@/store/slices/adminSlice/business";





Modal.setAppElement("#root");

const OrderedItemsModal = () => {

  const dispatch = useAppDispatch();
  

  const { activeModal, isActiveModalOpen, specificOrderData } = useAppSelector(
    (state) => state.adminBusiness
  );



  console.log("specific order data", specificOrderData)



  

    


  const closeOrderedItemsModal = () => {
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
            activeModal === "orderedItemsModal" ? isActiveModalOpen : false
          }
          onRequestClose={closeOrderedItemsModal}
          contentLabel="Confirm Delete"
          className="adminbusiness__allmodal__main"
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
              width: "1000px",
            },
          }}
        >
          {/* {deleteLoading ? <div>Deleting...</div> : <div>yes or no</div>} */}
          <div className="adminbusiness__allmodal__container">
            <button
              className="adminbusiness__allmodal__close__button"
              onClick={closeOrderedItemsModal}
            >
              &times;
            </button>
            <div className="adminbusiness__ordereditems__modal__subcontainer">
              <div className="adminbusiness__ordereditems__modal__top">
                <div className="adminbusiness__ordereditems__modal__top__left">
                  <div className="adminbusiness__ordereditems__modal__top__left__ordered__items">
                    <div>Ordered Items</div>
                    {/* <div>8 November 2024</div> */}
                    <div>{specificOrderData.createdAt}</div>
                  </div>
                  <div className="adminbusiness__ordereditems__modal__top__left__ordered__total">
                    <div>Total</div>
                    {/* <div>85</div> */}
                    <div>{specificOrderData.totalPrice}</div>
                  </div>
                </div>
                <div className="adminbusiness__ordereditems__modal__top__right">
                  <div>Delivery and tracking</div>
                </div>
              </div>
              <div className="adminbusiness__ordereditems__modal__bottom">
                <div className="adminbusiness__ordereditems__modal__bottom__header">
                  <h3>Ordered</h3>
                </div>
                <div className="adminbusiness__ordereditems__modal__bottom__content">
                  <div className="adminbusiness__ordereditems__modal__bottom__leftcontent__container">
                    <div className="adminbusiness__ordereditems__modal__bottom__leftcontent__subcontainer">
                      <div className="adminbusiness__ordereditems__modal__bottom__leftcontent__item">
                        <div className="adminbusiness__ordereditems__modal__bottom__leftcontent__item__image">
                          <img
                            src="https://placehold.co/70"
                            alt="Ordered Item"
                          />
                        </div>
                        <div>
                          <p>Shein 2 pack shirts for women</p>
                          <p>45</p>
                          <p>Order number: 001274</p>
                          <p>Status processing</p>
                        </div>
                      </div>
                      <div className="adminbusiness__ordereditems__modal__bottom__leftcontent__item">
                        <div className="adminbusiness__ordereditems__modal__bottom__leftcontent__item__image">
                          <img
                            src="https://placehold.co/70"
                            alt="Ordered Item"
                          />
                        </div>
                        <div>
                          <p>Shein 2 pack shirts for women</p>
                          <p>45</p>
                          <p>Order number: 001274</p>
                          <p>Status processing</p>
                        </div>
                      </div>
                      {!!Object.keys(specificOrderData).length &&
                        specificOrderData?.orderItems.map((product, index) => (
                          <div
                            className="adminbusiness__ordereditems__modal__bottom__leftcontent__item"
                            key={index}
                          >
                            <div className="adminbusiness__ordereditems__modal__bottom__leftcontent__item__image">
                              <img
                                src="https://placehold.co/70"
                                alt="Ordered Item"
                              />
                            </div>
                            <div>
                              <p>{product.product.name}</p>
                              <p> pounds {product.item_price}</p>
                              <p>{specificOrderData.orderNumber}</p>
                              <p>{specificOrderData.orderStatus} empty</p>
                            </div>
                          </div>
                        ))}
                    </div>
                  </div>
                  <div className="adminbusiness__ordereditems__modal__bottom__rightcontent__container">
                    <div className="adminbusiness__ordereditems__modal__bottom__rightcontent__subcontainer">
                      <div className="adminbusiness__ordereditems__modal__bottom__rightcontent__top">
                        <div>
                          <h3>Buyer's name</h3>
                          <h3>{specificOrderData.buyer}</h3>
                          <h3>Delivery details</h3>
                          <h3>{specificOrderData.deliveryAddress}</h3>
                          <h3>Flat 6, 4 Yardley Sevenage, hertfordshire</h3>
                          <h3>SG6 2SR, United Kingdom</h3>
                        </div>
                      </div>
                      <div className="adminbusiness__ordereditems__modal__bottom__rightcontent__bottom">
                        <div>
                          <h3>Tracking Id</h3>
                          <h3>{specificOrderData.trackingId}</h3>
                          <h3>1323242323232323232323</h3>
                          <h3>Shipping company</h3>
                          <h3>EVRI</h3>
                          <h3>{specificOrderData.shippingCompany}</h3>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Modal>
      </div>
    </div>
  );
}

export default OrderedItemsModal