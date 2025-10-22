import React, { useEffect, useState } from "react";
import "./products.css";
import ProductSummaryModal from "./productSumaryModal";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import { GetAllProductsAction } from "@/store/slices/adminSlice/product";
import ProductPagination from "@/components/ProductPagination/ProductPagination";
import moment from "moment";
import { FaTrash } from "react-icons/fa";

const ProductsPage: React.FC = () => {
  const dispatch = useAppDispatch();

  const [activeTab, setActiveTab] = useState<"All" | "active" | "inactive">(
    "All"
  );

  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [storeFilter, setStoreFilter] = useState("All");

  const productsStore = useAppSelector((store) => store.adminProducts.products);

  useEffect(() => {
    dispatch(
      GetAllProductsAction({
        status:
          activeTab === "All"
            ? undefined
            : activeTab === "active"
            ? "true"
            : "false",
      })
    );

    return () => {};
  }, [dispatch, activeTab]);

  return (
    <div className="products-container">
      <h2>Products</h2>

      <div className="tab-header">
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
            <option value="Expired">Inactive</option>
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
      </div>

      {/* Table */}
      <table className="products-table">
        <thead>
          <tr>
            <th>
              <input type="checkbox" />
            </th>
            <th>Product Name</th>
            <th>Status</th>
            <th>Create Date</th>
            <th>Category</th>
            <th>Product Type</th>
            <th>Store</th>
            <th>Price</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {productsStore.data.data.map((p) => (
            <tr key={p.id}>
              <td>
                <input type="checkbox" />
              </td>
              <td>{p.name}</td>
              <td
                className={`status ${
                  p.status === "active"
                    ? "status-active"
                    : p.status === "pending_review"
                    ? "status-pending"
                    : "status-inactive"
                }`}
              >
                {p.status}
              </td>
              <td>{moment(p.created_at).calendar()}</td>
              <td>{p.category?.name}</td>
              <td>{p.is_global ? "Globsl" : "Local"}</td>
              <td>{p.storefronts.map((store) => store.name).join(", ")}</td>
              <td>
                {p.symbol}
                {p.price}
              </td>
              <td>
                <button
                  className="view-btn"
                  onClick={() => {
                    setIsModalOpen(true);
                    setSelectedProduct(p.id);
                  }}
                >
                  View
                </button>

                <FaTrash className="delete-btn" />
              </td>
            </tr>
          ))}
        </tbody>

        {productsStore?.data?.data?.length > 0 && (
          <tfoot>
            <tr>
              <td colSpan={7}>
                <ProductPagination
                  {...productsStore.data}
                  current_page={productsStore.data.meta.current_page}
                  last_page={productsStore.data.meta.last_page}
                  next_page_url={productsStore.data.links.next}
                  prev_page_url={productsStore.data.links.prev}
                  onPageChange={(page) => {
                    dispatch(GetAllProductsAction({ page: page }));
                  }}
                />
              </td>
            </tr>
          </tfoot>
        )}
      </table>

      {/* Pagination */}

      {/* <div className="pagination-cont">
        <div className="pagination">
          <button>{"< Previous"}</button>
          <button className="page active">1</button>
          <button className="page">2</button>
          <button className="page">3</button>
          <span>...</span>
          <button className="page">7</button>
          <button>{"Next >"}</button>
        </div>
      </div> */}

      <ProductSummaryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        productId={selectedProduct}
      />
    </div>
  );
};

export default ProductsPage;
