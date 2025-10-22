import React from "react";
import Accordion from "../Component/Accordian/Accordian";
import ContactForm from "./Components/Form/Form";
import "./ContactUs.css";


const contactUsData = [
  {
    question: "How can I get in touch with Martzync support?",
    answer: "You can contact us via email at support@martzync.com or through our in-app live chat for immediate assistance."
  },
  {
    question: "What are your support hours?",
    answer: "Our support team is available Monday to Friday from 9:00 AM to 6:00 PM (GMT)."
  },
  {
    question: "Can I speak with someone directly?",
    answer: "For urgent issues, you can request a callback via our live chat or by emailing us your phone number, and we will get in touch with you."
  },
  {
    question: "Do you have a FAQ or knowledge base?",
    answer: "Yes! You can find answers to common questions in our Help Centre or by browsing our FAQs section."
  },
  {
    question: "Contact Us Form",
    answer: <ContactForm />
  }
];

const ContactUs: React.FC = () => {
  return <Accordion items={contactUsData} title="Contact Martzync" />;
};

export default ContactUs;
