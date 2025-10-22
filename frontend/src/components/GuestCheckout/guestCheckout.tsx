import { personalInfo } from "@/interfaces/user";
import "./guestCheckout.css";
import { useState } from "react";
import countries from "@/constants/countries.json";
import { NavLink } from "react-router-dom";
import toast from "react-hot-toast";
import { storeGuestInfo } from "@/store/slices/shipping";
import { useDispatch } from "react-redux";

function GuestCheckout({
	setComponent,
	tabTrack,
}: {
	setComponent: React.Dispatch<
		React.SetStateAction<{
			your_details: string;
			delivery: string;
			payment: string;
		}>
	>;
	tabTrack: React.Dispatch<
		React.SetStateAction<{
			checkOut: boolean;
			delivery: boolean;
		}>
	>;
}) {
	const [formData, setFormData] = useState<personalInfo>({
		first_name: "",
		last_name: "",
		email: "",
		country: "",
		phone_number: "",
		postcode: "",
		city: "",
	});
	const dispatch = useDispatch();

	// Handles changes in form inputs
	const handleChange = (
		e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
	) => {
		const { id, value } = e.target;
		setFormData((prevData) => ({
			...prevData,
			[id]: value,
		}));
	};

	// Handles form submission
	const handleSubmit = async (e: React.FormEvent) => {
		// e.preventDefault();
		// if (
		// 	!formData.first_name ||
		// 	!formData.last_name ||
		// 	!formData.email ||
		// 	!formData.country ||
		// 	!formData.phone_number ||
		// 	!formData.postcode ||
		// 	!formData.city
		// ) {
		// 	return toast.error("All field is required");
		// }
		dispatch(storeGuestInfo(formData));
		setComponent({
			your_details: "done",
			delivery: "ongoing",
			payment: "pending",
		});
		tabTrack({
			checkOut: false,
			delivery: true,
		});
	};

	return (
		<div className="guest-checkout">
			<div className="guest-checkout__heading">Guest checkout</div>
			<div className="guest-checkout__already-have-account">
				Already have an account? <NavLink to={"/auth/login"}>sign in</NavLink>
			</div>

			<form
				className="guest-checkout__form-section"
				onSubmit={handleSubmit}
			>
				<div className="guest-checkout__field">
					<label
						htmlFor="email"
						className="guest-checkout__label"
					>
						Email <span className="personal-doc_info__fied-required">*</span>
					</label>
					<input
						type="email"
						id="email"
						className="guest-checkout__input"
						value={formData.email}
						onChange={handleChange}
						required
					/>
				</div>
				<div className="guest-checkout__field">
					<label
						htmlFor="first_name"
						className="guest-checkout__label"
					>
						First Name{" "}
						<span className="personal-doc_info__fied-required">*</span>
					</label>
					<input
						type="text"
						id="first_name"
						className="guest-checkout__input"
						value={formData.first_name}
						onChange={handleChange}
						required
					/>
				</div>
				<div className="guest-checkout__field">
					<label
						htmlFor="last_name"
						className="guest-checkout__label"
					>
						Last Name{" "}
						<span className="personal-doc_info__fied-required">*</span>
					</label>
					<input
						type="text"
						id="last_name"
						className="guest-checkout__input"
						value={formData.last_name}
						onChange={handleChange}
						required
					/>
				</div>
				<div className="guest-checkout__field">
					<label
						htmlFor="phone_number"
						className="guest-checkout__label"
					>
						Phone Number{" "}
						<span className="personal-doc_info__fied-required">*</span>
					</label>
					<input
						type="text"
						id="phone_number"
						className="guest-checkout__input"
						value={formData.phone_number}
						onChange={handleChange}
						required
					/>
				</div>
				{/* <div className="guest-checkout__field">
					<label
						htmlFor="city"
						className="guest-checkout__label"
					>
						City <span className="personal-doc_info__fied-required">*</span>
					</label>
					<input
						type="text"
						id="city"
						className="guest-checkout__input"
						value={formData.city}
						onChange={handleChange}
						required
					/>
				</div> */}
				{/* <div className="guest-checkout__twin-field">
					<div className="guest-checkout__field guest-checkout__input-field">
						<label
							htmlFor="country"
							className="guest-checkout__label"
						>
							Country{" "}
							<span className="personal-doc_info__fied-required">*</span>
						</label>
						<div className="guest-checkout__select-wrapper">
							<select
								id="country"
								className="guest-checkout__input"
								value={formData.country}
								onChange={handleChange}
								required
							>
								<option value=""></option>
								{countries.countries.map((value) => (
									<option
										key={value.name}
										value={value.name}
									>
										{value.name}
									</option>
								))}
							</select>
						</div>
					</div>
					<div className="guest-checkout__field guest-checkout__input-field">
						<label
							htmlFor="postcode"
							className="guest-checkout__label"
						>
							Postcode{" "}
							<span className="personal-doc_info__fied-required">*</span>
						</label>
						<input
							type="text"
							id="postcode"
							className="guest-checkout__input"
							value={formData.postcode}
							onChange={handleChange}
							required
						/>
					</div>
				</div> */}
				<div
					className="guest-checkout__submit"
					// onClick={handleSubmit}
				>
					<button className="guest-checkout__submit-btn--continue">
						Continue
					</button>
				</div>
			</form>
		</div>
	);
}

export default GuestCheckout;
