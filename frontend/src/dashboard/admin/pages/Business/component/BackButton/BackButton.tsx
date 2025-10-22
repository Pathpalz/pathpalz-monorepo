import "./BackButton.css"
import { useAppDispatch, useAppSelector } from "@/store/hook";


const BackButton = () => {
  const dispatch = useAppDispatch();
  const history = useSelector((state) => state.yourReducer.history);
  const adminBusiness = useAppSelector((store) => store.adminBusiness);

  

  const handleGoBack = () => {
    if (history.length > 0) {
      dispatch({ type: "yourReducer/goBack" });
    }
  };

  if (history.length === 0) return null; // Don't render the button if history is empty

  return (
    <button onClick={handleGoBack} className={`back-button`}>
      ← Back
    </button>
  );
};

export default BackButton;
