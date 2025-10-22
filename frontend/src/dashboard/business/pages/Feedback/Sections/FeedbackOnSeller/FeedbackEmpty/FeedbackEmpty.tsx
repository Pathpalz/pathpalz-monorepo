import "./FeedbackEmpty.css";
import emptyVector from "@/assets/icons/Vector.png";
function FeedbackEmpty() {
	return (
		<div className="business-feedback-empty">
			<div className="business-feedback-empty__img-section">
				<img
					src={emptyVector}
					alt=""
          className="business-feedback-empty__img"
				/>
			</div>
			<div className="business-feedback-empty__text-section">No Feedback has been created</div>
		</div>
	);
}

export default FeedbackEmpty;
