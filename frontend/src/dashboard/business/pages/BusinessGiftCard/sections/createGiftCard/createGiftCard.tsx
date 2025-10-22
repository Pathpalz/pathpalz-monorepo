import { useState } from "react";
import "./createGiftCard.css";
import { Icon } from "@iconify/react/dist/iconify.js";
import toast from "react-hot-toast";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import { createGiftCards } from "@/store/slices/giftcard";
import { DotLoader } from "react-spinners";
import { CreateGiftCardType } from "@/interfaces/giftcard";

interface CreateGiftCardProps {
	ChangeTab: (tab: string) => void;
}

const CreateGiftCard: React.FC<CreateGiftCardProps> = ({ ChangeTab }) => {
	const [formData, setFormData] = useState<CreateGiftCardType>({
		name: "",
		amount: 0,
		storefront_id: [],
		description: "",
		is_platform_wide: false,
		expiration_date: "",
	});
	const dispatch = useAppDispatch();
	const giftcardStore = useAppSelector(
		(store) => store.giftCard.createGiftCard
	);
	const storeErrors = giftcardStore.errors;
	const [expiryCtrl, setExpiryCtrl] = useState("false");

	const handleChange = (
		event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
	) => {
		const { name, value } = event.target;

		setFormData((prevState) => ({
			...prevState,
			[name]: value,
		}));
	};

	const handleSubmit = (event: React.FormEvent) => {
		event.preventDefault();

		// Perform form validation (optional)
		if (
			!formData.name ||
			!formData.amount ||
			!formData.storefront_id ||
			!formData.description
		) {
			toast.error("Please fill in all required fields.");
			return;
		}
		dispatch(createGiftCards(formData));

		console.log("Form data submitted:", formData);
	};

	return (
		<div className="giftcard-create">
			<div className="giftcard-create__title">
				<span
					className="giftcard__back-icon"
					onClick={() => ChangeTab("Overview")}
				>
					<Icon icon="ic:outline-arrow-back" />
				</span>
				Create Gift Card
			</div>
			<div className="giftcard-create__text">Gift card details</div>
			<form
				className="giftcard-create__form"
				onSubmit={handleSubmit}
			>
				<div className="giftcard-create__form-group">
					<div className="giftcard-create__field">
						<label
							htmlFor="name"
							className="giftcard-create__label"
						>
							Gift card name{" "}
							<span className="giftcard-create__input-required">*</span>
						</label>
						<input
							type="text"
							id="name"
							name="name"
							placeholder="e.g King Standard"
							className="giftcard-create__input"
							value={formData.name}
							onChange={handleChange}
							required
						/>
						{storeErrors?.name?.length > 0 &&
							storeErrors?.name?.map((v: string) => (
								<p className="register_error  ">{v}</p>
							))}
					</div>

					<div className="giftcard-create__field">
						<label
							htmlFor="storefront_id"
							className="giftcard-create__label"
						>
							Storefront{" "}
							<span className="giftcard-create__input-required">*</span>
						</label>
						<div className="giftcard-create__select-wrapper">
							<select
								id="storefront_id"
								name="storefront_id"
								className="giftcard-create__input"
								// value={formData.storefront_id}
								onChange={handleChange}
								required
							>
								<option value="">Select store to link card</option>
								<option value="2">Digital Story</option>
								<option value="1">My Awesome Storefront</option>
							</select>
						</div>
						{storeErrors?.storefront_id?.length > 0 &&
							storeErrors?.storefront_id.map((v: string) => (
								<p className="register_error  ">{v}</p>
							))}
					</div>
				</div>

				<div className="giftcard-create__form-group">
					<div className="giftcard-create__field">
						<label
							htmlFor="amount"
							className="giftcard-create__label"
						>
							Amount <span className="giftcard-create__input-required">*</span>
						</label>
						<input
							type="number"
							id="amount"
							name="amount"
							placeholder="e.g 10.00"
							className="giftcard-create__input"
							value={formData.amount}
							onChange={handleChange}
							required
						/>
						{storeErrors?.amount?.length > 0 &&
							storeErrors?.amount.map((v: string) => (
								<p className="register_error  ">{v}</p>
							))}
					</div>
					<div className="giftcard-create__field">
						<label
							htmlFor="description"
							className="giftcard-create__label"
						>
							Description{" "}
							<span className="giftcard-create__input-required">*</span>
						</label>
						<input
							type="text"
							id="description"
							name="description"
							placeholder="Birthday Gift"
							className="giftcard-create__input"
							value={formData.description}
							onChange={handleChange}
							required
						/>
					</div>
				</div>

				<div>
					<div className="giftcard-create__text">Expiration Date</div>
					<p className="giftcard-create__text-note">
						Gift card expiry laws vary by country. Be sure to review your local
						regulations before setting an expiration date.
					</p>

					<div className="giftcard-create__radio-container">
						<input
							type="radio"
							id="expiryCtrl"
							name="set_expiry"
							className="giftcard-create__input__radio"
							value="false"
							checked={expiryCtrl === "false"}
							onChange={() => setExpiryCtrl("false")}
							required
						/>
						<label className="giftcard-create__radio-label">
							No expiration date
						</label>
					</div>
					<div className="giftcard-create__radio-container">
						<input
							type="radio"
							id="set_expiry"
							name="set_expiry"
							className="giftcard-create__input__radio"
							value="true"
							onChange={() => setExpiryCtrl("true")}
							checked={expiryCtrl === "true"}
							required
						/>
						<label className="giftcard-create__radio-label">
							Set expiration date
						</label>
					</div>
				</div>

				{expiryCtrl === "true" && (
					<div className="giftcard-create__expire-wrapper">
						<div className="giftcard-create__text">Expires on</div>
						<input
							type="date"
							id="expiration_date"
							name="expiration_date"
							className="giftcard-create__input giftcard-create__input-control"
							value={formData.expiration_date}
							onChange={handleChange}
							required
						/>
						{storeErrors?.expiration_date?.length > 0 &&
							storeErrors?.expiration_date.map((v: string) => (
								<p className="register_error  ">{v}</p>
							))}
					</div>
				)}

				<div className="giftcard-create__fileUpload-button-wrap-2">
					{giftcardStore.loading ? (
						<div className="site-loading">
							<DotLoader
								size={30}
								color="#0078D9"
							/>
						</div>
					) : (
						<button
							type="submit"
							className="giftcard-create__fileUpload-button"
						>
							Add item
						</button>
					)}
				</div>
			</form>
		</div>
	);
};

export default CreateGiftCard;
