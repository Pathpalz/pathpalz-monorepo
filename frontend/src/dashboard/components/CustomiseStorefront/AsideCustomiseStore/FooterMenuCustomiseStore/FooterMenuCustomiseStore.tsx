import "./FooterMenuCustomiseStore.css";
import MenuHeaderCustomiseStore from "../MenuHeaderCustomiseStore/MenuHeaderCustomiseStore";
import {
  // setActiveMenu,
  // setActiveContent,
  goBack,
  updateUIField,
} from "@/store/slices/customisestore";

import { useAppDispatch, useAppSelector } from "@/store/hook";
import TextEditorCustomiseStore from "../TextEditorCustomiseStore/TextEditorCustomiseStore";
import React from "react";



const FooterMenuCustomiseStore: React.FC = () => {

  const dispatch = useAppDispatch();

  

  const onBack = () => {
    dispatch(goBack()); // Go back to the previous menu
  };

  const { text } = useAppSelector(
    (state) => state.customiseStore.views.footerDesign
  );


    const handleTextChange = (value: string) => {
      dispatch(
        updateUIField({ section: "footerDesign", field: "text", value })
      );
    };

  return (
    <div>
      <MenuHeaderCustomiseStore title={"Footer Design"} onBack={onBack} />
      <div className="footer_menu_customise_store-content">
        <p>Address and/or Email, Mobile Number (optional)</p>
        <div>
          <TextEditorCustomiseStore
            text={text}
            handleTextChange={handleTextChange}
          />
        </div>
      </div>
    </div>
  );
}

export default FooterMenuCustomiseStore