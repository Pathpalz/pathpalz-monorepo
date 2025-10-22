import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { decodedAuthToken } from "@/store/helpers/authToken";
import Loader from "@/components/LazyLoader/LazyLoader";
import KYCReminderPage from "@/pages/KYCReminderPage/KYCReminderPage";
import { useGetUser } from "@/states/user";

const ProtectBusinessRoute = ({ children }: { children: React.ReactNode }) => {
  const { data: user, isLoading: loading } = useGetUser();

  const location = useLocation();

  if (loading) return <Loader />;

  const token = decodedAuthToken();
  if (token?.usertype === "business") {
    if (user?.status === "active") {
      if (
        user?.kyc?.status != "active" &&
        location.pathname != "/business/dashboard/update-profile"
      )
        return <KYCReminderPage />;
      if (
        user?.kyc?.status != "active" &&
        location.pathname == "/business/dashboard/update-profile"
      )
        return <>{children}</>;

      return <>{children}</>;
    }

    if (status === "inactive" || status === "suspended") {
      return <Navigate to="/account-suspended" replace />;
    }
  } else {
    return <Navigate to="/auth/login" replace />;
  }
};

export default ProtectBusinessRoute;
