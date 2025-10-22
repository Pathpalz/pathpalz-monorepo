import React, { useState } from "react";
import "./AccountType.css";

const AccountType: React.FC = () => {
	const [selectedType, setSelectedType] = useState<string>("");

	const handleRadioChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setSelectedType(e.target.value);
	};

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		// Handle the submission logic here
		console.log("Selected Account Type:", selectedType);
	};

	return (
		<div className="account-type">
			<h2 className="account-type__title">Choose Account Type</h2>
			<form
				className="account-type__form"
				onSubmit={handleSubmit}
			>
				<div className="account-type__options">
					<div className="account-type__option">
						<div className="account-type__option-title">Individual</div>
						<div className="account-type__option-control">
							<input
								type="radio"
								name="accountType"
								id="individual"
								value="individual"
								className="account-type__input"
								checked={selectedType === "individual"}
								onChange={handleRadioChange}
							/>
							<label
								htmlFor="individual"
								className="account-type__label"
							>
								Sell under your name
							</label>
						</div>
					</div>
					<div className="account-type__option">
						<div className="account-type__option-title">Company</div>
						<div className="account-type__option-control">
							<input
								type="radio"
								name="accountType"
								id="company"
								value="company"
								className="account-type__input"
								checked={selectedType === "company"}
								onChange={handleRadioChange}
							/>
							<label
								htmlFor="company"
								className="account-type__label"
							>
								Sell under your business name
							</label>
						</div>
					</div>
				</div>
				<div>
					<button
						type="submit"
						className="account-type__submit"
					>
						Next
					</button>
				</div>
			</form>
		</div>
	);
};

export default AccountType;
