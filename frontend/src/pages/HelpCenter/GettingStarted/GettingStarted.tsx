import Accordion from "../Component/Accordian/Accordian";
import "./GettingStarted.css";

const GettingStartedData = [
  {
    question: "Selling Step-by-Step",
    answer:
      "Set up your Martzync storefront, list your products, create and customise a store, link products to store and start selling to a global audience. We'll guide you through the entire process, from setting up your store to managing your orders. Learn more",
  },
  {
    question: "What You Can Sell on Martzync",
    answer:
      "Martzync supports a wide range of products, from electronics to fashion, home goods, and more. Whether you're a small business, independent seller, or an enterprise, you can sell products that fit your niche.",
  },
  {
    question: "How Shipping Works",
    answer:
      "Step into the buyer's journey! Discover how to browse products, place bids, make purchases, and track your order. Martzync's easy-to-use interface ensures a smooth buying experience. Learn more",
  },
  {
    question: "Can I Generate Analytics on Martzync?",
    answer:
      "Yes, Martzync offers comprehensive analytics tools that allow you to track your store's performance. As a seller, you can access detailed reports on: sales data & product performance. ",
  },
  {
    question: "Buying Step-by-Step",
    answer:
      "Step into the buyer's journey! Discover how to browse products, place bids, make purchases, and track your order. Martzync's easy-to-use interface ensures a smooth buying experience. Learn more",
  },
  {
    question: "Buyer Protection",
    answer:
      "We offer buyer protection to ensure a safe and secure shopping experience. If there's an issue with your purchase, we've got you covered.",
  },
  {
    question: "Inviting Your Friends to Martzync",
    answer:
      "Share Martzync with your network! Invite your friends to join Martzync and earn rewards when they sign up and start shopping or selling. Share your referral link easily via email or social media.",
  },
];

function GettingStarted() {

  return (
    <Accordion items={GettingStartedData} title="Getting Started on Martzync" />
  );
}

export default GettingStarted;
