import { getToken } from "@/store/helpers/authToken";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";


const useAuthRedirect = () => {
	const navigate = useNavigate();
  const dispatch = useDispatch()
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	const checkAuthAndRedirect = (callback: any, value: any) => {
		const token = getToken("authtoken");

		if (!token) {
			navigate("/login"); // Redirect to login if token doesn't exist
		} else if (callback) {
			if (value) {
				dispatch(callback(value));
			} else {
				dispatch(callback());
			} // Execute the provided function if token exists
		}
	};

	return checkAuthAndRedirect;
};

export default useAuthRedirect;
