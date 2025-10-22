import React from "react";
import { Navigate } from "react-router-dom";
import Loader from "@/components/LazyLoader/LazyLoader";
import { useGetUser, useUser } from "@/states/user";

const ProtectUserRoute = ({
  children: children,
}: {
  children: React.ReactNode;
}) => {
  const { data: user, isLoading: loading } = useGetUser();
  const usertype = useUser((state) => state.type);

  if (loading) return <Loader />;

  if (usertype === "user" && user?.status === "active") {
    return <>{children}</>;
  }

  if (usertype === "user" && user?.status !== "active") {
    return <Navigate to="/account-suspended" replace />;
  }

  return <Navigate to="/auth/login" replace />;
};

export default ProtectUserRoute;
