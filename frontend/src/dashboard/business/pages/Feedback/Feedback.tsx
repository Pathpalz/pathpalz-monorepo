import { useState } from "react";
import "./Feedback.css";
import FeedbackToAdminOverview from "./Sections/FeedbackOnSeller/FeedbackOnSeller";
import NewFeedbackMoodal from "./Components/NewFeedback/NewFeedback";

const BusinessFeedback = () => {
	const [createFeedback, setCreateFeedback] = useState(false);
const CreateFeedback = ()=>{
  setCreateFeedback(true)
}
	return (
		<section className="business-feedback-overview__section">
			<div className="business-feedback-overview__container">
				<div className="business-feedback-overview__subcontainer">
					<div className="business-feedback-overview__header">
						<div className="business-feedback-overview__text">Feedback</div>
						<div className="business-feedback-overview__text">
							<button className="business-feedback-overview__add-btn" onClick={CreateFeedback}>New Feedback</button>
						</div>
					</div>
					<div className="business-feedback-overview__table">
						<FeedbackToAdminOverview />
					</div>
				</div>
			</div>
			<NewFeedbackMoodal
				isOpen={createFeedback}
				close={setCreateFeedback}
			/>
		</section>
	);
};

export default BusinessFeedback;
