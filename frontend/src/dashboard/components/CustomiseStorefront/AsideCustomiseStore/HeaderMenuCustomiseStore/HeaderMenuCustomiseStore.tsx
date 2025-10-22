import "./HeaderMenuCustomiseStore.css";
import MenuHeaderCustomiseStore from "../MenuHeaderCustomiseStore/MenuHeaderCustomiseStore";
import {
  useAppDispatch,
  useAppSelector
} from "@/store/hook";
import {
  // setActiveMenu,
  // setActiveContent,
  setHeaderText,
  goBack,
  updateUIField,
} from "@/store/slices/customisestore";
import TextEditorCustomiseStore from "../TextEditorCustomiseStore/TextEditorCustomiseStore";

const HeaderMenuCustomiseStore: React.FC = () => {


  const dispatch = useAppDispatch();


  const onBack = () => {
    dispatch(goBack()); // Go back to the previous menu
  };


  const { text } = useAppSelector(
    (state) => state.customiseStore.views.headerDesign
  );


  const handleTextChange = (value: string) => {
    dispatch(updateUIField({ section: "headerDesign", field: "text", value }));
  };





  return (
    <div>
      <MenuHeaderCustomiseStore title={"Header Design"} onBack={onBack} />

      <div className="header_menu_customise_store-content">
        <p>Store Name</p>
        <div>
          <TextEditorCustomiseStore text={text} handleTextChange={handleTextChange}/>
        </div>

      </div>
    </div>
  );
}

export default HeaderMenuCustomiseStore