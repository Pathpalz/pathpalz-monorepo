import "./ProductsSection.css";

import { useAppDispatch, useAppSelector } from "@/store/hook";

import { ProductType } from "@/interfaces/products";
import SaleCard from "@/components/SalesCard/salescard";
import { DotLoader } from "react-spinners";

const ProductsSection: React.FC = () => {

  const { storeInfo, loading } = useAppSelector(
    (state) => state.userStore.storeData
  );

  if (loading)
    return (
      <div className="site-loading">
        <DotLoader
          size={30}
          color="var(--mid_dark-gray)"
        />
      </div>
    );
  else if (storeInfo.products?.length > 0)
    return (
      <div className="LandingPageProductDisplay__sales">
        {storeInfo.products.map((data: ProductType, index) => (
          <SaleCard productData={data} key={index} />
        ))}
      </div>
    );
};

export default ProductsSection;
