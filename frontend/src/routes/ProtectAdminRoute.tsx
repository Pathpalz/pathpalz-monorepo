import React from "react";
import { Navigate } from "react-router-dom";
import { decodedAuthToken } from "@/store/helpers/authToken";


const ProtectAdminRoute = ({
	children: children,
}: {
	children: React.ReactNode;
}) => {


	return decodedAuthToken()?.usertype === "platform" ? (
		<div>{children}</div>
	) : (
		<Navigate
			to="/auth/login"
			replace
		/>
	);
};

export default ProtectAdminRoute;
