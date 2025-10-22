import { Icon } from "@iconify/react/dist/iconify.js";
import React from "react";
import "./ProductPagination.css"; // Import external stylesheet

type PaginationProps = {
  current_page: number;
  first_page_url: string;
  last_page: number;
  last_page_url: string;
  next_page_url: string | null;
  path: string;
  per_page: number;
  prev_page_url: string | null;
  total: number;
  onPageChange: (page: number) => void;
};

const ProductPagination: React.FC<PaginationProps> = ({
  current_page,
  last_page,
  next_page_url,
  prev_page_url,
  onPageChange,
}) => {
  const renderPageNumbers = () => {
    const pages: number[] = [];

    // Generate page numbers (simplified for brevity; customize as needed)
    for (let i = 1; i <= last_page; i++) {
      pages.push(i);
    }

    return pages.map((page) => (
      <span
        key={page}
        onClick={() => onPageChange(page)}
        className={`page-number ${page === current_page ? "active" : ""}`}
      >
        {page}
      </span>
    ));
  };

  return (
    <div className="pagination-wrapper">
    <div className="pagination-container">
      {/* Previous Button */}
      <button
        onClick={() => prev_page_url && onPageChange(current_page - 1)}
        className="pagination-button"
        disabled={!prev_page_url}
      >
        <Icon icon="fontisto:angle-left" /> <span>Previous</span>
      </button>

      {/* Page Numbers */}
      <div className="page-numbers-container">{renderPageNumbers()}</div>

      {/* Next Button */}
      <button
        onClick={() => next_page_url && onPageChange(current_page + 1)}
        className="pagination-button"
        disabled={!next_page_url}
      >
        <span>Next</span>
        <Icon icon="fontisto:angle-right" />
      </button>
    </div>
    </div>
  );
};

export default ProductPagination;
