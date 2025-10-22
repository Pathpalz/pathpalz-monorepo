import React, { useState } from "react";
import "./deliveries.css";
import DeliverySummaryModal from "./deliverySumaryModal";

interface Delivery {
  id: number;
  deliveryDate: string;
  orderNumber: string;
  productType: string;
  driverName: string;
  dispatchNumber: string;
}

const deliveries: Delivery[] = [
  {
    id: 1,
    deliveryDate: "07/07/2025",
    orderNumber: "MZ0012345",
    productType: "Local",
    driverName: "Jade Max",
    dispatchNumber: "080112345566",
  },
  {
    id: 2,
    deliveryDate: "07/07/2025",
    orderNumber: "MZ0012345",
    productType: "Global",
    driverName: "Alex Shade",
    dispatchNumber: "080112345566",
  },
];

const DeliveryPage: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <div className="delivery-container">
      <div className="delivery-header">
        <h2>Delivery</h2>
        <button className="delivery-add-btn">Add Delivery</button>
      </div>

      <table className="delivery-table">
        <thead>
          <tr>
            <th>
              <input type="checkbox" />
            </th>
            <th>Delivery Date</th>
            <th>Order Number</th>
            <th>Product Type</th>
            <th>Driver's Name</th>
            <th>Dispatch Number</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {deliveries.map((d) => (
            <tr key={d.id}>
              <td>
                <input type="checkbox" />
              </td>
              <td>{d.deliveryDate}</td>
              <td>{d.orderNumber}</td>
              <td>{d.productType}</td>
              <td>{d.driverName}</td>
              <td>{d.dispatchNumber}</td>
              <td>
                <button
                  className="view-btn"
                  onClick={() => setIsModalOpen(true)}
                >
                  View
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <DeliverySummaryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};

export default DeliveryPage;
