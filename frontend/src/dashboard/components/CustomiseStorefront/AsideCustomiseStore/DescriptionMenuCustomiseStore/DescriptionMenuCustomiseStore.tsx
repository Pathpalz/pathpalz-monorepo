import "./DescriptionMenuCustomiseStore.css";
import MenuHeaderCustomiseStore from "../MenuHeaderCustomiseStore/MenuHeaderCustomiseStore";
import { useAppDispatch
  , useAppSelector

} from "@/store/hook";
import TextEditorCustomiseStore from "../TextEditorCustomiseStore/TextEditorCustomiseStore";

import {
  // setActiveMenu,
  // setActiveContent,
  goBack,
  updateUIField,
} from "@/store/slices/customisestore";
import React from "react";


const DescriptionMenuCustomiseStore : React.FC = () => {

  const dispatch = useAppDispatch();
  // const { activeMenu, history } = useAppSelector(
  //   (state) => state.customiseStore
  // );


   const onBack = () => {
     dispatch(goBack()); // Go back to the previous menu
   };

    const { subtitle } = useAppSelector(
      (state) => state.customiseStore.views.heroDesign
    );


     const handleTextChange = (value: string) => {
       dispatch(
         updateUIField({ section: "heroDesign", field: "subtitle", value })
       );
     };




  
  return (
    <div>
      <MenuHeaderCustomiseStore title={"Paragraph"} onBack={onBack} />
      <div className="description_menu_customise_store-content">
        <p>Description</p>
        <div>
          <TextEditorCustomiseStore
            text={subtitle}
            handleTextChange={handleTextChange}
          />
        </div>
      </div>
    </div>
  );
}

export default DescriptionMenuCustomiseStore