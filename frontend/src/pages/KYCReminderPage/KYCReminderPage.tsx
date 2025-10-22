// src/components/KYCReminderPage.tsx
import React from 'react';
import { RiCheckLine } from 'react-icons/ri';
import './KYCReminderPage.css';
import { useLocation, useNavigate } from 'react-router-dom';

const KYCReminderPage: React.FC = () => {
  const navigate = useNavigate();

  const handleProceed = () => {
    navigate('/business/dashboard/update-profile'); // or navigate using a router hook
  };

  return (
    <div className="kyc-container">
      <div className="kyc-card">
        <div className="kyc-icon-wrapper">
          <RiCheckLine className="kyc-icon" />
        </div>
        <h1 className="kyc-title">Complete Your KYC</h1>
        <p className="kyc-message">
          To continue using your account and access all features, we require you to complete your KYC (Know Your Customer) verification.
        </p>
        <button className="kyc-button" onClick={handleProceed}>
          Proceed to KYC
        </button>
      </div>
    </div>
  );
};

export default KYCReminderPage;
