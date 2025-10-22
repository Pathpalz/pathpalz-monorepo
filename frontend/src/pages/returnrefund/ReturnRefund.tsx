import { Outlet } from "react-router-dom";
import BoxItem from "../QueryPages/Components/BoxItem/BoxItem";
import data from "../QueryPages/data";
import "./ReturnRefund.css";


const ReturnRefund = () => {
  return (
    <div className="customer-returns-refunds-container">
      <h2 className="customer-returns-refunds__heading">Returns & Refund Assistance</h2>
      <Outlet />
      <div className="customer-returns-refunds-grid">
        {data.filter((c) => (c.title !== "Returns & Refund Assistance" && c.title !== "Others")).map((item, index) => (
          <BoxItem description={item.description} img={item.img} additional={item.additional} link={item.link} title={item.title} key={index} />
        ))}
      </div>
    </div>
  );
};

export default ReturnRefund;
