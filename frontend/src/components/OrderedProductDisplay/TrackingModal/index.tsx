import React from "react";
import Modal from "react-modal";
import "./OrderTrackingModal.css";
import { AiOutlineCheck } from "react-icons/ai";
import { FaCircle } from "react-icons/fa";

Modal.setAppElement("#root");

interface Step {
  label: string;
  date?: string;
  time?: string;
  icon: React.ReactNode;
  completed: boolean;
}

interface OrderTrackingModalProps {
  isOpen: boolean;
  onClose: () => void;
  orderNumber: string;
  steps: Step[];
}

const OrderTrackingModal: React.FC<OrderTrackingModalProps> = ({
  isOpen,
  onClose,
  orderNumber,
  steps,
}) => {
  return isOpen ? (
    <div className="tracking-modal-overlay">
      <div className="tracking-modal">
        <h2 className="tracking-title">Order Tracking</h2>
        <p className="tracking-order-number">Order Number: {orderNumber}</p>

        <div className="tracking-steps">
          {steps.map((step, index) => (
            <div className="tracking-step" key={index}>
              <div className="tracking-check">{step.icon}</div>
              <div
                className={`tracking-icon ${step.completed ? "completed" : ""}`}
              >
                {step.completed ? <AiOutlineCheck /> : <FaCircle />}
              </div>
              <div className="tracking-label">{step.label}</div>
              {step.date && (
                <div className="tracking-date">
                  {step.date} <br /> {step.time}
                </div>
              )}
              {index < steps.length - 1 && (
                <div
                  className={`tracking-line ${
                    steps[index + 1].completed ? "completed" : ""
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        <button className="tracking-close-btn" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  ) : null;
};

export default OrderTrackingModal;
