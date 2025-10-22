import React, {useState} from 'react'
import "./CardPayment.css"
import {  CardNumberElement, CardExpiryElement, CardCvcElement , useStripe, useElements } from "@stripe/react-stripe-js";




const CardPayment: React.FC = () => {

  const stripe = useStripe();
  const elements = useElements();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);


  const handlePayment = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    setSuccessMessage(null);

    if (!stripe || !elements) {
      setError("Stripe has not loaded yet. Please try again later.");
      return;
    }

    setLoading(true);

    try {
      // Retrieve the card details
      const cardElement = elements.getElement(CardNumberElement);

      if (!cardElement) {
        setError("Unable to retrieve card details. Please try again.");
        setLoading(false);
        return;
      }

      // Create a payment method
      const { error, paymentMethod } = await stripe.createPaymentMethod({
        type: "card",
        card: cardElement,
      });

      if (error) {
        setError(
          error.message || "An error occurred while processing your payment."
        );
        setLoading(false);
        return;
      }




      if(paymentMethod){
        console.log(paymentMethod);
        setLoading(false);

      }

      return

      // Send paymentMethod.id to the backend to handle the payment
      const response = await fetch("/api/payment", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ paymentMethodId: paymentMethod.id }),
      });

      const paymentResult = await response.json();

      if (paymentResult.error) {
        setError(paymentResult.error);
      } else {
        setSuccessMessage("Payment successful!");
      }
    } catch (err) {
      setError("An unexpected error occurred.");
      console.log(err);
    }

    setLoading(false);
  };



  return (
    <div>
      <form onSubmit={handlePayment} className="cardpayment-form">
        <div className="cardpayment-form-input-group">
          
            <label>Enter your card details</label>
          
          {/* <div> */}
            <input type="text" placeholder="Name on card" className='cardpayment-nameoncard-input' />
          {/* </div> */}
        </div>
        <div className="cardpayment-form-input-group cardpayment-form-input-double-group">
          <div className="cardpayment-form-input-subgroup">
            <label>Card CVC</label>
            <CardCvcElement className="stripe-input" />
          </div>
          <div className="cardpayment-form-input-subgroup">
            <label>Card Expiry</label>
            <CardExpiryElement className="stripe-input" />
          </div>
        </div>

        <div className="cardpayment-form-input-group">
          <label>Card Number</label>
          <CardNumberElement className="stripe-input" />
        </div>

        {error && <div className="error">{error}</div>}
        {successMessage && <div className="success">{successMessage}</div>}

        <button type="submit" className='cardpayment-form-pay-button' disabled={!stripe || loading}>
          {loading ? "Processing..." : "Make Payment"}
        </button>
      </form>
    </div>
  );
}

export default CardPayment