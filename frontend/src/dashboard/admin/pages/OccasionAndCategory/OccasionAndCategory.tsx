import "./OccasionAndCategory.css";
import { useAppDispatch } from "@/store/hook";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Occasion from "./Components/Occasion/Occasion";
import Category from "./Components/Category/Category";

function OccasionAndCategory() {
  const availableTabs = ["occasion", "categories"];
  const [tab, setTab] = useState<boolean | string>("occasion");

  const dispatch = useAppDispatch();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const queryType = queryParams.get("type") || "";

    if (queryType && availableTabs.includes(queryType)) {
      setTab(queryType);
    }

    return () => {};
  }, [dispatch, location.search]);

  const ChangeTab = (param: string) => {
    navigate(`/admin/dashboard/category-occasion?type=${param}`);
  };

  return (
    <div className="update-businessUserProfile">
      <div className="update-businessUserProfile__cover-image"></div>
      <div className="update-businessUserProfile__account-information">
        <section className="update-businessUserProfile__update-profile">
          <div className="update-businessUserProfile__update-profile--heading">
            {/* <div className="update-businessUserProfile__update-profile--header update-businessUserProfile__update-profile-header--active">
              Account Type
            </div> */}
            <div
              onClick={() => ChangeTab("occasion")}
              className={`update-businessUserProfile__update-profile--header ${
                tab === "occasion"
                  ? "update-businessUserProfile__update-profile-header--active"
                  : ""
              } `}
            >
              {" "}
              Occasion
            </div>
            <div
              onClick={() => ChangeTab("categories")}
              className={`update-businessUserProfile__update-profile--header ${
                tab === "categories"
                  ? "update-businessUserProfile__update-profile-header--active"
                  : ""
              }`}
            >
              Categories
            </div>
          </div>

          {tab === "occasion" && <Occasion />}
          {tab === "categories" && <Category />}
          {/* {tab === "categories" && <UploadDocuments setTabFunc={setTab} />}
          {!newUser && tab === "sub-categories" && <BankDetails />} */}
        </section>
      </div>
    </div>
  );
}

export default OccasionAndCategory;
