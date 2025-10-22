import { ProductType } from "@/interfaces/products";
import SaleCard from "@/components/SalesCard/salescard";
import "./searchResult.css";
import { useLocation } from "react-router-dom";
import { useGetProducts } from "@/states/products";
import { useSetting } from "@/states/setting";
import { useCategory } from "@/states/categories";

function SearchResult(): JSX.Element {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const query = queryParams.get("query") || "";
  const selectedCountry = useSetting((state) => state.selected);
  const selectedCategory = useCategory((state) => state.selectedCategory);

  const { data: products } = useGetProducts({
    search: query,
    currency:
      selectedCountry.currency === "global"
        ? undefined
        : selectedCountry.currency,
    is_global: selectedCountry.currency === "global" ? 1 : undefined,
    category: selectedCategory === "All" ? undefined : selectedCategory,
  });

  return (
    <div className="search-result">
      {/* Filters Section */}
      <div className="search-result__filters">
        <div className="search-result__header">Search Result for Cloth</div>

        {/* Category Filters */}
        <div className="search-result__categories">
          <div className="search-result__title">Category</div>
          <div className="search-result__category-list">
            {[
              "Fashion and Apparel",
              "Apparel and Accessories",
              "Auto & Parts",
              "Beauty and Personal Care",
              "Clothing and Apparel",
              "Cosmetics",
            ].map((category) => (
              <div key={category} className="search-result__category-item">
                <input type="checkbox" className="search-result__checkbox" />{" "}
                <span className="search-result__label">{category}</span>
              </div>
            ))}
          </div>
          <div className="search-result__see-more">see more</div>
        </div>

        {/* Sub-Category Filters */}
        <div className="search-result__subcategories">
          <div className="search-result__title">Sub-Category</div>
          <div className="search-result__subcategory-list">
            {["Shirts", "Paints", "Dresses", "Shoes", "Sneakers", "Bags"].map(
              (subcategory) => (
                <div
                  key={subcategory}
                  className="search-result__subcategory-item"
                >
                  <input type="checkbox" className="search-result__checkbox" />{" "}
                  <span className="search-result__label">{subcategory}</span>
                </div>
              )
            )}
          </div>
          <div className="search-result__see-more">see more</div>
        </div>
      </div>

      {/* Search Results Section */}
      <div className="search-result__results">
        {products?.data && products?.data?.length > 0 ? (
          products.data.map((product: ProductType) => (
            <SaleCard key={product.id} productData={product} />
          ))
        ) : (
          <div className="search-result__no-results">No results found.</div>
        )}
      </div>
    </div>
  );
}

export default SearchResult;
