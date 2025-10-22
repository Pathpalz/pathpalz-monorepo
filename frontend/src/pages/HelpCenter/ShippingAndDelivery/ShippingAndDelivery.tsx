import Accordion from "../Component/Accordian/Accordian";
import "./ShippingAndDelivery.css";

const shippingAndDeliveryData = [
  {
    question: "How does shipping work on Martzync?",
    answer:
      "Shipping is managed by the seller, with options for:<br /><br />" +
      "<strong>Standard Shipping</strong>: Regular delivery.<br />" +
      "<strong>Express Shipping</strong>: Faster delivery with additional charges.<br />" +
      "<strong>Pick-Up</strong>: Available for local deliveries.<br /><br />" +
      "Tracking information is provided once shipped.",
  },
  {
    question: "Can I choose my delivery method?",
    answer:
      "Yes, you can select from the available shipping options during checkout, based on the seller's setup.",
  },
  {
    question: "How do I track my order?",
    answer:
      "After shipping, you’ll receive tracking information to check the order status via the Martzync app, your email, or the carrier’s website.",
  },
  {
    question: "Do I have to pay for shipping?",
    answer:
      "Shipping fees are set by the seller, depending on your location, the product, and the chosen shipping method. The cost will be shown at checkout.",
  },
  {
    question: "How long does delivery take?",
    answer:
      "<strong>Local Deliveries</strong>: 3–7 business days.<br />" +
      "<strong>International Deliveries</strong>: 7–14 business days.<br /><br />" +
      "Sellers provide estimated delivery times during checkout.",
  },
  {
    question: "What happens if my product is damaged during delivery?",
    answer:
      "Contact Martzync support within 7 days of receiving the damaged item for assistance, including replacements or refunds.",
  },
  {
    question: "Can I change my delivery address?",
    answer:
      "Address changes are possible within 24 hours of placing the order. After that, the address cannot be modified.",
  },
  {
    question: "Can I get free shipping?",
    answer:
      "Some sellers may offer free shipping. Look for offers or promotions on product pages.",
  },
  {
    question: "What if my order is delayed?",
    answer:
      "If your order is delayed, check the tracking information or contact Martzync support for assistance.",
  },
  {
    question: "Do sellers ship internationally?",
    answer:
      "Yes, many sellers offer international shipping. Costs and delivery times vary depending on location.",
  },
];


function ShippingAndDelivery() {

  return (
    <Accordion items={shippingAndDeliveryData} title="Shipping & Delivery on Martzync" />
  );
}

export default ShippingAndDelivery;
