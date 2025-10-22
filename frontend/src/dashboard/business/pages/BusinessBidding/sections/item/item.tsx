import { useEffect, useState } from "react";
import "./item.css";
import toast from "react-hot-toast";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import {  NewBidInfo } from "@/store/slices/bidding";
import { CategorysType, CategoryType } from "@/interfaces/category";
import {
	GetAuctionCategories,
	GetProductCategories,
} from "@/store/slices/categories";
import { storefrontType } from "@/interfaces/storefront";
import { GetBusinessStorefronts } from "@/store/slices/storefront";

interface ItemType {
	switchTab: (text: string) => void;
}

const Item: React.FC<ItemType> = ({ switchTab }) => {
	const dispatch = useAppDispatch();
	const storefront = useAppSelector(
		(store) => store.storefront.storeData.availableStores
	);
	const newAuctionData = useAppSelector((store) => store.bidding.createAuction);
	const categoryStore = useAppSelector(
		(store) => store.category.auctionCategory.data
	) as unknown as CategorysType;
	// Handle input change
	const handleChange = (
		e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
	) => {
		const { id, value } = e.target;
		dispatch(NewBidInfo({ [id]: value }));
	};

	// Handle form submission
	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		if (!newAuctionData.category || !newAuctionData.storefront) {
			return toast.error("All field is required");
		}
		// Proceed to the next tab (Image tab)
		switchTab("Image");
	};

	useEffect(() => {
		dispatch(GetAuctionCategories({ per_page: 30 }));
		dispatch(GetBusinessStorefronts());

		return () => {};
	}, [dispatch]);

	return (
		<div className="bidding__item">
			<div className="bidding__item-heading">
				Connect with the ideal buyer for your item
			</div>
			<form onSubmit={handleSubmit}>
				<div className="bidding__item-search">
					<div className="bidding__field">
						<label
							htmlFor="storefront"
							className="bidding__label"
						>
							What category of item would you like to put up for auction{" "}
							<span className="bidding__input-required">*</span>
						</label>
						<div className="bidding__select-wrapper">
							<select
								id="category"
								className="bidding__input"
								value={newAuctionData.category}
								onChange={handleChange}
								required
							>
								<option value="">Select Category</option>
								{categoryStore?.data?.length > 0 &&
									categoryStore.data.map((v: CategoryType,index) => (
										<option
                    key={index}
											value={v.slug}
											selected={
												newAuctionData.category === v.slug ? true : false
											}
										>
											{v.name}
										</option>
									))}
							</select>
							<div className="giftcard-create__dropdown-icon">
								{/* dropdown icon */}
							</div>
						</div>
					</div>
					<div className="bidding__field">
						<label
							htmlFor="storefront"
							className="bidding__label"
						>
							Select storefront{" "}
							<span className="bidding__input-required">*</span>
						</label>
						<div className="bidding__select-wrapper">
							<select
								id="storefront"
								className="bidding__input"
								value={newAuctionData.storefront}
								onChange={handleChange}
								required
							>
								<option value="">Select store to link bid</option>
								{storefront?.map((v: storefrontType,index) => (
									<option value={v.slug} key={index} selected={newAuctionData.storefront ===v.slug?true:false}>{v.store_name}</option>
								))}
							</select>
							<div className="giftcard-create__dropdown-icon">
								{/* dropdown icon */}
							</div>
						</div>
					</div>
				</div>

				<div className="item__actions">
					<button
						type="submit"
						className="bidding__item-button"
					>
						Continue
					</button>
				</div>
			</form>
		</div>
	);
};

export default Item;
