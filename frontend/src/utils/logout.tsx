import { removeAuthToken } from "@/store/helpers/authToken";

export const Logout = () => {
	removeAuthToken("authToken");
	removeAuthToken("refreshToken");
	window.location.reload();
};
