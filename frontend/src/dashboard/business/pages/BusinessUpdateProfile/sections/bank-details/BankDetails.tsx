import { useState } from "react";
import "./BankDetails.css";
import AddBankDetails from "./Sections/AddBank/AddBank";
import BankDetailOverview from "./Sections/BankDetailOverview/BankDetailOverview";

function BankDetails() {
  const [currentSection, setCurrentSection] = useState("overview");

  const render = () => {
    switch (currentSection) {
      case "overview":
        return <BankDetailOverview SwitchLayoutFun={setCurrentSection} />;

      case "addBankDetails":
        return <AddBankDetails SwitchLayoutFun={setCurrentSection} />;

      default:
        <BankDetailOverview SwitchLayoutFun={setCurrentSection} />;
        return;
    }
  };

  return (
    <div >
      {render()}
    </div>
  );
}

export default BankDetails;
