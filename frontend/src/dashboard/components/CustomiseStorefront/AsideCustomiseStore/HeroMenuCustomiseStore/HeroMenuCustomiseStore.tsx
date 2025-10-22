import "./HeroMenuCustomiseStore.css";
import { useAppDispatch


} from "@/store/hook";
import {
  setActiveMenu,
  // setActiveContent,
  goBack,
} from "@/store/slices/customisestore";
import MenuHeaderCustomiseStore from "../MenuHeaderCustomiseStore/MenuHeaderCustomiseStore";



const HeroMenuCustomiseStore: React.FC = () => {

  const dispatch = useAppDispatch();


  const activeMenu = "indexMenu";



  
   const onBack = () => {
     dispatch(goBack()); // Go back to the previous menu
   };

  const activeClass = "hero_menu_customise_store-active-menu";


  return (
    <div>
      <MenuHeaderCustomiseStore title={"Hero Design"} onBack={onBack} />
      <div className="hero_menu_customise_store-content-container">
        <div className="hero_menu_customise_store-content-subcontainer">
          <div className="hero_menu_customise_store-link-wrapper">
            <span
              className={activeMenu === "indexMenu" ? activeClass : " "}
              onClick={() => dispatch(setActiveMenu("headlineMenu"))}
            >
              Headline
            </span>
          </div>
          <div
            className="hero_menu_customise_store-link-wrapper"
            onClick={() => dispatch(setActiveMenu("descriptionMenu"))}
          >
            <span>Paragraph</span>
          </div>
          <div
            className="hero_menu_customise_store-link-wrapper"
            onClick={() => dispatch(setActiveMenu("uploadImageMenu"))}
          >
            <span>Background Image</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeroMenuCustomiseStore