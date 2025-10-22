import "./MainCustomiseStore.css";
import storeicon from "@/assets/dashboardscreen/storefront/dashboard_customisestorefront_storeicon.png";
import { Link } from "react-router-dom";
import plusicon from "@/assets/dashboardscreen/storefront/dashboard_storefront_plus_icon.png";
import { storefrontType } from "@/interfaces/storefront";
import ProductPagination from "@/components/ProductPagination/ProductPagination";
import { useGetStores } from "@/states/storefront";
import { useState } from "react";

const MainCustomiseStore = () => {
  // const dispatch = useAppDispatch();

  // const { data, loading } = useAppSelector(
  //   (state) => state.customiseStore.storefrontWithProductData
  // );

  // const createNewStoreClick = () => {
  //   dispatch({ type: setActiveContent.type, payload: "createStorefrontForm" });
  //   dispatch({
  //     type: setActiveCustomiseStoreInterface.type,
  //     payload: "createStorefrontInterface",
  //   });
  // };

  const [page, setPage] = useState(1);
  const { data, isLoading: loading } = useGetStores(page);

  return (
    <div className="maincustomisestore">
      <div className="maincustomisestore__banner-image"></div>

      <div className="maincustomisestore-container ">
        <div className="maincustomisestore-sub-container">
          <div className="maincustomisestore-top">
            <div className="maincustomisestore-sub-top maincustomisestore-sub-top--active">
              Store Overview
            </div>
            <div className="maincustomisestore-sub-top">Deleted Store</div>
          </div>
          <div className="maincustomisestore-botttom">
            <div className="maincustomisestore-sub-bottom">
              <div className="maincustomisestore-sub-bottom-header">
                <div className="maincustomisestore-sub-bottom-header-text">
                  All your created stores are displayed here. Click to
                  customize, view, or learn more about each store.
                </div>
                <Link
                  className="maincustomisestore-sub-bottom-header-button"
                  to={"new"}
                >
                  <img src={plusicon} alt="plusicon" />
                  New Store
                </Link>
              </div>
              {loading ? (
                <div> Loading...</div>
              ) : (
                <div className="maincustomisestore-sub-bottom-content">
                  {data?.data.map((store: storefrontType) => (
                    <Link
                      key={store.slug}
                      to={`/business/dashboard/customise-store/${store.id}`}
                      className="maincustomisestore-sub-bottom-content-card-container"
                      style={{
                        textDecoration: "none",
                        display: "block",
                        color: "inherit",
                      }}
                    >
                      <div>
                        <div className="maincustomisestore-sub-bottom-content-card">
                          <img src={storeicon} alt="storeicon" />
                          <span>{store.store_name}</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                  {data?.data.length && data?.data.length > 0 && (
                    <ProductPagination
                      {...data}
                      onPageChange={(page) => setPage(page)}
                    />
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainCustomiseStore;
