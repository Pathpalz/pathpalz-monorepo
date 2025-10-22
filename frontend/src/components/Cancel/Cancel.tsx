import React from "react";
import "./Cancel.css";
interface CancelType {
  cancelFuncs?: (param: string) => void;
  cancelFuncsBoolean?: (param: boolean) => void;
  cancelText?: string;
  callbackFuncAction?: () => void;
}
const Cancel: React.FC<CancelType> = ({ cancelFuncs, cancelText, cancelFuncsBoolean, callbackFuncAction }) => {
  const CloseComponent = () => {
    if (cancelText && cancelFuncs) {
      cancelFuncs(cancelText);
    } else if (cancelFuncsBoolean) {
      cancelFuncsBoolean(false);
    }
    else if (callbackFuncAction) {
      callbackFuncAction();
    }
  };
  return (
     <div className="cancel-component" onClick={CloseComponent}>
   <span>
       &times;
    </span>
    </div>
  );
};

export default Cancel;