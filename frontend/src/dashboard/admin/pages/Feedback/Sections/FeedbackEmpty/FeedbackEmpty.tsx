import { useAppSelector } from "@/store/hook";
import "./FeedbackEmpty.css";
import emptyVector from "@/assets/icons/Vector.png";
function FeedbackEmpty() {
	const feedbackStore = useAppSelector((store) => store.adminFeedback_Review);
	return (
		<div className="business-feedback-empty">
			<div className="business-feedback-empty__img-section">
				<img
					src={emptyVector}
					alt=""
					className="business-feedback-empty__img"
				/>
			</div>
			<div className="business-feedback-empty__text-section">
				{feedbackStore.allFeedbacks.loading
					? "loading..."
					: "No Feedback has been created"}
			</div>
		</div>
	);
}

export default FeedbackEmpty;
