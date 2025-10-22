import "./updateProfile.css";
import profileImage from "@/assets/images/meto.png";
import { IoCheckmarkCircleOutline } from "react-icons/io5";
import UploadDocuments from "./sections/documents/UploadDocuments";
import PersonalInformation from "./sections/profile-information/personal-information";
import BankDetails from "./sections/bank-details/BankDetails";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import select_img from "@/assets/icons/select-img.png";
import { Icon } from "@iconify/react/dist/iconify.js";
import { PreviewImage } from "@/utils/previewImg";
import { useLocation } from "react-router-dom";
import { useGetUser, useUser } from "@/states/user";

function UpdateBusinessProfile() {
  const [tab, setTab] = useState<boolean | string>("personal-info");
  const { data: user } = useGetUser();
  const usertype = useUser((state) => state.type);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | undefined>(undefined);
  const [newUser, setnewUser] = useState(false);
  const location = useLocation();
  // const state =

  const ChooseImg = () => {
    document.getElementById("upload_businessProfileImg")?.click();
  };
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      toast.error("No file selected");
      return;
    }

    // Validate file type (image only)
    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image file");
      return;
    }

    setSelectedFile(file);
    PreviewImage(file, setPreviewUrl);
  };
  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const query = queryParams.get("user") || "";

    if (query && query === "new" && usertype !== "business") {
      setnewUser(true);
      setTab("business-info");
    }

    return () => {};
  }, [location.search]);

  return (
    <div className="update-businessUserProfile">
      <div className="update-businessUserProfile__cover-image"></div>
      <div className="update-businessUserProfile__account-information">
        <section className="update-businessUserProfile-profile">
          <div className="update-businessUserProfile__profile-image__container">
            <img
              src={previewUrl ?? user?.profile_image ?? profileImage ?? ""}
              alt=""
              className="update-businessUserProfile__profile-image"
            />

            <img
              src={select_img}
              className="update-businessProfile__change-img"
              alt=""
              onClick={ChooseImg}
            />
            <input
              className="update-businessProfile__img-input"
              id="upload_businessProfileImg"
              type="file"
              accept="image/*"
              name=""
              onChange={handleFileChange}
            />
          </div>
          <div className="update-business-detail-container">
            <div className="update-businessUserProfile__profile-name">
              {user?.first_name}
            </div>
            <div className="update-businessUserProfile__account-type">
              {user?.usertype[0]}
            </div>
            <div
              className={`update-businessUserProfile__account-type-btn ${
                user?.kyc?.status === "active" && !newUser
                  ? "verification-successful--business-type"
                  : "verification-failed--business-type"
              }`}
            >
              <span>
                {user?.kyc?.status === "active" && !newUser
                  ? "verified"
                  : "unverified"}
              </span>
              {user?.kyc?.status === "active" && !newUser ? (
                <IoCheckmarkCircleOutline />
              ) : (
                <Icon icon="material-symbols:cancel-outline" />
              )}
            </div>
            {user?.kyc?.status_description && (
              <div className="update-businessUserProfile__status-description">
                {user?.kyc.status_description}
              </div>
            )}
          </div>
        </section>
        <section className="update-businessUserProfile__update-profile">
          <div className="update-businessUserProfile__update-profile--heading">
            {/* <div className="update-businessUserProfile__update-profile--header update-businessUserProfile__update-profile-header--active">
							Account Type
						</div> */}
            <div
              onClick={() => setTab("personal-info")}
              className={`update-businessUserProfile__update-profile--header ${
                tab === "personal-info"
                  ? "update-businessUserProfile__update-profile-header--active"
                  : ""
              } `}
            >
              {" "}
              Personal Information
            </div>
            <div
              onClick={() => setTab("business-info")}
              className={`update-businessUserProfile__update-profile--header ${
                tab === "business-info"
                  ? "update-businessUserProfile__update-profile-header--active"
                  : ""
              }`}
            >
              Documents
            </div>
            {!newUser && (
              <div
                onClick={() => setTab("bank-details")}
                className={`update-businessUserProfile__update-profile--header ${
                  tab === "bank-details"
                    ? "update-businessUserProfile__update-profile-header--active"
                    : ""
                }`}
              >
                Bank Details
              </div>
            )}
          </div>

          {tab === "personal-info" && (
            <PersonalInformation
              profile_img={selectedFile}
              setTabFunc={setTab}
              trackTab={tab}
            />
          )}
          {/* {tab === "settings" && <UpdateContactInfo />} */}
          {tab === "business-info" && <UploadDocuments setTabFunc={setTab} />}
          {!newUser && tab === "bank-details" && <BankDetails />}
        </section>
      </div>
    </div>
  );
}

export default UpdateBusinessProfile;
