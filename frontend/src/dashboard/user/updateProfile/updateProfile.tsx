import "./updateProfile.css";
import profileImage from "@/assets/images/meto.png";
import { IoCheckmarkCircleOutline } from "react-icons/io5";

import { useAppDispatch } from "../../../store/hook";
import { useEffect, useState } from "react";
import PersonalInformation from "@/dashboard/business/pages/BusinessUpdateProfile/sections/profile-information/personal-information";
import { hasProvidedRequiredInfo } from "@/utils/enquiry";
import { GiCancel } from "react-icons/gi";
import { IoMdLogOut } from "react-icons/io";
import select_img from "@/assets/icons/select-img.png";
import toast from "react-hot-toast";
import { Logout } from "@/utils/logout";
import { UserProfileData } from "@/store/slices/auth";
import AddressBook from "../AddressBook/AddressBook";
import { useGetUser } from "@/states/user";

function UpdateUserProfile() {
  const [tab, setTab] = useState<string | boolean>("personal-info");
  const { data: user } = useGetUser();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const [previewUrl, setPreviewUrl] = useState<string | undefined>(undefined);
  const dispatch = useAppDispatch();
  const ChooseImg = () => {
    document.getElementById("upload_userProfileImg")?.click();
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

    // Generate preview URL
    const reader = new FileReader();
    reader.onload = () => {
      setPreviewUrl(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  useEffect(() => {
    dispatch(UserProfileData());

    return () => {};
  }, [dispatch]);

  return (
    <div className="update-userProfile">
      <div className="update-userProfile__cover-image"></div>
      <div className="update-userProfile__account-information">
        <section className="update-userProfile-profile">
          <div className="update-userProfile__profile-image__container">
            <img
              src={
                previewUrl
                  ? previewUrl
                  : user?.profile_image
                  ? user?.profile_image
                  : profileImage
              }
              alt=""
              className="update-userProfile__profile-image"
            />
            <img
              src={select_img}
              className="update-userProfile__change-img"
              alt=""
              onClick={ChooseImg}
            />
            <input
              className="update-userProfile__img-input"
              id="upload_userProfileImg"
              type="file"
              accept="image/*"
              name=""
              onChange={handleFileChange}
            />
          </div>

          <div className="update-userProfile__profile-name">
            {user?.first_name}
          </div>
          <div className="update-userProfile__account-type">
            {user?.usertype[0]}
          </div>

          <div
            className={`update-userProfile__account-type-btn ${
              hasProvidedRequiredInfo(user)
                ? "update--complete"
                : "update--incomplete"
            }`}
          >
            <span>
              {hasProvidedRequiredInfo(user) ? "Complete" : "Incomplete"}
            </span>
            {hasProvidedRequiredInfo(user) ? (
              <IoCheckmarkCircleOutline />
            ) : (
              <GiCancel />
            )}
          </div>
          <div className="update-userProfile__logout">
            <IoMdLogOut />
            <span onClick={Logout}>Logout</span>
          </div>
        </section>
        <section className="update-userProfile__update-profile">
          <div className="update-userProfile__update-profile--heading">
            {/* <div className="update-userProfile__update-profile--header update-userProfile__update-profile-header--active">
							Account Type
						</div> */}
            <div
              className={`update-userProfile__update-profile--header ${
                tab === "personal-info"
                  ? "update-userProfile__update-profile-header--active"
                  : ""
              } `}
              onClick={() => setTab("personal-info")}
            >
              {" "}
              Personal Information
            </div>
            <div
              onClick={() => setTab("address-book")}
              className={`update-userProfile__update-profile--header ${
                tab === "address-book"
                  ? "update-userProfile__update-profile-header--active"
                  : ""
              } `}
            >
              {" "}
              Address Book
            </div>
          </div>

          {tab === "personal-info" && (
            <PersonalInformation
              profile_img={selectedFile}
              setTabFunc={setTab}
            />
          )}
          {tab === "address-book" && (
            <AddressBook profile_img={selectedFile} setTabFunc={setTab} />
          )}
        </section>
      </div>
    </div>
  );
}

export default UpdateUserProfile;
