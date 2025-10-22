import { useAppDispatch, useAppSelector } from "@/store/hook";
import { GetPendingReviewsAction } from "@/store/slices/review";
import { useEffect } from "react";

function AwaitingReviews() {
  const dispatch = useAppDispatch();
  const pendingReviews = useAppSelector(
    (store) => store.reviews.pendingReviews
  );
  const { data, loading } = pendingReviews;

  useEffect(() => {
    dispatch(GetPendingReviewsAction({}));
  }, []);

  return loading ? (
    <div>Loading...</div>
  ) : data.data.length === 0 ? (
    <div className="no-review">No product awaiting your review</div>
  ) : (
    data.data.map((item: any) => (
      <div className="awaiting-review">
        <div className="awaiting-review__info">
          <div className="awaiting-review__image">
            <img src={""} alt="" className="awaiting-review__img" />
          </div>
          <div className="awaiting-review__details">
            <div className="awaiting-review__name">
              Shein 2 Pack Shirt for Woman
            </div>
            <div className="awaiting-review__color">
              Colour: Orange & Black{" "}
            </div>
            <div className="awaiting-review__quantity">Qty: 1 </div>
            <div className="awaiting-review__size">Size: M</div>
          </div>
        </div>
        <div className="awaiting-review__action">
          <button className="awaiting-review__button">Review product</button>
        </div>
      </div>
    ))
  );
}

export default AwaitingReviews;
