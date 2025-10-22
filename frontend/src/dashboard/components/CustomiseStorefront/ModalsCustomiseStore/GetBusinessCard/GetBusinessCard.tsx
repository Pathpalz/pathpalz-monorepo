import illustration from "@/assets/images/Group 1508.png";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import { saveToLocalStorage } from "@/utils/localStorageHandler";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./GetBusinessCard.css";
function GetBusinessCard({
	proceed,
setNewCardTracker
}: {
	proceed: (param: boolean) => void;
	setNewCardTracker: (param: boolean) => void;

}) {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const businessCards = useAppSelector(
    (state) => state.customiseStore.allBusinessCard
  );

	const Proceed = () => {
		proceed(true);
		setNewCardTracker(true);
		saveToLocalStorage("user-create-business_card", true);
	};
  useEffect(() => {
    
  
    // dispatch(AllBusinessCardDataAction())
    return () => {
      
    }
  }, [dispatch])
  


	return (
		<div>
			<div className="business-business-card-into__cover-image"></div>
			<div className="business-business-card-into__intro-section">
				<div className="business-business-card-into__catchPhrase">
					Stand out and make lasting impressions with a customisable digital
					business card on Martzync
				</div>
				<div className="business-business-card-into__intro-image">
					<img
						src={illustration}
						alt=""
					/>
				</div>
        {/* <AsynButton */}
				<button
					className="business-business-card-into__intro-button"
					onClick={Proceed}
				>
					{" "}
					Get a Business Card
				</button>
			</div>
		</div>
	);
}

export default GetBusinessCard;
