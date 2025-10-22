import ContentCustomiseStore from "./ContentCustomiseStore/ContentCustomiseStore";
import "./CustomiseStorefront.css";
import { useAppSelector } from "@/store/hook";
import MainCustomiseStore from "./MainCustomiseStore/MainCustomiseStore";

const CustomiseStorefront: React.FC = () => {
  const { activeCustomiseStoreInterface } = useAppSelector(
    (value) => value.customiseStore
  );

  const renderContent = () => {
    switch (activeCustomiseStoreInterface) {
      case "mainInterface":
        return <MainCustomiseStore />;
      case "createStorefrontInterface":
        return (
          <div className="customisestorefront-subcontainer">
            <div className="customisestorefront-right">
              <div className="customisestorefront-right-container">
                <div className="customisestorefront-right-subcontainer">
                  <ContentCustomiseStore />
                </div>
              </div>
            </div>
          </div>
        );
    }
    return <div>Loading UI</div>;
  };

  return <section className="customisestorefront">{renderContent()}</section>;
};

export default CustomiseStorefront;
