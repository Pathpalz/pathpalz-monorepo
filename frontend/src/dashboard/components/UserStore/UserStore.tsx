import "./UserStore.css";
import Navbar from "./Navbar/Navbar";
import Hero from "./Hero/Hero";
import ProductsSection from "./ProductsSection/ProductsSection";
import Footer from "./Footer/Footer";

import { useState, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import {
	GetStorefrontWithProductDataAction,
	GetCustomiseStoreDataAction,
} from "@/store/slices/customisestore";
import { GetUserStoreDataAction } from "@/store/slices/userstore";
import { useParams } from "react-router-dom";
import { GetBusinessCardDataAction } from "@/store/slices/customisestore";

const UserStore = () => {
	const origin = window.location.origin;
	console.log(origin, "origin");

	const { storeId } = useParams();

	const dispatch = useAppDispatch();
	const { loading, error } = useAppSelector(
		(state) => state.userStore.storeData
	);



	useEffect(() => {
		//  dispatch(GetStorefrontWithProductDataAction());
		// dispatch(GetCustomiseStoreDataAction({ id: storeId }));

		dispatch(GetUserStoreDataAction(origin));
	}, [dispatch]);



	if (loading) {
		return <div>Loading...</div>;
	}

	return (
		<div>
			<Navbar />
			<Hero />
			<ProductsSection />
			<Footer />
		</div>
	);
};

export default UserStore;
