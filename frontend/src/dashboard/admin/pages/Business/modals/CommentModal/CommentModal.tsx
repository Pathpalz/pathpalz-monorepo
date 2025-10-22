import "./CommentModal.css"
import Modal from "react-modal";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import { openActiveModal, setActiveModal } from "@/store/slices/adminSlice/business";





Modal.setAppElement("#root");

const CommentModal = () => {

  const dispatch = useAppDispatch();
  

  const { activeModal, isActiveModalOpen } = useAppSelector(
    (state) => state.adminBusiness
  );



  

    


  const closeCommentModal = () => {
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
          isOpen={activeModal === "commentModal" ? isActiveModalOpen : false}
          onRequestClose={closeCommentModal}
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
              onClick={closeCommentModal}
            >
              &times;
            </button>
            <div className="adminbusiness__comment__modal__subcontainer">
              <div className="adminbusiness__comment__modal__header">
                <h3>Comment</h3>
              </div>
              <div className="adminbusiness__comment__modal__textarea__container">
                <textarea name="" id=""></textarea>
              </div>
              <div className="adminbusiness__comment__modal__buttons__container">
                <div className="adminbusiness__comment__modal__sendemail">
                  <button>Yes, Send Email</button>
                </div>
                <div className="adminbusiness__comment__modal__cancel">
                  <button>Cancel</button>
                </div>
              </div>
            </div>
          </div>
        </Modal>
      </div>
    </div>
  );
}

export default CommentModal