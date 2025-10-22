import React from "react";
import { Navigate } from "react-router-dom";
import { useGetUser } from "@/states/user";
import Loader from "@/components/LazyLoader/LazyLoader";

const ProtectedRoute = ({
  children: children,
}: {
  children: React.ReactNode;
}) => {
  const { data: user, isLoading } = useGetUser();
  if (isLoading) return <Loader />;
  return user ? <div>{children}</div> : <Navigate to="/auth/login" replace />;
};

export default ProtectedRoute;
