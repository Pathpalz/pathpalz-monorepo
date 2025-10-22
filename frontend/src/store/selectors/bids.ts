import { BidHistoryType } from "@/interfaces/bidding";
import { createSelector } from "@reduxjs/toolkit";

export const selectFilteredBids = createSelector(
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	[(state: { bidding: any }) => state.bidding.bidHistory],
	(bidHistory) => {
		console.log(bidHistory.data, "bidHistory");

		if (bidHistory.filter) {
			const filters = bidHistory.filter.split(",");
			if (filters.includes("All")) return bidHistory;
			const newBid = bidHistory.data.data.filter((bid: BidHistoryType) =>
				filters.includes(bid.auction?.status)
			);
			// Create a new object with updated `data.data`
			return {
				...bidHistory,
				data: {
					...bidHistory.data,
					data: newBid,
				},
			};
		}

		// Return the original `bidHistory` if no filter is applied
		return bidHistory;
	}
);
