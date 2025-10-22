import { useAppSelector } from "@/store/hook";
import FormCustomiseStore from "./FormCustomiseStore/FormCustomiseStore";
import TableCustomiseStore from "./TableCustomiseStore/TableCustomiseStore";
import InterfaceCustomiseStore from "./InterfaceCustomiseStore/InterfaceCustomiseStore";

const ContentCustomiseStore: React.FC = () => {
  const activeContent = useAppSelector(
    (value) => value.customiseStore.activeContent
  );

  const renderContent = () => {
    switch (activeContent) {
      case "createStorefrontForm":
        return <FormCustomiseStore />;
      case "createStorefrontTable":
        return <TableCustomiseStore />;
      case "createStorefrontInterface":
        return <InterfaceCustomiseStore />;
    }
    return <TableCustomiseStore />;
  };

  return <div>{renderContent()}</div>;
};

export default ContentCustomiseStore;
