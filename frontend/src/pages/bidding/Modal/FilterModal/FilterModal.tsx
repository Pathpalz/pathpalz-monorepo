import React from 'react';
import { FcClearFilters } from 'react-icons/fc';
import './FilterModal.css'; // Optional: for modal styles

interface CategoryType {
  slug: string;
  name: string;
}

interface FilterModalProps {
  formInputs: {
    min_price: string;
    max_price: string;
    closing_date: string;
    condition: string;
    category: string;
  };
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  categoryStore: {
    data: CategoryType[];
  };
  Search: () => void;
  ClearFilters: () => void;
  isOpen: boolean;
  onClose: () => void;
}

const FilterModal: React.FC<FilterModalProps> = ({
  formInputs,
  handleInputChange,
  categoryStore,
  Search,
  ClearFilters,
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div className="bid-filter-modal-overlay">
      <div className="bid-filter-modal-content">
        <button className="bid-filter-modal-close" onClick={onClose}>×</button>

        <div className="user-bidding__menu">
          {/* Reserve Price */}
          <div className="user-bidding__form-group">
            <input
              type="number"
              name="min_price"
              value={formInputs.min_price}
              placeholder="Min Price"
              className="user-bidding__form-select user-bidding__form-groups"
              onChange={handleInputChange}
            />
            <input
              type="number"
              name="max_price"
              value={formInputs.max_price}
              placeholder="Max Price"
              className="user-bidding__form-select user-bidding__form-groups"
              onChange={handleInputChange}
            />
          </div>

          {/* Closing Date */}
          <div className="user-bidding__select-wrapper">
            <input
              type="date"
              name="closing_date"
              value={formInputs.closing_date}
              className="user-bidding__form-select"
              onChange={handleInputChange}
            />
          </div>

          {/* Condition */}
          <div className="user-bidding__select-wrapper">
            <select
              name="condition"
              value={formInputs.condition}
              className="user-bidding__form-select"
              onChange={handleInputChange}
            >
              <option value="">Condition</option>
              <option value="new">New</option>
              <option value="like new">Like New</option>
              <option value="used">Used</option>
              <option value="refurbished">Refurbished</option>
              <option value="in need of repair">In Need of Repair</option>
            </select>
          </div>

          {/* Category */}
          <div className="user-bidding__select-wrapper">
            <select
              name="category"
              value={formInputs.category}
              className="user-bidding__form-select"
              onChange={handleInputChange}
            >
              <option value="">Category</option>
              {categoryStore?.data?.map((v, index) => (
                <option value={v.slug} key={index}>
                  {v.name}
                </option>
              ))}
            </select>
          </div>

          {/* Actions */}
          <div className='user-bidding__search--clear'>
            <button onClick={Search} className="user-bidding__search-btn">Search</button>

            <button className='user-bidding__clear'>

              <FcClearFilters onClick={ClearFilters}  /> Clear
            </button>

          </div>


        </div>
      </div>
    </div>
  );
};

export default FilterModal;
