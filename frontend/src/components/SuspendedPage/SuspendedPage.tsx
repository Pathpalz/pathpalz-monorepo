// src/components/SuspendedPage.tsx
import React from "react";
import { MdReportProblem } from "react-icons/md";
import "./SuspendedPage.css";
import { useNavigate } from "react-router-dom";
import { useGetUser } from "@/states/user";

const SuspendedPage: React.FC = () => {
  const navigate = useNavigate();
  const { data: user } = useGetUser();

  return (
    <div className="suspended-container">
      <div className="suspended-card">
        <div className="suspended-icon-wrapper">
          <MdReportProblem className="suspended-icon" />
        </div>
        {user?.status === "inactive" ? (
          <>
            <h1 className="suspended-title">Account {status}</h1>
            <p className="suspended-message">
              Your account has been deactivated for violating our terms of
              service or due to unusual activity. If you believe this is a
              mistake, please contact our support team.
            </p>
          </>
        ) : (
          <>
            <h1 className="suspended-title">Account {status}</h1>
            <p className="suspended-message">
              Your account has been suspended for violating our terms of service
              or due to unusual activity. If you believe this is a mistake,
              please contact our support team.
            </p>
          </>
        )}

        <button
          className="suspended-button"
          onClick={() => navigate("/enquiry/help-center/contact")}
        >
          Contact Support
        </button>
      </div>
    </div>
  );
};

export default SuspendedPage;
