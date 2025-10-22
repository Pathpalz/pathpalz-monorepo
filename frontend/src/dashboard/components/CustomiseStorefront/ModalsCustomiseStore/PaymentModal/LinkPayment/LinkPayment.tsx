import React from 'react'
import "./LinkPayment.css"

const LinkPayment: React.FC = () => {
  return (
    <div>
      <form className="link-payment">
        <p>Payment by stripe</p>
        <div className="link-payment-input-group">
          <p>Confirm Email</p>
          <input type="text" placeholder="info@temaclothing.com" />
        </div>
        <div></div>
        
          <button
            type="submit"
            className="cardpayment-form-pay-button"
            disabled={false}
          >
            {false ? "Processing..." : "Email Payment Link"}
          </button>
        
      </form>
    </div>
  );
}

export default LinkPayment