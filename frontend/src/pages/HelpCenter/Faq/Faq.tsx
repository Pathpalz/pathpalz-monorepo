import Accordion from "../Component/Accordian/Accordian";
import "./Faq.css";

const faqs = [
  {
    question: "What is Martzync?",
    answer:
      "Martzync is an eCommerce platform that provides businesses with the tools to set up an online storefront, engage in bidding, and offer gift cards to their customers. Our platform allows businesses to sell products, manage their online store, and leverage a competitive bidding system to enhance customer engagement.",
  },
  {
    question: "How do I create my storefront on Martzync?",
    answer:
      "To create your storefront, simply sign up for an account, fill in your business details, and customize your store by adding products, setting up your branding, and choosing your preferred layout. Once your storefront is live, you can start selling and engaging with customers right away!",
  },
  {
    question: "How do gift cards work on Martzync?",
    answer:
      "Customers can purchase gift cards for themselves or send to friends, family and loved ones, which can then be used as payment for products within the platform.",
  },
  {
    question: "Do I need any special skills to use Martzync?",
    answer:
      "Not at all! Martzync is designed to be user-friendly and requires no coding skills. Our intuitive interface allows anyone to set up and manage their store, products, and bids with ease. We also provide resources and customer support if you need any assistance.",
  },
  {
    question: "How does bidding work on Martzync?",
    answer:
      "The bidding feature allows buyers to place bids on products they are interested in. Sellers can list their products for bidding, and buyers can compete by placing bids. The highest bid at the end of the bidding period wins the product. This feature helps increase engagement and excitement around products.",
  },
];

function Faq() {

  return (
    <Accordion items={faqs} title="FAQs for Martzync" />
  );
}

export default Faq;
