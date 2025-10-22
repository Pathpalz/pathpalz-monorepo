import Accordion from "../Component/Accordian/Accordian";
import "./Selling.css";

const onboardingSteps = [
  {
    question: "How do I create a business account?",
    answer:
      "Sign up as a business or seller by providing your email, phone number, and password. Then, complete your KYC by uploading the required documents and filling in the necessary information. After a verification period of 48 hours, your account will be ready for selling.",
  },
  {
    question: "How do I set up my storefront?",
    answer:
      "Complete the storefront form by entering your store name, location, and description. You can also upload your store theme, images, and customise the font to give your store a unique look.",
  },
  {
    question: "How do I add my first product?",
    answer:
      "Navigate to the 'products' tab on the seller’s dashboard, click on the create product button and fill the available form with product name, price, description, category and upload different product images. Choose location (global or local) and then save.",
  },
  {
    question: "How do I set prices and apply discounts?",
    answer:
      "To apply a discount to your product, use the 'compare price' field available when creating your product. This will display the original price with a strikethrough (e.g., £29.00) to show the discount.",
  },
  {
    question: "How do I link a product to a store?",
    answer:
      "After creating your product, use the 'link store' dropdown option next to the product information to link the product to the appropriate store you’ve created. This will display the product on the storefront website page.",
  },
  {
    question: "How do I create an item for bidding?",
    answer:
      "Just like creating a product, select the 'bidding' option on the seller’s dashboard and complete the required information about the bid item.",
  },
  {
    question: "How do I create a digital business card?",
    answer:
      "Generate your first digital business card for free. It is customizable and shareable with your customers. Customizations for other businesses or stores will require a small payment.",
  },
  {
    question: "How do I manage product orders?",
    answer:
      "When your product is ordered, you will receive a notification which you must either accept or reject. If accepted, fulfill the order and update it with delivery details. If rejected, provide a reason.",
  },
  {
    question: "When do I receive payment for orders?",
    answer:
      "You receive payment 5 days after delivery to give the buyer time to provide feedback. If no feedback is given within this period, your payment will be released automatically.",
  },
  {
    question: "How do I provide feedback or raise a complaint?",
    answer:
      "As a seller, you can provide feedback or raise a complaint to the admin, and it will be addressed as soon as possible.",
  },
];

function Selling() {

  return (
    <Accordion items={onboardingSteps} title="Selling on Martzync" />
  );
}

export default Selling;
