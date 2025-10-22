import "./PriceManagement.css";
import PriceManagementSetting from "./Components/createGiftCard/PriceManagement";
import { useState } from "react";
import DeliveryTable from "./Components/DeliverySetting";

const PriceManagement = () => {
  const [currentTab, setCurrentTab] = useState("price");

  return (
    <div className="admin-price-management__subcontainer">
      <div className="admin-price-management__header">
        <div
          className={`admin-price-management__text ${
            currentTab === "price" ? "active" : ""
          }`}
          onClick={() => setCurrentTab("price")}
        >
          Admin Price Management
        </div>

        <div
          className={`admin-price-management__text ${
            currentTab === "delivery" ? "active" : ""
          }`}
          onClick={() => setCurrentTab("delivery")}
        >
          Delivery Settings
        </div>
      </div>
      {currentTab === "price" && <PriceManagementSetting />}
      {currentTab === "delivery" && <DeliveryTable />}
    </div>
  );
};

export default PriceManagement;
