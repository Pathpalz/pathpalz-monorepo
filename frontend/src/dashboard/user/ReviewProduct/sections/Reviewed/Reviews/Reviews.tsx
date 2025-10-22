import Rating from "@/components/Rating/Rating";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import { GetAllReviewsAction } from "@/store/slices/review";
import { correctImgPath } from "@/utils/correctImagePath";
import { useEffect, useState } from "react";
import { FaPen } from "react-icons/fa";
import EditReview from "./EditReview/EditReview";

function Reviews() {
  const dispatch = useAppDispatch();
  const allReviews = useAppSelector((store) => store.reviews.reviews);
  const { data, loading } = allReviews;
  const [selectedReview, setSelectedReview] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    dispatch(GetAllReviewsAction({}));
  }, []);

  return loading ? (
    <div>Loading...</div>
  ) : data.data.length === 0 ? (
    <div className="no-review">No reviews</div>
  ) : (
    data.data.map((item: any) => (
      <div className="reviewed-products">
        <div className="reviewed-products__info">
          <div className="reviewed-products__image">
            <img
              src={correctImgPath(item.product?.image[0]?.url)}
              alt=""
              className="reviewed-products__img"
            />
          </div>
          <div className="reviewed-products__details">
            <div className="reviewed-products__name">{item.product.name}</div>
            <div className="reviewed-products__color">
              Brand: {item.product.brand} / Size: {item.product.size}{" "}
            </div>
            <div className="reviewed-products__rating">
              <Rating number={item.rating} />{" "}
              <span className="reviewed-products__rating-text">
                {item.message}
              </span>{" "}
            </div>
            <span className="reviewed-products__size-type">True size</span>
          </div>
          <FaPen
            className="review_edit_icon"
            onClick={() => {
              setSelectedReview({ ...item, productSlug: item.product.slug });
              setIsOpen(true);
            }}
          />
        </div>
        <EditReview
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          review={selectedReview}
        />
      </div>
    ))
  );
}

export default Reviews;
