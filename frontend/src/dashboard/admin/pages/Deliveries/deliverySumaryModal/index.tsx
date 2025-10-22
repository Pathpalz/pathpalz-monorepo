import React from "react";
import "./deliverySumaryModal.css";

interface Evidence {
  id: number;
  label: string;
  url: string;
}

interface DeliverySummaryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const dispatchEvidence: Evidence[] = [
  { id: 1, label: "Image 1", url: "#" },
  { id: 2, label: "Image 2", url: "#" },
  { id: 3, label: "Image 3", url: "#" },
];

const deliveryEvidence: Evidence[] = [
  { id: 1, label: "Image 1", url: "#" },
  { id: 2, label: "Image 2", url: "#" },
  { id: 3, label: "Image 3", url: "#" },
];

const DeliverySummaryModal: React.FC<DeliverySummaryModalProps> = ({
  isOpen,
  onClose,
}) => {
  return (
    <div className={`modal-overlay ${isOpen ? "show" : ""}`}>
      <div className="close-section" onClick={onClose} />
      <div className={`modal-content ${isOpen ? "slide-in" : "slide-out"}`}>
        <h3 className="modal-title">Delivery Summary</h3>
        <hr />

        <div className="modal-background">
          <div className="modal-row">
            <span>Vehicle Number</span>
            <span>VLY1234567</span>
          </div>
          <hr />

          <div className="modal-row">
            <span>Delivery Amount</span>
            <span>£2,500</span>
          </div>
          <hr />

          <div className="modal-row">
            <span>Order Amount</span>
            <span>£50,000</span>
          </div>
          <hr />

          <div className="modal-row">
            <span>Delivery Information</span>
            <span className="info-text">
              This product was delivered using GIG
            </span>
          </div>

          <hr />
          <div className="sub-head">Evidence(s) of dispatch</div>
          <ul>
            {dispatchEvidence.map((e) => (
              <li key={e.id}>
                {e.label}{" "}
                <a href={e.url} className="view-link">
                  View
                </a>
              </li>
            ))}
          </ul>

          <hr />
          <div className="sub-head">Evidence(s) of delivery</div>
          <ul>
            {deliveryEvidence.map((e) => (
              <li key={e.id}>
                {e.label}{" "}
                <a href={e.url} className="view-link">
                  View
                </a>
              </li>
            ))}
          </ul>

          <div className="modal-footer">
            <button className="close-btn" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeliverySummaryModal;
