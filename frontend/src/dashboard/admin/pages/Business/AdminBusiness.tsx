import "./AdminBusiness.css";
import { useAppSelector } from "@/store/hook";
import AllStoreAdmin from "./component/AllStoreAdmin/AllStoreAdmin";
import SpecificStoreAdmin from "./component/SpecificStoreAdmin/SpecificStoreAdmin";
import AllProductAdmin from "./component/AllProductAdmin/AllProductAdmin";
import StorePreviewModal from "./modals/StorePreviewModal/StorePreviewModal";
import CommentModal from "./modals/CommentModal/CommentModal";
import OrderedItemsModal from "./modals/OrderedItemsModal/OrderedItemsModal";
import OrdersAdmin from "./component/OrdersAdmin/OrdersAdmin";
import ProductPreviewModal from "./modals/ProductPreviewModal/ProductPreviewModal";

const AdminBusiness = () => {
  const { activeBusinessInterface } = useAppSelector(
    (value) => value.adminBusiness
  );

  const renderContent = () => {
    switch (activeBusinessInterface) {
      case "allStoreInterface":
        return <AllStoreAdmin />;
      case "ordersInterface":
        return <OrdersAdmin />;
      case "allProductInterface":
        return <AllProductAdmin />;
    }
    return <div>Loading UI</div>;
  };

  return (
    <div>
      {renderContent()}
      <StorePreviewModal />
      <CommentModal />
      <OrderedItemsModal />
      <ProductPreviewModal />
    </div>
  );
};

export default AdminBusiness;
