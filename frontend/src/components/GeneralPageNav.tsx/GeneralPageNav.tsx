import { useState } from "react";
import { NavLink } from "react-router-dom";

import "./GeneralPageNav.css";
import SwitchUserTypeModal from "./Modals/SwitchUserTypeModal/SwitchUserTypeModal";
import { useGetUser, useUser } from "@/states/user";

function GeneralPageNav() {
  const { data: user } = useGetUser();
  const usertype = useUser((state) => state.type);
  const [isSwitchUserTypeModalOpen, setIsSwitchUserTypeModalOpen] =
    useState(false);
  const switchUserType = (): void => {
    setIsSwitchUserTypeModalOpen(true);
  };

  console.log("usertype", usertype);

  return (
    <div>
      <div className="general-page-nav__header">
        <img
          src="/images/in-demand.webp"
          alt="In Demand Banner"
          // fetchPriority="high"
          className="general-page-nav__image"
        />
        <h2 className="general-page-nav__title">Most Demanded Product</h2>
      </div>
      <div className="general-page-nav__navbar">
        <div className="general-page-nav__tabs">
          <div className="general-page-nav__menu">
            <div className="general-page-nav__menu-item">
              <NavLink to="/bidding">Bidding</NavLink>
            </div>
            <div className="general-page-nav__menu-item">
              <NavLink to="/orders">Orders</NavLink>
            </div>
            <div className="general-page-nav__menu-item">
              <NavLink to="/gift-cards">Gift card</NavLink>
            </div>
            <div className="general-page-nav__menu-item">
              <NavLink
                to={
                  user?.usertype[0] === "business"
                    ? "/business/dashboard/storefront"
                    : user?.usertype[0] === "platform"
                    ? "/admin/dashboard/storefront"
                    : "/enquiry/why-choose-us"
                }
              >
                Sell
              </NavLink>
            </div>
          </div>
          {user && usertype !== "platform" && (
            <div className="general-page-nav__filter">
              <div className="general-page-nav-switch__label">User</div>
              <div
                className="general-page-nav-switch__tabs"
                title="switch between accounts"
              >
                <div
                  className={`general-page-nav-switch__tab general-page-nav-switch__tab--user ${
                    usertype === "user"
                      ? "general-page-nav-switch__tab--active"
                      : ""
                  }`}
                  onClick={switchUserType}
                ></div>
                <div
                  className={`general-page-nav-switch__tab general-page-nav-switch__tab--business  ${
                    usertype === "business"
                      ? "general-page-nav-switch__tab--active"
                      : ""
                  }`}
                  onClick={switchUserType}
                ></div>
              </div>
              <div className="general-page-nav-switch__label">Business</div>
            </div>
          )}
        </div>
      </div>
      {isSwitchUserTypeModalOpen && (
        <SwitchUserTypeModal
          isModalOpen={isSwitchUserTypeModalOpen}
          isModalOpenFunc={setIsSwitchUserTypeModalOpen}
        />
      )}
    </div>
  );
}

export default GeneralPageNav;
