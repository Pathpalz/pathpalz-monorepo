import logo from "@/assets/images/logo.png";
import PaymentFailed from "@/components/PaymentFailed/PaymentFailed";
import PaymentSuccessful from "@/components/PaymentSuccessful/PaymentSuccessful";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./PaymentNotification.css";
function PaymentNotification() {
  const location = useLocation();
  const [transactionState, setTransactionState] = useState("");
  const navigate = useNavigate();
  const GoToHome = () => navigate("/", { replace: true });
  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const query = queryParams.get("transaction") || "";
    if (query) {
      setTransactionState(query);
    }
    return () => { };
  }, [location.search]);
  return (
    <div className="payment-notification">
      <div className="payment-notification__header">
        <img src={logo} alt="" onClick={GoToHome} />
        <span onClick={GoToHome}>

          Martzync
        </span>
      </div>
      {transactionState === "successful" && <PaymentSuccessful />}
      {transactionState === "failed" && <PaymentFailed />}
    </div>
  );
}

export default PaymentNotification;
