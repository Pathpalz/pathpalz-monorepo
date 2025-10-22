import { getToken } from "@/store/helpers/authToken";
import { useAppDispatch } from "@/store/hook";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const useAuthRedirect = (callback: any, value: any) => {
	const navigate = useNavigate();
	const dispatch = useAppDispatch();

	useEffect(() => {
		const token = getToken("authtoken");
		console.log(callback, "callback");
		console.log(value, "value");
		if (!token) {
			navigate("/auth/login"); // Redirect to login if token doesn't exist
		} else if (callback) {
			if (value) {
				dispatch(callback(value));
			} else {
				dispatch(callback());
			} // Execute the provided function if token exists
		}
	}, [getToken, navigate, callback, dispatch, value]);
};

export default useAuthRedirect;
