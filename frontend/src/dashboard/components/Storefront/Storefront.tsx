import "./Storefront.css";
import { useState, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import { useNavigate } from "react-router-dom";

import IndexStorefront from "./IndexStorefront/IndexStorefront";

import {
	GetBusinessStorefronts,
	GetBusinessProductsWithoutStore,
} from "@/store/slices/storefront";

const Storefront: React.FC = () => {
	const dispatch = useAppDispatch();
	const navigate = useNavigate();

	const { data: productData, loading: productLoading } = useAppSelector(
		(state) => state.storefront.productData
	);

	useEffect(() => {
		dispatch(GetBusinessProductsWithoutStore({}));
		dispatch(GetBusinessStorefronts());
	}, [dispatch]);
	useEffect(() => {

    if (productData.data.length > 0) {
       navigate("/business/dashboard/storefront/products");
    }
	}, [productData.data.length]);


	return (
		<div>
			{productData.data.length == 0 ? (
				<IndexStorefront />
			) : (
				// You can return a loading message or empty state when navigating
				<div>Loading...</div>
			)}
		</div>
	);
};

export default Storefront;
