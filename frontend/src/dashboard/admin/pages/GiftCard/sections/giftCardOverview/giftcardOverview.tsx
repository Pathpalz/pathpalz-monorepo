import { useState } from "react";
import "./giftcardOverview.css";
import moment from "moment";
import GiftcardPreviewModal from "../../Modals/GiftcardPreviewModal/GiftcardPreviewModal";
import { FaEye, FaPen, FaTrash } from "react-icons/fa";
import EditGiftCard from "../createGiftCard/EditGiftCard";
import { useGetGiftcardsAdmin } from "@/states/giftcard";
import { DotLoader } from "react-spinners";

const GiftcardOverview = ({
  switchTab,
}: {
  switchTab: React.Dispatch<React.SetStateAction<string>>;
}) => {
  const { data: giftcards, isLoading: loading } = useGetGiftcardsAdmin({});

  const [selected, setSelected] = useState<number[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [storeFilter, setStoreFilter] = useState("All");
  const [isOpen, setIsOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any | null>(null);

  const toggleSelect = (id: number) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  return (
    <div className="giftcard-table-container">
      {/* Title */}
      <div className="header-section">
        <div className="table-header">
          <h2 className="table-title">Gift Card</h2>
          <p className="table-subtitle">
            Manage and filter all available gift cards.
          </p>
        </div>

        <button
          onClick={() => {
            switchTab("Create");
          }}
          className="create-card-btn"
        >
          Create Giftcard
        </button>
      </div>

      {/* Filters */}
      <div className="filters">
        <input
          type="text"
          placeholder="Search by name or code..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Active">Active</option>
          <option value="Expired">Expired</option>
          <option value="Pending">Pending</option>
        </select>

        <select
          value={storeFilter}
          onChange={(e) => setStoreFilter(e.target.value)}
        >
          <option value="All">All Occasion</option>
          <option value="Eco Wear">Eco Wear</option>
          <option value="Tech World">Tech World</option>
          <option value="Fashion Hub">Fashion Hub</option>
        </select>
      </div>

      {/* Table */}
      <table className="giftcard-table">
        <thead>
          <tr>
            <th>
              <input
                type="checkbox"
                onChange={(e) =>
                  setSelected(
                    giftcards?.data && e.target.checked
                      ? giftcards?.data.map((g: any) => g.id)
                      : []
                  )
                }
                checked={selected.length === giftcards?.data.length}
              />
            </th>
            <th>Name</th>
            <th>Created At</th>
            <th>Status</th>
            <th>Code</th>
            <th>Occasion</th>
            <th>Delivery Type</th>
            <th>Expire At</th>
            <th>Amount</th>
            <th className="action-col">Actions</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <div className="site-loading">
              <DotLoader size={30} color="var(--mid_dark-gray)" />
            </div>
          ) : (
            giftcards?.data.map((g: any) => (
              <tr key={g.id}>
                <td>
                  <input
                    type="checkbox"
                    checked={selected.includes(g.id)}
                    onChange={() => toggleSelect(g.id)}
                  />
                </td>
                <td className="bold giftcard-name">{g.name}</td>
                <td>{moment(g.created_at).calendar()}</td>
                <td>
                  <span
                    className={`status-badge ${
                      g.is_active ? "active" : "inactive"
                    }`}
                  >
                    {g.is_active ? "Active" : "Inactive"}
                  </span>
                </td>
                <td>{g.code}</td>
                <td>{g?.occassion?.occasion}</td>
                <td>{g.deliveryType || "eGift"}</td>
                <td>
                  {g.expiration_date
                    ? moment(g.expiration_date).calendar()
                    : "null"}
                </td>
                <td>{g.amount}</td>
                <td className="gift-card-actions">
                  <button
                    className="gift-card-view-btn"
                    onClick={() => {
                      setIsOpen(true);
                      setSelectedItem(g);
                    }}
                  >
                    <FaEye />
                  </button>
                  <button
                    onClick={() => {
                      setSelectedItem(g);
                      setEditing(true);
                    }}
                    className="delete-btn"
                    style={{ color: "black" }}
                  >
                    <FaPen />
                  </button>
                  <button className="delete-btn">
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
      <GiftcardPreviewModal
        itemPreviewModalOpen={isOpen}
        togglePreviewModal={() => setIsOpen(!isOpen)}
        Item={selectedItem}
      />
      <EditGiftCard
        isOpen={editing}
        onClose={() => setEditing(false)}
        giftCard={selectedItem}
      />
    </div>
  );
};

export default GiftcardOverview;
