import { IoMdCloseCircle } from "react-icons/io";
import "./PaymentFailed.css";
import { NavLink } from "react-router-dom";

function PaymentFailed() {
  return (
    <div className="payment-failed">

      <div className="payment-failed__sub-container">
        <div className="payment-failed__message">
          Your payment   failed
        </div>
        <div className="payment-failed__icon">
          <IoMdCloseCircle />
        </div>
        {/* <div className="payment-failed__order-number">
        Your order number is <span className="payment-failed__order-id">Ply123456</span>
      </div> */}
        <div className="payment-failed__actions">
          <button className="payment-failed__button payment-failed__button--retry">
            Try again
          </button>
          <NavLink to="/cart">
            <button className="payment-failed__button payment-failed__button--contact">
              back to cart
            </button>
          </NavLink>
        </div>
      </div>
    </div>
  );
}

export default PaymentFailed;
