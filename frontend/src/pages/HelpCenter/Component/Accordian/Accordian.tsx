import { useState } from "react";
import { FaAngleDown, FaAngleRight } from "react-icons/fa";
import "./Accordian.css"; // You can rename this to Accordion.css if needed

type FaqItem = {
  question: string;
  answer: string | React.ReactNode;
};

type AccordionProps = {
  title?: string;
  items: FaqItem[];

};

function Accordion({ title, items }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="help-center-accordian">
      {title && <div className="help-center-accordian__title">{title}</div>}
      <div className="help-center-accordian__list">
        {items.map((item, index) => (
          <div className="help-center-accordian__item" key={index}>
            <div className="help-center-accordian__question" onClick={() => toggleFaq(index)}>
              {item.question}
              <span className="help-center-accordian__icons">
                {openIndex === index ? (
                  <FaAngleDown className="help-center-accordian__icon" />
                ) : (
                  <FaAngleRight className="help-center-accordian__icon" />
                )}
              </span>
            </div>
            {openIndex === index && ((typeof item.answer === "string") ? (
              <div className="help-center-accordian__answer" dangerouslySetInnerHTML={{ __html: item.answer }}></div>
            ) : (
              <div className="help-center-accordian__answer">{item.answer}</div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Accordion;
