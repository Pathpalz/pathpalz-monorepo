import React, { useState } from "react";
import "./DeliveryTable.css";
import { FaTrash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

interface Delivery {
  id: number;
  date: string;
  type: string;
  days: number;
}

const DeliveryTable: React.FC = () => {
  const navigate = useNavigate();
  const [deliveries, setDeliveries] = useState<Delivery[]>([
    { id: 1, date: "07/07/2025", type: "Local", days: 3 },
    { id: 2, date: "07/07/2025", type: "Global", days: 10 },
  ]);

  const [selected, setSelected] = useState<number[]>([]);

  const toggleSelect = (id: number) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selected.length === deliveries.length) {
      setSelected([]);
    } else {
      setSelected(deliveries.map((d) => d.id));
    }
  };

  const deleteSelected = () => {
    setDeliveries((prev) => prev.filter((d) => !selected.includes(d.id)));
    setSelected([]);
  };

  return (
    <div className="delivery-container">
      <div className="delivery-header">
        <h2></h2>
        <button
          onClick={() => navigate("/admin/dashboard/settings/new-delivery")}
          className="add-btn"
        >
          Add Delivery
        </button>
      </div>

      <table className="delivery-table">
        <thead>
          <tr>
            <th>
              <input
                type="checkbox"
                checked={selected.length === deliveries.length}
                onChange={toggleSelectAll}
              />
            </th>
            <th>Date</th>
            <th>Type</th>
            <th>Days of Delivery</th>
            <th>
              {selected.length > 0 && (
                <button className="delete-icon" onClick={deleteSelected}>
                  <FaTrash />
                </button>
              )}
            </th>
          </tr>
        </thead>
        <tbody>
          {deliveries.map((d) => (
            <tr key={d.id}>
              <td>
                <input
                  type="checkbox"
                  checked={selected.includes(d.id)}
                  onChange={() => toggleSelect(d.id)}
                />
              </td>
              <td>{d.date}</td>
              <td>{d.type}</td>
              <td>{d.days}</td>
              <td>
                <button className="edit-btn">Edit</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DeliveryTable;
