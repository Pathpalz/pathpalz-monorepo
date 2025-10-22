import "./ReturnSpecific.css";
import ReturnForm from "../ReturnForm/ReturnForm";
import ReturnProductPreview from "../ReturnProductPreview/ReturnProductPreview";

const ReturnSpecific = () => {


  return (
    <div className="return-specific-container">
      <div className="return-specific-subcontainer">
        <div>
          <ReturnProductPreview />
        </div>
        <div>
          <ReturnForm />
        </div>
      </div>
    </div>
  );
};

export default ReturnSpecific;