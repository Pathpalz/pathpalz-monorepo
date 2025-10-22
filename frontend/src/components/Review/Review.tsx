import { reviewType } from "@/interfaces/review";
import Rating from "@/components/Rating/Rating";

function Review({ review }: { review: reviewType }) {
	return (
		<div className="product-details__reviews-section">
			<div className="product-details__reviews-acroymn">
				<span className="product-details__reviews--color">{`${
					review?.user?.first_name
						? review.user.first_name[0].toUpperCase()
						: ""
				} ${
					review?.user?.last_name ? review.user.last_name[0].toUpperCase() : ""
				}`}</span>
			</div>
			<div className=" product-details__reviews-section-2">
				<div className="product-details__reviews-user-rating">
					<div>{`${review.user?.first_name ? review.user.first_name : ""} ${
						review.user?.last_name ? review.user.last_name : ""
					}`}</div>
					<div>
						<Rating number={Number(review.rating)} />
					</div>
				</div>
				<div className="product-details__reviews-comment">{review.message}</div>
			</div>
		</div>
	);
}

export default Review;
