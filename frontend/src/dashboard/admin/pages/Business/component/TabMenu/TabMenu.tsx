import { useAppDispatch, useAppSelector } from "@/store/hook";
import {
  
  setActiveBusinessInterface,

} from "@/store/slices/adminSlice/business";
// import { RootState, AppDispatch } from "../store";


const TabMenu = () => {
  // const activeTab = useSelector((state: RootState) => state.tabs.activeTab);
  const dispatch = useAppDispatch();

  const adminBusiness = useAppSelector((store) => store.adminBusiness);
  const activeBusinessInterface = adminBusiness.activeBusinessInterface


  const handleTabClick = (tab: string) => {
    dispatch(setActiveBusinessInterface(tab));
  };

  return (
    <div className="tabs-menu flex space-x-4">
      <button
        className={`tab ${activeBusinessInterface === "allStoreInterface" ? "active" : ""}`}
        onClick={() => handleTabClick("allStoreInterface")}
      >
        Stores
      </button>
      <button
        className={`tab ${activeBusinessInterface === "allProductInterface" ? "active" : ""}`}
        onClick={() => handleTabClick("allProductInterface")}
      >
        Products
      </button>
      <button
        className={`tab ${activeBusinessInterface === "ordersInterface" ? "active" : ""}`}
        onClick={() => handleTabClick("ordersInterface")}
      >
        Orders
      </button>
    </div>
  );
};

export default TabMenu;
