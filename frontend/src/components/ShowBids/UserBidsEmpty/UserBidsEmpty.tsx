import "./UserBidsEmpty.css";

function UserBidsEmpty() {
	return (
		<div className="user-bids-empty">
			<div className="user-bids-empty__message">No Active Bids</div>
			<div className="user-bids-empty__description">
				It seems quiet here! Start exploring and place your bids on amazing
				deals today.
			</div>
			<button className="user-bids-empty__button">Start Bidding</button>
		</div>
	);
}

export default UserBidsEmpty;
