import "./CustomiseCardModal.css";
import Modal from "react-modal";
import { useState, useEffect, useRef } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import {
  openActiveModal,
  resetCreateBusinessCardRedirect,
  setActiveModal,
} from "@/store/slices/customisestore";
import { toPng } from "html-to-image";
import { useNavigate, useParams } from "react-router-dom";
import { CreateBusinessCardDataAction } from "@/store/slices/customisestore";
import { storefrontType } from "@/interfaces/storefront";
import { ChromePicker } from "react-color";
import { FiUpload } from "react-icons/fi";
import GenerateColors from "@/components/ChooseColor/ChooseColor";
import toast from "react-hot-toast";

const CustomiseCardModal = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [storeInfo, setStoreInfo] = useState<storefrontType>();
  const [iscustomCustomized, setIsCusomCustomized] = useState<boolean>(false);
  const { generateCardLoading, redirect } = useAppSelector(
    (state) => state.customiseStore.businessCard
  );
  const [loading, setLoading] = useState(generateCardLoading);

  useEffect(() => {
    setLoading(generateCardLoading);
  }, [generateCardLoading]);
  const [logo, setLogo] = useState<string | ArrayBuffer | null>(null);
  const businessCardRef = useRef(null);
  const [imageFile, setImageFile] = useState<File>();

  const { activeModal, isActiveModalOpen, businessCard } = useAppSelector(
    (state) => state.customiseStore
  );

  const getStores = useAppSelector(
    (store) => store.storefront.storeData.availableStores
  );

  const [selectedPart, setSelectedPart] = useState("background");
  const [colors, setColors] = useState({
    background: "#ffffff",
    storeName: "#000000",
    ownerName: "#000000",
    website: "#000000",
    email: "#000000",
    phoneNumber: "#000000",
    address: "#000000",
  });

  const handleColorChange = (color: any) => {
    setColors((prevColors) => ({
      ...prevColors,
      [selectedPart]: color.hex,
    }));
  };
  const textColorPalette = (param: string) => {
    setColors((prev) => {
      return {
        ...prev,
        storeName: param,
        ownerName: param,
        website: "goldenrod",
        email: param,
        phoneNumber: param,
        address: "#000000",
      };
    });
  };
  const backgroundColorPalette = (param: string) => {
    setColors((prev) => {
      return {
        ...prev,
        background: param,
      };
    });
  };

  const proceedBusinessInfoPreview = () => {
    console.log("proceed premium");
    dispatch(setActiveModal("customiseCardModal"));
  };

  const closeBusinessInfoModal = () => {
    dispatch(openActiveModal(false));
  };

  const generateAndSaveImage = async () => {
    setLoading(true);
    if (businessCardRef.current) {
      try {
        const dataUrl = await toPng(businessCardRef.current); // Convert to PNG

        const link = document.createElement("a");
        link.href = dataUrl;
        link.download = "business-card.png";
        link.click();

        let saveData = {
          store_name: storeInfo?.store_name || "No name",
          store_name_color: colors.storeName || "#ffffff",
          store_website: storeInfo?.store_link || "No website",
          store_website_color: colors.website,
          store_address: storeInfo?.store_address || "No address",
          store_address_color: colors.address,
          card_background_color: colors.background,
          //  image: footerDesign.text,
        };

        const formData = new FormData();
        if (!storeInfo) return toast.error("Select a store");
        formData.append("id", storeInfo.id);
        if (imageFile)
          formData.append("business_card_logo", imageFile, "business-card.png");
        formData.append("store_name", saveData.store_name);
        formData.append("store_name_color", saveData.store_name_color);
        formData.append("store_website", saveData.store_website);
        formData.append("store_website_color", saveData.store_website_color);
        formData.append("store_address", saveData.store_address);
        formData.append(
          "card_background_color",
          saveData.card_background_color
        );

        dispatch(
          CreateBusinessCardDataAction({
            form: formData,
            storeId: storeInfo.id,
          })
        );
      } catch (error) {
        console.error("Error generating image:", error);
      }
    }
  };
  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogo(reader.result); // Save the uploaded file data
      };
      reader.readAsDataURL(file);
    }
  };
  useEffect(() => {
    if (!getStores) return;
    const getStore = getStores.find(
      (v: storefrontType) => v.slug === businessCard.store_slug
    );

    if (getStore) setStoreInfo(getStore);
    return () => {};
  }, [dispatch, businessCard.store_slug]);
  useEffect(() => {
    if (redirect) {
      navigate("/business/dashboard/business-card");
      dispatch(resetCreateBusinessCardRedirect());
    }

    return () => {};
  }, [redirect]);

  return (
    <div>
      <div>
        <Modal
          isOpen={
            activeModal === "customiseCardModal" ? isActiveModalOpen : false
          }
          onRequestClose={closeBusinessInfoModal}
          contentLabel="Confirm Delete"
          className="customisestore__customisecard__modal"
          style={{
            overlay: { backgroundColor: "rgba(0, 0, 0, 0.5)", zIndex: 3 },
            content: {
              margin: "auto",
              padding: "20px",
              borderRadius: "8px",
              background: "rgba(217, 217, 217, 1)",
              position: "absolute",
              left: `50%`,
              top: "50%",
              transform: " translate(-50%, -50%)",
              width: "900px",
            },
          }}
        >
          <div className="customisestore__customisecard__modal__subcontainer">
            <div className="customisecard__left">
              {/* <div>CUSTOMISE CARD LEFT</div> */}
              {iscustomCustomized ? (
                <>
                  <div>
                    <span className="customisecard__left-change-text">
                      Change:{" "}
                    </span>
                    <select
                      className="customisecard__left-select-dropdown"
                      value={selectedPart}
                      onChange={(e) => setSelectedPart(e.target.value)}
                      style={{ marginBottom: "20px", padding: "8px" }}
                    >
                      <option value="background">Background</option>
                      <option value="storeName">Store Name</option>
                      <option value="ownerName">Owner Name</option>
                      <option value="website">Website</option>
                      <option value="email">Email</option>
                      <option value="phoneNumber">Phone Number</option>
                      <option value="address">Address</option>
                    </select>
                  </div>

                  <ChromePicker
                    color={colors[selectedPart]}
                    onChange={handleColorChange}
                  />
                  <div
                    className="customisecard__left-change-close-btn"
                    onClick={() => setIsCusomCustomized(false)}
                  >
                    back
                  </div>
                </>
              ) : (
                <>
                  <div className="logo-upload">
                    <label className="logo-upload__label">
                      <FiUpload className="logo-upload__icon" />
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleLogoChange}
                        className="logo-upload__input"
                      />
                      <span className="logo-upload__text">
                        Click to upload logo
                      </span>
                    </label>
                  </div>

                  <GenerateColors
                    heading="Change Colour"
                    setCustomColor={setIsCusomCustomized}
                    textColor={textColorPalette}
                    backgroundColor={backgroundColorPalette}
                  />
                </>
              )}
            </div>
            <div className="customisecard__right">
              <div
                ref={businessCardRef}
                className="customisecard__businesscard"
                style={{
                  backgroundColor: colors.background,
                }}
              >
                <div className="customisecard__businesscard-left-content">
                  <div className="customisecard__businesscard-left-content-top">
                    <p
                      style={{ color: colors.ownerName }}
                      className="customisecard__businesscard-left-ownername"
                    >
                      {storeInfo?.owner_name || "No name"}
                    </p>
                    <span className="customisecard__businesscard-left-owner">
                      Owner
                    </span>
                  </div>
                  <div className="customisecard__businesscard-left-content-middle">
                    <p
                      style={{ color: colors.storeName }}
                      className="customisecard__businesscard-left-storename"
                    >
                      {storeInfo?.store_name || "No name"}
                    </p>
                    <span
                      className="customisecard__businesscard-left-address"
                      style={{ color: colors.address }}
                    >
                      {storeInfo?.store_address || "No address"}
                    </span>
                  </div>
                  <div className="customisecard__businesscard-left-content-bottom">
                    <p className="customisecard__businesscard-left-phonenumber">
                      <span className="customisecard__businesscard-left-singletext">
                        T
                      </span>
                      <span
                        style={{ color: colors.phoneNumber }}
                        className="customisecard__businesscard-left-singletext-innertext"
                      >
                        {storeInfo?.store_phone_number || "No number"}
                      </span>
                    </p>

                    <p className="customisecard__businesscard-left-email">
                      <span className="customisecard__businesscard-left-singletext">
                        E
                      </span>
                      <span
                        style={{ color: colors.email }}
                        className="customisecard__businesscard-left-singletext-innertext"
                      >
                        {storeInfo?.store_email || "No email"}
                      </span>
                    </p>
                    <p className="customisecard__businesscard-left-website">
                      <span className="customisecard__businesscard-left-singletext">
                        W
                      </span>
                      <span
                        style={{ color: colors.website }}
                        className="customisecard__businesscard-left-singletext-innertext"
                      >
                        <a href={storeInfo?.store_link} target="_blank">
                          {storeInfo?.store_link || "No website"}
                        </a>
                      </span>
                    </p>
                  </div>
                </div>
                <div className="customise__businesscard-right-content">
                  {logo ? (
                    <img
                      src={logo as string}
                      alt="Logo Preview"
                      className="logo-upload__image"
                    />
                  ) : (
                    "Logo"
                  )}
                </div>
              </div>

              <div
                onClick={generateAndSaveImage}
                className="customise__businesscard-generate_card"
              >
                <span>{loading ? "loading..." : "Generate"}</span>
              </div>
            </div>
          </div>
        </Modal>
      </div>
    </div>
  );
};

export default CustomiseCardModal;
