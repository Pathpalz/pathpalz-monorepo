import Accordion from "../Component/Accordian/Accordian";
import "./PaymentAndWithdrawal.css";
const paymentAndWithdrawalData = [
  {
    question: "How do I make a payment?",
    answer:
      "Martzync accepts multiple payment methods, including credit/debit cards and gift cards. Simply enter your details at checkout, select a payment method, and confirm your purchase.",
  },
  {
    question: "How do I receive payments as a seller?",
    answer:
      "Sellers receive payments directly to their Martzync wallet after each sale. Payments are processed within 5–7 business days.",
  },
  {
    question: "How do I withdraw funds from my Martzync account?",
    answer:
      "To withdraw funds, go to your payment section and select the withdrawal option. Input your bank account details and the amount to withdraw.",
  },
  {
    question: "Are there any fees for payments or withdrawals?",
    answer:
      "Martzync may charge a small fee for withdrawals, depending on the method used. The fee will be displayed during the transaction.",
  },
  {
    question: "Can I change my payment method?",
    answer:
      "Yes, you can update your payment information anytime in your account settings or profile update under the bank tab.",
  },
  {
    question: "How do I check the status of my payment?",
    answer:
      "You can track the status of your payments and withdrawals under the 'Payment' section in your Martzync account.",
  },
  {
    question: "Is my payment secure?",
    answer:
      "Yes, Martzync uses secure payment gateways to ensure that all transactions are safe and protected.",
  },
];

function PaymentAndWithdrawal() {

  return (
    <Accordion items={paymentAndWithdrawalData} title="Payments & Withdrawals on Martzync" />
  );
}

export default PaymentAndWithdrawal;
