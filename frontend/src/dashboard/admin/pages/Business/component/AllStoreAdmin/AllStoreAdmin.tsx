import { useEffect, useState } from "react";
import "./AllStoreAdmin.css";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import { GetBusinessStorefronts } from "@/store/slices/storefront";
import moment from "moment";
import { GetAllStorefrontDataAction } from "@/store/slices/adminSlice/business";
import SpecificStoreAdmin from "../SpecificStoreAdmin/SpecificStoreAdmin";

export default function StoreTable() {
  const dispatch = useAppDispatch();

  const adminBusiness = useAppSelector(
    (store) => store.adminBusiness.storefront
  );
  const { data, loading } = adminBusiness;

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [selectedStore, setSelectedStore] = useState();

  useEffect(() => {
    dispatch(
      GetAllStorefrontDataAction({
        search,
        status: statusFilter === "all" ? undefined : statusFilter,
      })
    );
  }, [dispatch, search, statusFilter]);

  return (
    <div className="store-table-container">
      {/* Title Header */}
      <div className="table-header">
        <h2 className="table-title">Store / Business</h2>
        <p className="table-subtitle">
          Manage and view all registered stores with details.
        </p>
      </div>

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
          <option value="all">All </option>
          <option value="active">Active</option>
          <option value="inative">Inactive</option>
        </select>
      </div>

      {/* Table */}
      <table className="store-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Created</th>
            <th>Status</th>
            <th>Name</th>
            <th>Owner</th>
            <th>Total Products</th>
            <th className="action-col">Action</th>
          </tr>
        </thead>
        {loading ? (
          <div style={{ padding: "10px" }}>Loading</div>
        ) : (
          <tbody>
            {data.map((store: any, index) => (
              <tr key={store.id} className={index % 2 === 0 ? "even" : "odd"}>
                <td>{store.business_id}</td>
                <td>{moment(store.created_at).calendar()}</td>
                <td>
                  <span
                    className={`status-badge ${
                      store.status === "Active" ? "active" : "inactive"
                    }`}
                  >
                    {store.status}
                  </span>
                </td>
                <td className="bold">{store.store_name}</td>
                <td>{store.owner_name}</td>
                <td className="center">{store.products}</td>
                {/* <td>
                  <a href={store.store_link} target="_blank" rel="noreferrer">
                    {store.store_link}
                  </a>
                </td> */}
                <td className="center">
                  <button
                    onClick={() => {
                      setSelectedStore(store);
                      setIsOpen(true);
                    }}
                    className="view-btn"
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        )}
      </table>
      {/* 
      <div className="pagination">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((prev) => prev - 1)}
        >
          ◀ Prev
        </button>

        <span>
          Page {currentPage} of {totalPages}
        </span>

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage((prev) => prev + 1)}
        >
          Next ▶
        </button>
      </div> */}

      <SpecificStoreAdmin
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        store={selectedStore}
      />
    </div>
  );
}
