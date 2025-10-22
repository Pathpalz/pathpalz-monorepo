import { IoMdCheckmarkCircle } from "react-icons/io";
import { NavLink, useLocation } from "react-router-dom";
import { useEffect } from "react";
import toast from "react-hot-toast";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import { LoadBusinessCardTransaction } from "@/store/slices/payment";
import { DotLoader } from "react-spinners";
import "./BusinessCardPaySucessful.css";

function BusinessCardPaySucessful() {
  const urlLocation = useLocation();
  const dispatch = useAppDispatch();
  const singleTransactionStore = useAppSelector(
    (store) => store.payment.singleBusinessCardTransactionReference
  );

  useEffect(() => {
    const queryParams = new URLSearchParams(urlLocation.search);
    const storeId = queryParams.get("storeId");
    const trxref = queryParams.get("trxref");
    if (!storeId || !trxref) {
      toast.error("Order slug or Transaction reference is missing");
      return;
    }
    dispatch(LoadBusinessCardTransaction(storeId, trxref));
  }, [urlLocation.search, dispatch]);

  return (
    <div className="payment-success">
      <div className="payment-success_sub-container">
        {singleTransactionStore.loading ? (
          <div className=" site-loading">
            <DotLoader size={30} color="var(--mid_dark-gray)" />
          </div>
        ) : (
          <>
            <div className="payment-success__message">
              Your payment for business card is successful
              <br />
            </div>
            <div></div>
            <div className="payment-success__icon">
              <IoMdCheckmarkCircle />
            </div>
            {/* <div className="payment-success__order-number">
            Your order number is{" "}
            <span className="payment-success__order-id">{singleTransactionStore?.data?.}</span>
          </div> */}
            <div className="payment-success__actions">
              <NavLink
                to="/business/dashboard/business-card"
                className="payment-success__button payment-success__button--primary"
              >
                <button>Continue</button>
              </NavLink>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default BusinessCardPaySucessful;
