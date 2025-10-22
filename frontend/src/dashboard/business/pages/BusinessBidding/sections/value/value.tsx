import { useEffect, useState } from "react";
import "./value.css";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import {
	CreateAuction,
	NewBidInfo,
	resetAuctionSwitchToOverview,
} from "@/store/slices/bidding";
import { DotLoader } from "react-spinners";
import AsyncButton from "@/components/AsyncButton/AsyncButton";

interface ValueProps {
	switchTab: (tabName: string) => void;
}

function Value({ switchTab }: ValueProps) {

	const dispatch = useAppDispatch();

	// State to manage the checkbox (showing the reserve price field)
	const [showReserve, setShowReserve] = useState(false);
	const creatingAuction = useAppSelector(
		(store) => store.bidding.creatingAuction
	);
	const newAuctionData = useAppSelector((store) => store.bidding.createAuction);
	// Handle the change in form inputs
	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const { name, value } = e.target;

		dispatch(NewBidInfo({ [name]: value }));
	};

	// Handle the checkbox toggle (show/hide reserve price field)
	const handleCheckboxChange = () => {
		setShowReserve((prev) => !prev); // Toggle the showReserve state
	};

	// Handle form submission
	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		const submissionData = new FormData();
		// Handle form submission logic here

		Object.entries(newAuctionData)
			.filter(([, value]) => Array.isArray(value) !== true)
			.forEach(([key, value]) => {
				if (value) submissionData.append(key, value);
			});
		newAuctionData.images.forEach((image) => {
			submissionData.append(`images[]`, image); // `images[]` if backend expects array
		});
		dispatch(CreateAuction(submissionData));
	};

	useEffect(() => {
		if (creatingAuction.switchToOverview) {
			switchTab("Overview");
			dispatch({ type: resetAuctionSwitchToOverview.type });
		}

		return () => {};
	}, [creatingAuction.switchToOverview]);

	return (
		<div className="bidding-value">
			<div className="bidding-value__title">Value</div>
			<div className="bidding-value__text">
				Assist buyers in discovering the ideal auctions for your item, and set
				an optional reserve price.
			</div>
			<form
				className="bidding-value__form"
				onSubmit={handleSubmit}
			>
				<div className="bidding-detail__form-group">
					<div className="bidding-value__field">
						<label
							htmlFor="estimated_value"
							className="bidding-value__label"
						>
							Estimated Value{" "}
							<span className="bidding-value__input-required">*</span>
						</label>
						<input
							min={0}
							type="text"
							id="estimated_value"
							name="estimated_value"
							className="bidding-value__input"
							value={newAuctionData.estimated_value}
							onChange={handleChange}
							required
						/>
					</div>
					<div className="bidding-value__field">
						<label
							htmlFor="estimated_value"
							className="bidding-value__label"
						>
							Start Price{" "}
							<span className="bidding-value__input-required">*</span>
						</label>
						<input
							type="number"
							min={0}
							id="start_price"
							name="start_price"
							className="bidding-value__input"
							value={newAuctionData.start_price}
							onChange={handleChange}
							required
						/>
					</div>
				</div>

				<div className="bidding-value__field">
					<label
						htmlFor="reserve_price"
						className="bidding-value__label"
					>
						Reserve Price{" "}
						<span className="bidding-value__input-optional">(optional)</span>
					</label>
					<p className="bidding-value__reserve-note">
						The reserve price is the minimum amount you're willing to accept for
						your item. However, studies show that auctions without a reserve
						price often result in higher final selling prices.
					</p>

					{/* Cylinder toggle checkbox */}
					<label className="bidding-value__cylinder-toggle">
						<input
							type="checkbox"
							id="bidding-value__toggle-checkbox"
							checked={showReserve}
							onChange={handleCheckboxChange} // Handle checkbox state change
						/>
						<span className="slider"></span>
					</label>

					{/* Conditionally show the reserve price input */}
					{showReserve && (
						<input
							type="text"
							name="reserve_price"
							id="reserve_price"
							className="bidding-value__input"
							value={newAuctionData.reserve_price}
							onChange={handleChange}
						/>
					)}
				</div>
				<div className="bidding-detail__form-group">
					<div className="bidding-value__field">
						<label
							htmlFor="estimated_value"
							className="bidding-value__label"
						>
							Start Date{" "}
							<span className="bidding-value__input-required">*</span>
						</label>
						<input
							type="datetime-local"
							id="start_time"
							name="start_time"
							className="bidding-value__input"
							value={newAuctionData.start_time}
							onChange={handleChange}
							required
						/>
					</div>
					<div className="bidding-value__field">
						<label
							htmlFor="estimated_value"
							className="bidding-value__label"
						>
							End Date <span className="bidding-value__input-required">*</span>
						</label>
						<input
							type="datetime-local"
							id="end_time"
							name="end_time"
							className="bidding-value__input"
							value={newAuctionData.end_time}
							onChange={handleChange}
							required
						/>
					</div>
				</div>
				<div className="bidding-value__fileUpload-button-wrap-2">
          <AsyncButton  isLoading={creatingAuction.loading} label="Create">
						<button
							type="submit"
							className="bidding-value__fileUpload-button"
						>
							Create
						</button>

          </AsyncButton>
				</div>
			</form>
		</div>
	);
}

export default Value;
