import thumbsup from "@/assets/dashboardscreen/storefront/dashboard_customisestorefront_thumbsup.png";
import { useState } from "react";
import { FaRegCopy } from "react-icons/fa";
import "./TransferPayment.css";

const TransferPayment: React.FC = () => {
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(text);
    setTimeout(() => setCopiedText(null), 2000); // Reset after 2 seconds
  };

  return (
    <div>
      <div className="customisestore-transfer-container">
        <div className="customisestore-transfer-subcontainer">
          <div className="customisestore-transfer-header">
            Transfer £1,020 to Martzync Escrow Checkout
          </div>
          <div className="customisestore-transfer-content">
            {/* Bank Name Section */}
            <div className="customisestore-transfer-infogroup">
              <div className="customisestore-transfer-infogroup-left">
                <div className="customisestore-transfer-infogroup-maintext">
                  Bank Name
                </div>
                <div className="customisestore-transfer-infogroup-subtext">
                  Martzync Azatme
                </div>
              </div>
            </div>

            {/* Account Number Section */}
            <div className="customisestore-transfer-infogroup">
              <div className="customisestore-transfer-infogroup-left">
                <div className="customisestore-transfer-infogroup-maintext">
                  Account Number
                </div>
                <div className="customisestore-transfer-infogroup-subtext">
                  1234567890
                </div>
              </div>
              <div className="customisestore-transfer-infogroup-right">
                {copiedText === "1234567890" ? (
                  <div className="copied-notification">Copied</div>
                ) : (
                  <div onClick={() => copyToClipboard("1234567890")}>
                    <FaRegCopy />
                  </div>
                )}
              </div>
            </div>

            {/* Amount Section */}
            <div className="customisestore-transfer-infogroup">
              <div className="customisestore-transfer-infogroup-left">
                <div className="customisestore-transfer-infogroup-maintext">
                  Amount
                </div>
                <div className="customisestore-transfer-infogroup-subtext">
                  1020
                </div>
              </div>
              <div className="customisestore-transfer-infogroup-right">
                {copiedText === "1020" ? (
                  <div className="copied-notification">Copied</div>
                ) : (
                  <div onClick={() => copyToClipboard("1020")}>
                    <FaRegCopy />
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="customisestore-transfer-footer">
            <div>Please close this page after transfer is completed</div>
            <img src={thumbsup} alt="" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransferPayment;
