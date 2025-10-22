import Modal from "react-modal";
import "./ProductPreviewModal.css";

Modal.setAppElement("#root");

import { personalInfo } from "@/interfaces/user";
import React, { useState } from "react";
import { Icon } from "@iconify/react/dist/iconify.js";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import { RemindKYC } from "@/store/slices/adminSlice/users";

interface ProductPreviewModalProps {
  itemPreviewModalOpen: boolean;
  Item: personalInfo | null;
  verifyFunction: (param: string) => void;
  updateAccountStatus: (param: "inactive" | "suspended" | "active") => void;
  togglePreviewModal: (param: boolean) => void;
  productIndex?: string | number;
}

const ProductPreviewModal: React.FC<ProductPreviewModalProps> = ({
  itemPreviewModalOpen,
  Item,
  togglePreviewModal,
  verifyFunction,
  updateAccountStatus,
}) => {
  const dispatch = useAppDispatch();
  const [showButtons, setShowButtons] = useState(false);
  const [showFlagButtons, setShowFlagButtons] = useState(false);
  const [showImg, setShowImg] = useState("");
  const { verifyKyc } = useAppSelector((store) => store.adminUsers);

  const ApproveKyc = () => {
    dispatch(
      RemindKYC({
        userId: Item?.id || "",
      })
    );
  };

  if (showImg) {
    return (
      <Modal
        isOpen={!!showImg}
        onRequestClose={() => setShowImg("")}
        contentLabel="Preview your first product"
        // className="csvimportmodal"
        style={{
          overlay: { backgroundColor: "rgba(0, 0, 0, 0.5)", zIndex: 6 },
          content: {
            maxWidth: "600px",
            width: "100%",
            maxHeight: "800px",
            height: "90%",
            margin: "auto",
            padding: "20px 30px",
            border: "none",
            outline: "none",
            fontSize: "17px",
            fontFamily: "Inter",
            borderRadius: "8px",
            background: "#fff",
          },
        }}
      >
        <img src={showImg} width={"100%"} alt="" />
      </Modal>
    );
  } else
    return (
      <div>
        <Modal
          isOpen={itemPreviewModalOpen}
          onRequestClose={() => togglePreviewModal(false)}
          contentLabel="Preview your first product"
          // className="csvimportmodal"
          style={{
            overlay: { backgroundColor: "rgba(0, 0, 0, 0.5)", zIndex: 3 },
            content: {
              maxWidth: "600px",
              width: "100%",
              maxHeight: "800px",
              height: "90%",
              margin: "auto",
              padding: "20px 30px",
              border: "none",
              outline: "none",
              fontSize: "17px",
              fontFamily: "Inter",
              borderRadius: "8px",
              background: "#fff",
            },
          }}
        >
          <div className="admin-user__previewmodal__content__container">
            <div className="admin-user__previewmodal__content__subcontainer">
              <div className="admin-user__previewmodal__content__profile">
                <div className="admin-user__previewmodal__content__profile__name">
                  <span>
                    {Item?.first_name && Item.first_name[0].toUpperCase()}

                    {Item?.first_name && Item.first_name?.slice(1)}
                  </span>

                  <span>
                    {Item?.last_name && Item.last_name[0].toUpperCase()}

                    {Item?.last_name && Item.last_name?.slice(1)}
                  </span>
                </div>
                <div className="admin-user__previewmodal__content__profile__img">
                  <img src={Item?.profile_image as string} alt="" />
                </div>
              </div>
              <div className="admin-user__previewmodal__content__inner-header">
                Profile Information
              </div>

              <div className="admin-user__previewmodal__content__middle">
                <div className="admin-user__previewmodal__content__middle-left">
                  <div>Account Status</div>
                  <div>Email</div>
                  <div>BVN</div>
                  <div>Street</div>
                  <div>City</div>
                  <div>Postcode</div>
                  <div>Country</div>
                  <div>Marital Status</div>
                  <div>Nationality</div>
                  <div>ID Card Type</div>
                  <div>ID number</div>
                  <div>Business registration</div>
                </div>
                <div className="admin-user__previewmodal__content__middle-right">
                  <div
                    className={`${
                      Item?.status === "inactive"
                        ? "admin-users__inactive-text"
                        : Item?.status === "suspended"
                        ? "admin-users__suspended-text"
                        : ""
                    }`}
                  >
                    {Item?.status}
                  </div>
                  <div>{Item?.email}</div>
                  <div>{Item?.bvn || "NIL"}</div>
                  <div>{Item?.street || "NIL"}</div>
                  <div>{Item?.city || "NIL"}</div>
                  <div>{Item?.postcode || "NIL"}</div>
                  <div>{Item?.country || "NIL"}</div>
                  <div>{Item?.kyc?.marital_status || "NIL"}</div>
                  <div>{Item?.kyc?.nationality || "NIL"}</div>
                  <div>{Item?.kyc?.identity_type || "NIL"}</div>
                  <div>{Item?.kyc?.identity_card_no || "NIL"}</div>
                  <div>{Item?.kyc?.business_registration_number || "NIL"}</div>
                  {/* <div>{Item?.reserve_price}</div>
								<div className="admin-user__previewmodal__content__middle-right--img">
									{Item?.images?.length !== undefined &&
										Item?.images?.length > 0 &&
										// eslint-disable-next-line @typescript-eslint/no-explicit-any
										Item?.images?.map((value: any) => (
											<img
												src={correctImgPath(value.url)}
												height={100}
												width={100}
												alt=""
											/>
										))}
								</div> */}
                </div>
              </div>
              <div className="admin-user__previewmodal__content__inner-header">
                Kyc Uploads
              </div>
              <div className="admin-user__previewmodal__content__middle">
                <div className="admin-user__previewmodal__content__middle-left">
                  <div>Status</div>
                  <div>Profile Image</div>
                  <div>Business Certificate</div>
                  <div>Proof of address</div>
                  <div>ID card</div>
                </div>
                <div className="admin-user__previewmodal__content__middle-right">
                  <div
                    className={`${
                      Item?.kyc?.status === "active"
                        ? "admin-user__previewmodal__decision-approve-text"
                        : Item?.kyc?.status === "active"
                        ? "admin-user__previewmodal__decision-reject-text"
                        : "admin-user__previewmodal__decision-pending-text"
                    }`}
                  >
                    {Item?.kyc?.status || "Pending"}
                    {Item?.kyc?.status !== "active" && (
                      <button
                        className="admin-user_sene_reminder"
                        onClick={ApproveKyc}
                      >
                        <Icon icon="material-symbols-light:mail-outline-rounded" />
                        Send a Reminder
                      </button>
                    )}
                  </div>

                  <div>
                    {Item?.profile_image &&
                    typeof Item?.profile_image === "string" ? (
                      <Icon
                        icon="fluent:attach-16-filled"
                        className="admin-user__previewmodal__attachment-icon"
                        onClick={() =>
                          setShowImg(Item?.profile_image as string)
                        }
                      />
                    ) : (
                      "NIL"
                    )}
                  </div>
                  <div>
                    {Item?.kyc?.business_registration_certificate &&
                    typeof Item?.kyc?.business_registration_certificate ===
                      "string" ? (
                      <Icon
                        icon="fluent:attach-16-filled"
                        onClick={() =>
                          setShowImg(
                            Item?.kyc
                              ?.business_registration_certificate as string
                          )
                        }
                        className="admin-user__previewmodal__attachment-icon"
                      />
                    ) : (
                      "NIL"
                    )}
                  </div>
                  <div>
                    {Item?.kyc?.proof_of_address &&
                    typeof Item?.kyc?.proof_of_address === "string" ? (
                      <Icon
                        icon="fluent:attach-16-filled"
                        className="admin-user__previewmodal__attachment-icon"
                        onClick={() =>
                          setShowImg(Item?.kyc?.proof_of_address as string)
                        }
                      />
                    ) : (
                      "NIL"
                    )}
                  </div>

                  <div>
                    {Item?.kyc?.ide && typeof Item?.kyc?.ide === "string" ? (
                      <Icon
                        icon="fluent:attach-16-filled"
                        className="admin-user__previewmodal__attachment-icon"
                        onClick={() => setShowImg(Item?.kyc?.ide as string)}
                      />
                    ) : (
                      "NIL"
                    )}
                  </div>
                </div>
              </div>
              {!showButtons ? (
                <div
                  className="admin-user__previewmodal__show-buttons-text"
                  onClick={() => setShowButtons(true)}
                >
                  Click here to update KYC status
                </div>
              ) : (
                <div className="admin-user__previewmodal__decision">
                  <button
                    className="admin-user__previewmodal__decision--approve"
                    onClick={() => verifyFunction("verify")}
                    disabled={verifyKyc.loading}
                  >
                    Approve KYC
                  </button>
                  <button
                    disabled={verifyKyc.loading}
                    className="admin-user__previewmodal__decision--reject"
                    onClick={() => verifyFunction("reject")}
                  >
                    Reject KYC
                  </button>
                </div>
              )}
              {!showFlagButtons ? (
                <div
                  className="admin-user__previewmodal__show-buttons-text"
                  onClick={() => setShowFlagButtons(true)}
                >
                  Click here to flag account status
                </div>
              ) : (
                <div className="admin-user__previewmodal__decision">
                  <button
                    disabled={verifyKyc.loading}
                    className="admin-user__previewmodal__decision--suspend"
                    onClick={() => updateAccountStatus("suspended")}
                  >
                    Suspend Account
                  </button>
                  <button
                    disabled={verifyKyc.loading}
                    className="admin-user__previewmodal__decision--deactivate"
                    onClick={() => updateAccountStatus("inactive")}
                  >
                    Deactivate Account
                  </button>
                  <button
                    disabled={verifyKyc.loading}
                    className="admin-user__previewmodal__decision--approve"
                    onClick={() => updateAccountStatus("active")}
                  >
                    Activate Account
                  </button>
                </div>
              )}
            </div>
          </div>
        </Modal>
      </div>
    );
};

export default ProductPreviewModal;
