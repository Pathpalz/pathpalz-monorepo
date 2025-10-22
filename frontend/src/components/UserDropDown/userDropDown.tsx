import { decodedAuthToken, getToken } from "@/store/helpers/authToken";
import { Logout } from "@/utils/logout";
import Modal from "react-modal";
import { NavLink, useNavigate } from "react-router-dom";
import "./userDropDown.css"; // Import the external CSS file

const DropdownMenu = ({
  setVisibility,
  visibility,
}: {
  setVisibility: React.Dispatch<React.SetStateAction<boolean>>;
  visibility: boolean;
}) => {
  const navigate = useNavigate();
  const closeModal = () => {
    setVisibility(false);
  };
  const GoToLogin = () => {
    navigate("/auth/login");
  };
  return (
    <Modal
      isOpen={visibility}
      onRequestClose={() => setVisibility(false)}
      contentLabel="Stie Navigation"
      style={{
        overlay: {
          backgroundColor: "transparent",
          position: "absolute",
          zIndex: 3,
        },
      }}
      className="dropdown-container"
    >
      <ul className="dropdown-menu">
        <NavLink to="/orders" onClick={closeModal}>
          <li>Your Orders</li>
        </NavLink>
        <NavLink to="/bids" onClick={closeModal}>
          <li>Bids</li>
        </NavLink>
        <li>Purchase History</li>
        <li
          onClick={() => {
            closeModal();
            if (decodedAuthToken()?.usertype === "business") {
              navigate("/business/dashboard");
            } else if (decodedAuthToken()?.usertype === "platform") {
              navigate("/admin/dashboard");
            } else {
              navigate("/user/update-profile");
            }
          }}
        >
          Update Account Details
        </li>
        <li
          onClick={() => {
            closeModal();
            if (decodedAuthToken()?.usertype === "business") {
              navigate("/business/dashboard/storefront");
            } else if (decodedAuthToken()?.usertype === "platform") {
              navigate("/admin/dashboard/storefront");
            } else {
              navigate("/enquiry/why-choose-us");
            }
          }}
        >
          Sell
        </li>
        <NavLink to="/gift-cards" onClick={closeModal}>
          <li>Gift Cards</li>
        </NavLink>
        {decodedAuthToken()?.usertype === "business" && (
          <li
            onClick={() => {
              closeModal();

              navigate("/business/dashboard/overview");
            }}
          >
            Switch to Business Account
          </li>
        )}
        <NavLink to="/enquiry" onClick={closeModal}>
          <li>Customer Service</li>
        </NavLink>
        <NavLink
          to="/enquiry/return-refund?view=returned-product"
          onClick={closeModal}
        >
          <li>Returned Products</li>
        </NavLink>
        {!!getToken("authToken") ? (
          <li onClick={Logout}>Sign Out</li>
        ) : (
          <li onClick={GoToLogin}>Sign In</li>
        )}
      </ul>
    </Modal>
  );
};

export default DropdownMenu;
