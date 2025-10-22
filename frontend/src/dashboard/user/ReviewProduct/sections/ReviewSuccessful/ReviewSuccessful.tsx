import { IoMdCheckmarkCircle } from "react-icons/io";
import "./ReviewSuccessful.css";

function ReviewSuccessful({
	setShowMenu,
}: {
	setShowMenu: (param: string) => void;
}) {
	return (
		<div className="review-successful__container">
			<div className="review-successful__icon">
				<IoMdCheckmarkCircle />
			</div>
			<div className="review-successful__text"> Reviewed Successfully</div>
			<div className="review-successful__review-others">
				click{" "}
				<span
					className="review-successful__click-here"
					onClick={() => setShowMenu("your-reviews")}
				>
					here
				</span>{" "}
				to review other item(s)
			</div>
		</div>
	);
}

export default ReviewSuccessful;
