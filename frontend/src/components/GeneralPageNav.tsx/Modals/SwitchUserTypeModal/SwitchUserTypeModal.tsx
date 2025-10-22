import { useState } from "react";
import Modal from "react-modal";
import "./SwitchUserTypeModal.css";
import { useNavigate } from "react-router-dom";
import AsyncButton from "@/components/AsyncButton/AsyncButton";
import { useGetUser, useSwitchUser, useUser } from "@/states/user";

interface SwitchUserTypeModalType {
  isModalOpen: boolean;
  isModalOpenFunc: (param: boolean) => void;
}
function SwitchUserTypeModal({
  isModalOpen,
  isModalOpenFunc,
}: SwitchUserTypeModalType) {
  const { mutate: switchUser, isPending } = useSwitchUser();
  const { data: user } = useGetUser();
  const usertype = useUser((state) => state.type);

  const [notRegisteredBusiness, setNotRegisteredBusiness] = useState(true);

  const navigate = useNavigate();

  const content = {
    maxWidth: usertype === "business" ? "650px" : "600px",
    width: "auto",
    height: "300px",
    maxHeight: "700px",
    margin: "auto",
    padding: "30px",
    border: "none",
    outline: "none",
    fontSize: "17px",
    fontFamily: "Inter",
    overflow: "hidden",
    borderRadius: "0px",
    background: "#fff",
  };

  const overlay = {
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    zIndex: 3,
    backdropFilter: "blur(2px)",
  };
  const ModalStyleOne = {
    overlay,
    content,
  };
  const CloseModal = () => {
    isModalOpenFunc(false);
  };
  const SwitchUsertype = () => {
    if (user?.usertype?.length === 2) {
      switchUser("business", {
        onSuccess: () => {
          isModalOpenFunc(false);
          navigate("/business/dashboard/overview");
        },
      });
    } else {
      setNotRegisteredBusiness(false);
    }
  };
  const RegisterAsBusiness = () => {
    navigate("/auth/perform-kyc?user=new");
  };
  const SwitchToUserType = () => {
    switchUser("user", {
      onSuccess: () => {
        isModalOpenFunc(false);
      },
    });
  };

  if (usertype === "user") {
    return (
      <Modal
        isOpen={isModalOpen}
        onRequestClose={CloseModal}
        contentLabel={"Switch UserType Modal"}
        style={ModalStyleOne}
      >
        <div className="switch-usertype-modal-content">
          <div className="switch-usertype-modal__title">
            {notRegisteredBusiness
              ? "You are now using your User account"
              : "Business Account Not Registered"}
          </div>
          <div className="switch-usertype-modal__description">
            {notRegisteredBusiness
              ? "You're viewing your user account. All user-related features are now active. If you want to switch back to your business account, simply toggle back or cancel."
              : "It looks like you don't have a business account yet. To proceed as a business, please provide the required documents for your business account. Once approved, you can access business-specific features."}
          </div>
          <div className="switch-usertype-modal__btn-section">
            {notRegisteredBusiness ? (
              <>
                <AsyncButton isLoading={isPending} label="Ok, Proceed">
                  <button
                    className="switch-usertype-modal__btn switch-usertype-modal__btn-proceed"
                    onClick={SwitchUsertype}
                  ></button>
                </AsyncButton>
                {!isPending && (
                  <button
                    className="switch-usertype-modal__btn switch-usertype-modal__btn-cancel"
                    onClick={CloseModal}
                  >
                    Cancel
                  </button>
                )}
              </>
            ) : (
              <>
                <button
                  className="switch-usertype-modal__btn switch-usertype-modal__btn-proceed"
                  onClick={RegisterAsBusiness}
                >
                  Ok, Register
                </button>
                <button
                  className="switch-usertype-modal__btn switch-usertype-modal__btn-cancel"
                  onClick={CloseModal}
                >
                  Cancel
                </button>
              </>
            )}
          </div>
        </div>
      </Modal>
    );
  } else if (usertype === "business") {
    return (
      <Modal
        isOpen={isModalOpen}
        onRequestClose={CloseModal}
        contentLabel={"Switch UserType Modal"}
        style={ModalStyleOne}
      >
        <div className="switch-usertype-modal-content">
          <div className="switch-usertype-modal__title">
            You are now using your Business account
          </div>
          <div className="switch-usertype-modal__description">
            You're viewing your business account. All business-related features
            are now active. If you want to switch back to your user account,
            simply toggle back or cancel.
          </div>
          <div className="switch-usertype-modal__btn-section">
            <AsyncButton isLoading={isPending} label="Ok, Proceed">
              <button
                className="switch-usertype-modal__btn switch-usertype-modal__btn-proceed"
                onClick={SwitchToUserType}
              ></button>
            </AsyncButton>
            {!isPending && (
              <button
                className="switch-usertype-modal__btn switch-usertype-modal__btn-cancel"
                onClick={CloseModal}
              >
                Cancel
              </button>
            )}
          </div>
        </div>
      </Modal>
    );
  }
}

export default SwitchUserTypeModal;
