import Accordion from "../Component/Accordian/Accordian";
import "./Buying.css";

const buyingProcess = [
  {
    question: "How do I buy products on Martzync?",
    answer:
      "To buy products on Martzync:<br /><br />" +
      "<strong>Browse</strong>: Visit Martzync’s marketplace and filter by category, price, and location.<br />" +
      "<strong>Select</strong>: Choose the items you want to purchase and add them to your cart.<br />" +
      "<strong>Checkout</strong>: Go to your cart, review your items, and proceed to checkout.<br />" +
      "<strong>Payment</strong>: Enter your payment details and complete the transaction.<br />" +
      "<strong>Shipping</strong>: Your order will be shipped to the provided address. You’ll receive updates along the way.",
  },
  {
    question: "How do I make a payment?",
    answer:
      "Martzync supports multiple payment methods, including:<br /><br />" +
      "- <strong>Credit/Debit Cards</strong> (Visa, MasterCard, etc.)<br />" +
      "- <strong>Gift Cards</strong>: Use Martzync-issued gift cards during checkout.<br />" +
      "- <strong>Stripe</strong>: Secure payments via the Stripe gateway.<br />" +
      "- <strong>Klarna</strong>: Make installment payments.<br /><br />" +
      "Once payment is made, you’ll receive an order confirmation email with your transaction details.",
  },
  {
    question: "Can I change or cancel my order?",
    answer:
      "Orders can be modified or cancelled within 24 hours. After that, the order will be processed and cannot be changed. Contact support as soon as possible.",
  },
  {
    question: "How do I track my order?",
    answer:
      "Once shipped, you’ll receive tracking information. You can track your order via the delivery service or through your Martzync account.",
  },
  {
    question: "Can I buy internationally on Martzync?",
    answer:
      "Yes, Martzync supports international orders. Shipping costs and delivery times may vary depending on your location.",
  },
  {
    question: "What is buyer protection?",
    answer:
      "<strong>Secure Payments</strong>: Trusted payment gateways.<br />" +
      "<strong>Dispute Resolution</strong>: We assist with resolving issues between buyers and sellers.<br />" +
      "<strong>Refunds</strong>: Available if the item isn’t as described or doesn’t arrive.",
  },
  {
    question: "Can I leave a review for my purchase?",
    answer:
      "Yes, after delivery, you can leave a review and rate the seller and product.",
  },
  {
    question: "What if I receive a damaged or defective product?",
    answer:
      "Contact us within 7 days with your order number and photos. We’ll work with the seller for a refund or replacement.",
  },
  {
    question: "How do I use my Martzync Gift Card?",
    answer:
      "At checkout, select “Apply Gift Card” as the payment method, enter the code, and apply it to your order. Any remaining balance can be paid with another method.",
  },
  {
    question: "What should I do if I have issues during checkout?",
    answer:
      "Ensure:<br />" +
      "- Correct payment details.<br />" +
      "- Supported payment method.<br />" +
      "- Seller ships to your location.<br /><br />" +
      "If issues persist, contact Martzync support.",
  },
];


function Buying() {

  return (
    <Accordion items={buyingProcess} title="Buying on Martzync" />
  );
}

export default Buying;
