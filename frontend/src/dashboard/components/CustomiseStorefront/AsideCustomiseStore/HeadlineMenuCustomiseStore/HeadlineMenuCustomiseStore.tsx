import MenuHeaderCustomiseStore from "../MenuHeaderCustomiseStore/MenuHeaderCustomiseStore";
import "./HeadlineMenuCustomiseStore.css";
import { useAppDispatch
  , useAppSelector
 } from "@/store/hook";
import {
  // setActiveMenu, setActiveContent,
  updateUIField,
  goBack,
} from "@/store/slices/customisestore";
import TextEditorCustomiseStore from "../TextEditorCustomiseStore/TextEditorCustomiseStore";



const HeadlineMenuCustomiseStore: React.FC = () => {

	const dispatch = useAppDispatch();


  const onBack = () => {
    dispatch(goBack()); // Go back to the previous menu
  };

   const { title } = useAppSelector(
     (state) => state.customiseStore.views.heroDesign
   );


   const handleTextChange = (value: string) => {
     dispatch(updateUIField({ section: "heroDesign", field: "title", value }));
   };

  return (
    <div className="headline_menu_customise_store">
      <header>
        <MenuHeaderCustomiseStore title={"Headline"} onBack={onBack} />
      </header>
      <div className="headline_menu_customise_store-content-container">
        <div className="headline_menu_customise_store-content-subcontainer">
          <div className="headline_menu_customise_store-top-content">
            <div>Headline</div>
            <div>
              <TextEditorCustomiseStore
                text={title}
                handleTextChange={handleTextChange}
              />
            </div>

            
          </div>
          <div className="headline_menu_customise_store-bottom-content">

          </div>
        </div>
      </div>
    </div>
  );
}

export default HeadlineMenuCustomiseStore