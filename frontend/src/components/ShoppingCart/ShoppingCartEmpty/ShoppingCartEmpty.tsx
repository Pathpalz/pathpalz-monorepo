import CartImage from "@/assets/images/no-item.png";
import React from "react";
import { NavLink } from "react-router-dom";
import "./ShoppingCartEmpty.css";

const ShoppingCartEmpty: React.FC = () => {
	return (
		<div className="cart-empty">
			<h2 className="cart-empty__title">Your Cart is Currently Empty</h2>
			<p className="cart-empty__message">
				Nothing here yet! Start shopping to fill your basket with great finds.
			</p>
			<NavLink to="/">
				<button className="cart-empty__button">Start Shopping</button>
			</NavLink>
			<div className="cart-empty__illustration">
				<img
					src={CartImage}
					alt=""
				/>
			</div>
		</div>
	);
};

export default ShoppingCartEmpty;
