import SaleCard from "@/components/SalesCard/salescard";
import "./LandingPageProductDisplay.css";
import { DotLoader } from "react-spinners";
import ProductDisplayEmpty from "./ProductDisplayEmpty/ProductDisplayEmpty";
import { useGetProducts } from "@/states/products";
import { useCategory } from "@/states/categories";
import { useSetting } from "@/states/setting";
import { useState } from "react";
import ProductPagination from "../ProductPagination/ProductPagination";

function LandingPageProductDisplay() {
  const [page, setPage] = useState(1);
  const selectedCountry = useSetting((state) => state.selected);
  const selectedCategory = useCategory((state) => state.selectedCategory);

  const { data: products, isLoading } = useGetProducts({
    page,
    currency:
      selectedCountry.currency === "global"
        ? undefined
        : selectedCountry.currency,
    is_global: selectedCountry.currency === "global" ? 1 : undefined,
    category: selectedCategory === "All" ? undefined : selectedCategory,
  });

  console.log("products", products);

  if (isLoading)
    return (
      <div className=" site-intial-loading">
        <DotLoader size={30} color="var(--mid_dark-gray)" />
      </div>
    );
  else if (products?.data && products?.data?.length > 0)
    return (
      <>
        <div className="LandingPageProductDisplay__sales">
          {products?.data.map((data) => {
            if (data.remaining_qty <= 0) {
              return null;
            }
            return <SaleCard productData={data} key={data.id} />;
          })}
        </div>

        {products && (
          <ProductPagination
            {...products}
            onPageChange={(page) => {
              setPage(page);
            }}
          />
        )}
      </>
    );
  else return <ProductDisplayEmpty />;
}
export default LandingPageProductDisplay;
