import "./CustomiseBusinessCard.css";
import Modal from "react-modal";
import { useState, useEffect, useRef } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import { openActiveModal, setActiveModal } from "@/store/slices/customisestore";
import { UpdateBusinessCardDataAction } from "@/store/slices/customisestore";
import { ChromePicker } from "react-color";
import { FiUpload } from "react-icons/fi";
import GenerateColors from "@/components/ChooseColor/ChooseColor";
import toast from "react-hot-toast";
import { BusinessCardType } from "@/interfaces/businessCard";
import QRCode from "react-qr-code";

const CustomiseCardModal = ({
  id,
  state,
  setFunc,
}: {
  id: string;
  setFunc: (param: boolean) => void;
  state: boolean;
}) => {
  const dispatch = useAppDispatch();
  const [storeInfo, setStoreInfo] = useState<BusinessCardType>();
  const [iscustomCustomized, setIsCusomCustomized] = useState<boolean>(false);
  const { generateCardLoading } = useAppSelector(
    (state) => state.customiseStore.businessCard
  );
  const [loading, setLoading] = useState(generateCardLoading);
  const businessCards = useAppSelector(
    (state) => state.customiseStore.allBusinessCard
  );
  useEffect(() => {
    setLoading(generateCardLoading);
  }, [generateCardLoading]);
  const [logo, setLogo] = useState<string | ArrayBuffer | null>(null);
  const businessCardRef = useRef(null);
  const [imageFile, setImageFile] = useState<File>();
  const updateCardStore = useAppSelector(
    (state) => state.customiseStore.updateBusinessCard
  );

  const [selectedPart, setSelectedPart] = useState("card_background_color");
  const [colors, setColors] = useState({
    card_background_color: "#ffffff",
    store_name_color: "#000000",
    ownerName: "#000000",
    store_website_color: "#000000",
    store_email_color: "#000000",
    store_phone_number_color: "#000000",
    store_address_color: "#000000",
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

        store_name_color: param,
        ownerName: param,
        // website: param,
        store_email: param,
        store_phone_number: param,
        // store_address_color: param,
        // store_website_color: param,
      };
    });
  };
  const backgroundColorPalette = (param: string) => {
    setColors((prev) => {
      return {
        ...prev,
        card_background_color: param,
      };
    });
  };

  const closeBusinessInfoModal = () => {
    setLogo(null);
    setFunc(false);
  };

  const generateAndSaveImage = async () => {
    setLoading(true);
    if (businessCardRef.current) {
      try {
        // const dataUrl = await toPng(businessCardRef.current); // Convert to PNG

        // const link = document.createElement("a");
        // link.href = dataUrl;
        // link.download = "business-card.png";
        // link.click();

        let saveData = {
          store_name: storeInfo?.store_name || "No name",
          store_name_color: colors.store_name_color || "#ffffff",
          store_website: storeInfo?.store_link || "No website",
          store_website_color: colors.store_website_color,
          store_address: storeInfo?.store_address || "No address",
          store_address_color: colors.store_address_color,
          card_background_color: colors.card_background_color,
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
        formData.append("store_address_color", saveData.store_address_color);
        formData.append(
          "card_background_color",
          saveData.card_background_color
        );
        if (storeInfo.store_id_id)
          dispatch(
            UpdateBusinessCardDataAction({
              form: formData,
              storeId: storeInfo.store_id_id,
              cardSlug: storeInfo.slug,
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

  console.log("storeInfo", storeInfo);
  useEffect(() => {
    if (id) {
      const getStore = businessCards.data.find(
        (v: BusinessCardType) => v.id === id
      );
      if (getStore) setStoreInfo(getStore);
      if (getStore) setColors(getStore);
    }
    return () => {};
  }, [dispatch, id]);

  useEffect(() => {
    if (updateCardStore.redirect) {
      const getStore = businessCards.data.find(
        (v: BusinessCardType) => v.id.toString() == id
      );
      if (getStore) setStoreInfo(getStore);
      if (getStore) setColors(getStore);
      setLoading(false);
    }
    return () => {};
  }, [updateCardStore.redirect]);

  return (
    <div>
      <div>
        <Modal
          isOpen={state}
          onRequestClose={closeBusinessInfoModal}
          contentLabel="Customise business card"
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
              // width: "900px",
              overflow: "auto",
              height: "80%",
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
                      <option value="card_background_color">Background</option>
                      <option value="storeName">Store Name</option>
                      <option value="ownerName">Owner Name</option>
                      <option value="store_website_color">Website</option>
                      <option value="store_email_color">Email</option>
                      <option value="store_phone_number_color">
                        Phone Number
                      </option>
                      <option value="store_address_color">Address</option>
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
                    cardID={id}
                    heading="Select Color"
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
                style={{
                  backgroundColor: colors.card_background_color,
                }}
                className="customisecard__businesscard1"
              >
                <div className="customisecard__businesscard-wrap">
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
                        style={{ color: colors.store_name_color }}
                        className="customisecard__businesscard-left-storename"
                      >
                        {storeInfo?.store_name || "No name"}
                      </p>
                      <span
                        className="customisecard__businesscard-left-address"
                        style={{ color: colors.store_address_color }}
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
                          style={{ color: colors.store_phone_number_color }}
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
                          style={{ color: colors.store_email_color }}
                          className="customisecard__businesscard-left-singletext-innertext"
                        >
                          {storeInfo?.store_email || "No email"}
                        </span>
                      </p>
                    </div>
                  </div>
                  <div className="customise__businesscard-right-content">
                    {logo || storeInfo?.business_card_logo ? (
                      <img
                        src={logo ?? storeInfo?.business_card_logo ?? ""}
                        alt="Logo Preview"
                        className="logo-upload__image"
                      />
                    ) : (
                      "Logo"
                    )}
                  </div>
                </div>

                <div className="customisecard__businesscard-left-url">
                  <p className="customisecard__businesscard-left-website">
                    <span className="customisecard__businesscard-left-singletext">
                      W
                    </span>
                    <span
                      style={{ color: colors.store_website_color }}
                      className="customisecard__businesscard-left-singletext-innertext"
                    >
                      <a href={storeInfo?.store_website} target="_blank">
                        {storeInfo?.store_website || "No website"}
                      </a>
                    </span>
                  </p>

                  <div className="customisecard__businesscard-qrc">
                    <QRCode value={storeInfo?.store_website || ""} size={50} />
                  </div>
                </div>
              </div>

              <div
                onClick={generateAndSaveImage}
                className="customise__businesscard-generate_card"
              >
                <span>{loading ? "loading..." : "Save"}</span>
              </div>
            </div>
          </div>
        </Modal>
      </div>
    </div>
  );
};

export default CustomiseCardModal;
