
import Accordion from "../Component/Accordian/Accordian";
import "./ReturnAndRefund.css";

const returnAndRefundData = [
  {
    question: "How do I return an item?",
    answer: "To return an item, contact the seller within 7 days of receiving it. Discuss the return process and follow the seller's return policy for further instructions."
  },
  {
    question: "How do I request a refund?",
    answer: "If your item is damaged, not as described, or hasn’t been delivered, contact Martzync support with your order number and photos of the issue. We will assist you with a refund process."
  },
  {
    question: "What is the return policy?",
    answer: "Each seller has their own return policy. Be sure to review the seller’s policy before making a purchase. If no policy is stated, Martzync’s standard return and refund process applies."
  },
  {
    question: "How long do I have to return an item?",
    answer: "You have 7 days from the date you receive your item to initiate a return. After this period, returns may not be accepted."
  },
  {
    question: "How are refunds processed?",
    answer: "Refunds are processed after the seller accepts the return request. You’ll be refunded via the original payment method once the return is confirmed."
  },
  {
    question: "Can I return an item if I used a gift card?",
    answer: "Yes, if you used a gift card for payment, the refund will be issued to your Martzync account balance or as a new gift card, depending on the seller's policy."
  }
];


function ReturnAndRefund() {

  return (
    <Accordion items={returnAndRefundData} title="Return & Refund on Martzync" />
  );
}

export default ReturnAndRefund;
