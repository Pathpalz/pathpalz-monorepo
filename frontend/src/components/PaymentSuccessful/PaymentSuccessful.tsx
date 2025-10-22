import { IoMdCheckmarkCircle } from "react-icons/io";
import { NavLink, useLocation } from "react-router-dom";
import "./PaymentSuccessful.css";
import { useEffect } from "react";
import toast from "react-hot-toast";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import { LoadOrderTransaction } from "@/store/slices/payment";
import { getCurrencySymbolByCountryCode } from "@/utils/currency";
import { MoneyFormat } from "@/utils/oraganiseDigit";
import { DotLoader } from "react-spinners";

function PaymentSuccessful() {
  const urlLocation = useLocation();
  const dispatch = useAppDispatch();
  const singleTransactionStore = useAppSelector(
    (store) => store.payment.singleTransactionReference
  );

  useEffect(() => {
    const queryParams = new URLSearchParams(urlLocation.search);
    const orderSlug = queryParams.get("orderSlug");
    const trxref = queryParams.get("trxref");
    if (!orderSlug || !trxref) {
      toast.error("Order slug or Transaction reference is missing");
      return;
    }
    dispatch(LoadOrderTransaction(orderSlug, trxref));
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
              Your payment of{" "}
              <span className="payment-success__message-amount">
                {getCurrencySymbolByCountryCode(
                  singleTransactionStore?.data?.currency
                ) +
                  MoneyFormat(
                    singleTransactionStore.data.total_price +
                      singleTransactionStore.data.vat_amount
                  )}
              </span>{" "}
              is successful
              <br />
            </div>
            <div></div>
            <div className="payment-success__icon">
              <IoMdCheckmarkCircle />
            </div>
            <div className="payment-success__order-number">
              Your order number is{" "}
              <span className="payment-success__order-id">
                {singleTransactionStore?.data?.order_number}
              </span>
            </div>
            <div className="payment-success__actions">
              <NavLink
                to="/"
                replace
                className="payment-success__button payment-success__button--primary"
              >
                <button>Continue shopping</button>
              </NavLink>
              <NavLink
                replace
                to={`/orders?orderSlug=${singleTransactionStore?.data?.slug}`}
                className="payment-success__button payment-success__button--secondary"
              >
                <button>Click here to track your order</button>
              </NavLink>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default PaymentSuccessful;
