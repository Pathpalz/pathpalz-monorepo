import eye from "@/assets/icons/eye icon.png";
import illustration from "@/assets/images/image 91.png";
import { FormData } from "@/interfaces/auth";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import { AdminSignup } from "@/store/slices/auth";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { NavLink, useNavigate } from "react-router-dom";
import { DotLoader } from "react-spinners";
import AdminRegisteredsuccessfully from "../pop-ups/admin-registerd/adminRegistered";
import "./register.css";

const AdminRegister: React.FC = () => {
	const origin = window.location.origin;
	const service = origin.replace(/^https?:\/\/|\.com$/g, "");

	const dispatch = useAppDispatch();
	const navigate = useNavigate();

	const auth = useAppSelector((state) => state.auth);
	const isAuthError = auth.adminSignup?.errors?.errors;

	const [formData, setFormData] = useState<FormData>({
		service: service || "martzync",
		email: "",
		phone_number: "",
		usertype: "admin",
		password: "",
		password_confirmation: "",
	});

	const [showPassword, setShowPassword] = useState(false);
	const [isTermsAccepted, setIsTermsAccepted] = useState<true | false>(false);

	const togglePasswordVisibility = () => {
		setShowPassword((prev) => !prev);
	};

	const handleChange = (
		e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
	) => {
		const { id, value } = e.target;
		setFormData((prevData) => ({
			...prevData,
			[id]: value,
		}));
	};
	const checkTerms = (e: React.ChangeEvent<HTMLInputElement>) => {
		const { checked } = e.target;
		setIsTermsAccepted(checked);
	};

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();

		if (formData.password !== formData.password_confirmation) {
			toast.error("Passwords do not match");
			return;
		}

		dispatch(AdminSignup(formData));
	};

	useEffect(() => {
		let timeoutId: NodeJS.Timeout | undefined;

		if (auth.adminSignup.shouldRedirect) {
			timeoutId = setTimeout(() => {
				navigate("/auth/login");
			}, 2000);

			// Reset form data
			setFormData((values: FormData) => {
				return {
					...values,
					email: "",
					phone_number: "",
					usertype: "",
					password: "",
					password_confirmation: "",
				};
			});
		}

		// Cleanup function to avoid memory leaks
		return () => {
			if (timeoutId) clearTimeout(timeoutId);
		};
	}, [auth.adminSignup.shouldRedirect, navigate]);

	return (
		<div className="register">
			<div className="register__illustration">
				<img
					src={illustration}
					alt=""
				/>
			</div>
			<div className="register__form">
				<h2 className="register__title">Create Account</h2>
				<form
					className="register__form-fields"
					onSubmit={handleSubmit}
				>
					<div className="register__form-group">
						<label
							htmlFor="email"
							className="register__label"
						>
							Email
						</label>
						<input
							type="email"
							id="email"
							className="register__input"
							value={formData.email}
							onChange={handleChange}
							required
						/>
					</div>
					{isAuthError["email"]?.length > 0 &&
						isAuthError["email"].map((v: string,index) => (
							<p key={index} className="register_error">{v}</p>
						))}
					<div className="register__form-group">
						<label
							htmlFor="phone"
							className="register__label"
						>
							Phone Number
						</label>
						<input
							type="tel"
							id="phone_number"
							className="register__input"
							value={formData.phone_number}
							onChange={handleChange}
							required
						/>
					</div>
					{isAuthError["phone_number"]?.length > 0 &&
						isAuthError["phone_number"].map((v: string,index) => (
							<p className="register_error  " key={index}>{v}</p>
						))}
					<div className="register__form-group">
						<label
							htmlFor="usertype"
							className="register__label"
						>
							Usertype
						</label>
						<div className="register-position--relative">
							<select
								id="usertype"
								className="register__input register--muted"
							>
								<option value="">Martzync Admin</option>
							</select>
						</div>
					</div>
					{auth.signup?.errors?.errors["usertype"]?.length > 0 &&
						auth.signup.errors.errors["usertype"].map((v: string,index) => (
							<p className="register_error" key={index}>{v}</p>
						))}

					<div className="register__form-group">
						<label
							htmlFor="password"
							className="register__label"
						>
							Password
						</label>
						<div className="register-position--relative">
							<input
								type={showPassword ? "text" : "password"}
								id="password"
								className="register__input"
								value={formData.password}
								onChange={handleChange}
								required
							/>
							<div className="register-icon">
								<img
									src={eye}
									alt=""
									onClick={togglePasswordVisibility}
								/>
							</div>
						</div>
					</div>
					{isAuthError["password"]?.length > 0 &&
						isAuthError["password"].map((v: string,index) => (
							<p className="register_error" key={index}>{v}</p>
						))}
					<div className="register__form-group">
						<label
							htmlFor="confirmPassword"
							className="register__label"
						>
							Confirm Password
						</label>
						<div className="register-position--relative">
							<input
								type="password"
								id="password_confirmation"
								className="register__input"
								value={formData.password_confirmation}
								onChange={handleChange}
								required
							/>
							<div className="register-icon">
								<img
									src={eye}
									alt=""
								/>
							</div>
						</div>
					</div>
					{isAuthError["password_confirmation"]?.length > 0 &&
						isAuthError["password_confirmation"].map((v: string,index) => (
							<p className="register_error" key={index}>{v}</p>
						))}
					<div className="register__form-checkbox">
						<input
							type="checkbox"
							id="termsconditions"
							className="register__input__checkbox"
							checked={isTermsAccepted}
							onChange={checkTerms}
							required
						/>
						<label
							htmlFor=""
							className="checkbox-label checkbox-label__terms-condition"
						>
							I agree to the{" "}
							<u className="privacy-blue"> terms & conditions </u>
							and <u className="privacy-blue">privacy policy</u>
						</label>
					</div>
					{auth.signup.loading ? (
						<div className="site-loading">
							<DotLoader
								size={30}
								color="#0078D9"
							/>
						</div>
					) : (
						<button
							type="submit"
							className="register__submit"
						>
							Sign Up
						</button>
					)}
				</form>
				<p className="register__have-account">
					Already have an account? <NavLink to={"login"}>Sign in</NavLink>
				</p>
			</div>
			{auth.adminSignup.shouldRedirect && <AdminRegisteredsuccessfully />}
		</div>
	);
};

export default AdminRegister;
