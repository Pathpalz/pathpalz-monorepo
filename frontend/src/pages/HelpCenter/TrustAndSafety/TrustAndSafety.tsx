
import Accordion from "../Component/Accordian/Accordian";
import "./TrustAndSafety.css";

const trustAndSafetyData = [
  {
    question: "How does Martzync protect buyers and sellers?",
    answer:
      "Martzync ensures security through secure payment processing, buyer protection for refunds or returns, and secure communication channels for transactions.",
  },
  {
    question: "What is Buyer Protection?",
    answer:
      "Buyer Protection guarantees a refund if your item doesn't arrive, is damaged, or doesn't match the description.",
  },
  {
    question: "How do you verify sellers?",
    answer:
      "Sellers are verified during the account creation process and must comply with Martzync's terms of service and KYC checks to ensure legitimacy.",
  },
  {
    question: "What should I do if I have an issue with a seller?",
    answer:
      "If you have any concerns, contact Martzync support. We'll mediate between you and the seller to resolve the issue promptly.",
  },
  {
    question: "How do I report suspicious activity?",
    answer:
      "If you encounter suspicious activity or fraud, please report it directly to Martzync support using our dedicated reporting system.",
  },
  {
    question: "Is my personal information safe on Martzync?",
    answer:
      "Yes, we use encryption and secure servers to protect all personal and payment information.",
  },
];


function TrustAndSafety() {

  return (
    <Accordion items={trustAndSafetyData} title="Trust & Safety on Martzync" />
  );
}

export default TrustAndSafety;
