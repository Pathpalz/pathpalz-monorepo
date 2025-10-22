import illustration from "@/assets/images/image 287.png";
import { useState } from "react";
// import toast from "react-hot-toast";
// import { useAppSelector } from "@/store/hook";
// import { PreviewImage } from "@/utils/previewImg";
import {
    getFromLocalStorage,
    saveToLocalStorage,
} from "@/utils/localStorageHandler";
import { BiArrowBack } from "react-icons/bi";
import "./bidding.css";
import BiddingOverview from "./sections/biddingOverview/bidding";
import Details from "./sections/details/details";
import BiddingImages from "./sections/images/image";
import Item from "./sections/item/item";
import Value from "./sections/value/value";
// import { useAppSelector } from "@/store/hook";

function Bidding() {
	const [tab, setTab] = useState<string>("Overview");

	const localStorageFirstBidTracker = "user-create-bid";
	const [localItem, setlocalItem] = useState(
		getFromLocalStorage<number | null>(localStorageFirstBidTracker)
	);

	return (
		<div className="bidding">
			<div className="bidding__cover-image"></div>
			{!localItem ? (
				<div className="bidding__intro-section">
					<div className="bidding__catchPhrase">
						Create winning bids effortlessly with Martzync
					</div>
					<div className="bidding__intro-image">
						<img
							src={illustration}
							alt=""
						/>
					</div>
					<button
						className="bidding__intro-button"
						onClick={() => {
							saveToLocalStorage(localStorageFirstBidTracker, 1);
							setlocalItem(1);
						}}
					>
						{" "}
						Get Started
					</button>
				</div>
			) : tab === "Overview" ? (
				<BiddingOverview switchTab={setTab} />
			) : (
				<div className="bidding__account-information">
					<section className="bidding__section">
						<div className="bidding__section--heading">
							<div
								className={`bidding__section--header ${
									tab === "Item" ? "bidding__section-header--active" : ""
								} `}
								onClick={() => setTab("Item")}
							>
								{" "}
								Items
							</div>
							<div
								className={`bidding__section--header ${
									tab === "Image" ? "bidding__section-header--active" : ""
								} `}
								onClick={() => setTab("Image")}
							>
								Images
							</div>
							<div
								className={`bidding__section--header ${
									tab === "Detail" ? "bidding__section-header--active" : ""
								} `}
								onClick={() => setTab("Detail")}
							>
								Details
							</div>
							<div
								className={`bidding__section--header ${
									tab === "Value" ? "bidding__section-header--active" : ""
								} `}
								onClick={() => setTab("Value")}
							>
								Value
							</div>
							<div
								className={`bidding__section--header ${
									tab === "Shipping" ? "bidding__section-header--active" : ""
								} `}

                 onClick={()=> setTab("Overview")}
							>
								
                <BiArrowBack/>
							</div>
						</div>
						{tab === "Item" && <Item switchTab={setTab} />}
						{tab === "Image" && <BiddingImages switchTab={setTab} />}
						{tab === "Detail" && <Details switchTab={setTab} />}
						{tab === "Value" && <Value switchTab={setTab} />}
					</section>
				</div>
			)}
		</div>
	);
}

export default Bidding;
