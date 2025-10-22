import { useAppDispatch, useAppSelector } from "@/store/hook";
import {
	openActiveModal,
	resetSaveCustomiseStoreDataState,
	setActiveContent,
	setActiveMenu,
	setActiveModal,
	UpdateCustomiseStoreDataAction,
} from "@/store/slices/customisestore";
import BusinessInfoModal from "../../ModalsCustomiseStore/BusinessCardModals/BusinessInfoModal/BusinessInfoModal";
import CustomiseCardModal from "../../ModalsCustomiseStore/BusinessCardModals/CustomiseCardModal/CustomiseCardModal";
import PaymentModal from "../../ModalsCustomiseStore/PaymentModal/PaymentModal";
import PremiumAlertModal from "../../ModalsCustomiseStore/PremiumAlertModal/PremiumAlertModal";
import "./IndexMenuCustomiseStore.css";

import {
	CreateCustomiseStoreDataAction,
	GetBusinessCardDataAction,
} from "@/store/slices/customisestore";

import { useEffect } from "react";
import { useParams } from "react-router-dom";
import CardViewerModal from "../../ModalsCustomiseStore/BusinessCardModals/CardViewerModal/CardViewerModal";
import { IoIosSend } from "react-icons/io";
import toast from "react-hot-toast";
import { customizedStoreType } from "@/interfaces/storefront";
const IndexMenuCustomiseStore: React.FC = () => {
	const { storeId } = useParams();
	const storeCustomizations = useAppSelector(
		(store) => store.customiseStore.storeCustomizations
	);

	const dispatch = useAppDispatch();
	const { paymentStatus } = useAppSelector(
		(state) => state.customiseStore.businessCard
	);

	const { headerDesign, heroDesign, footerDesign } = useAppSelector(
		(state) => state.customiseStore.views
	);

	const { saveLoading, saveSuccess, firstTimeCustomiseStore, id } =
		useAppSelector((state) => state.customiseStore.specificStoreInfo);

	useEffect(() => {
		if (saveSuccess) {
			setTimeout(() => {
				dispatch(resetSaveCustomiseStoreDataState());
			}, 2000);
		}
	}, [saveSuccess, dispatch]);

	const activeClass = "customisestorefront-left-index-menu-active-menu";

	const storeInfoClick = () => {
		dispatch(setActiveContent("createStorefrontTable"));
	};

	const heroDesignClick = () => {
		dispatch(setActiveMenu("heroMenu"));
		dispatch(setActiveContent("createStorefrontInterface"));
	};

	const headerDesignClick = () => {
		dispatch(setActiveMenu("headerMenu"));
		dispatch(setActiveContent("createStorefrontInterface"));
	};

	const footerDesignClick = () => {
		dispatch(setActiveMenu("footerMenu"));
		dispatch(setActiveContent("createStorefrontInterface"));
	};

	const getBusinessCardClick = () => {
		// if(businessCard.paymentStatus === "not paid"){

		dispatch(setActiveModal("premiumAlertModal"));
		dispatch(openActiveModal(true));

		// }
	};

	const saveClick = () => {
		if (!storeId) return toast.error("StoreId is required");
		if (!saveLoading) {
			const saveData = {
				header_text: headerDesign.text,
				header_colour: "white",
				headline_text: heroDesign.title,
				headline_text_colour: "white",
				headline_description: heroDesign.subtitle,
				headline_background_image: heroDesign.image,
				footer_text: footerDesign.text,
			};

			const formData = new FormData();
			if (storeId) formData.append("id", storeId);

			formData.append("header_text", saveData.header_text);
			formData.append("header_colour", saveData.header_colour);
			formData.append("headline_text", saveData.headline_text);
			formData.append("headline_text_colour", saveData.headline_text_colour);
			formData.append("headline_description", saveData.headline_description);
			formData.append("footer_text", saveData.footer_text);
			if (saveData.headline_background_image) {
				formData.append(
					"headline_background_image",
					saveData.headline_background_image
				);
			}
			const customizeStoreId: undefined | customizedStoreType =
				storeCustomizations.data.find(
					(store: customizedStoreType) => store.store_id === storeId
				);

			if (!customizeStoreId) {
				dispatch(
					CreateCustomiseStoreDataAction({
						form: formData,
						storeId: storeId,
					})
				);
			} else {
				dispatch(
					UpdateCustomiseStoreDataAction({
						customization_id: customizeStoreId.id,
						data: formData,
					})
				);
			}
		}
	};

	return (
		<>
			<p className="customisstorefront-left-index-menu-p">
				Customise Storefront
			</p>
			<div className="customisestorefront-left-all-links-wrapper">
				<div className="customisestorefront-left-link-wrapper">
					<span onClick={storeInfoClick}>Store info</span>
				</div>
				<div className="customisestorefront-left-link-wrapper">
					<span onClick={headerDesignClick}>Header Design</span>
				</div>

				<div className="customisestorefront-left-link-wrapper">
					<span onClick={heroDesignClick}>Hero Design</span>
				</div>

				<div className="customisestorefront-left-link-wrapper">
					<span onClick={footerDesignClick}>Footer Design</span>
				</div>

				{paymentStatus === "not paid" && (
					<div className="customisestorefront-left-link-wrapper">
						<span onClick={getBusinessCardClick}>Get a Business Card</span>
					</div>
				)}

				<div
					onClick={!saveLoading && !saveSuccess ? saveClick : undefined} // Prevent clicks when saving or after success
					className={`customisestore-save-button ${
						saveLoading
							? "customisestore-save-button--loading"
							: saveSuccess
							? "customisestore-save-button--success"
							: ""
					}`}
				>
					{saveLoading ? (
						<span>Publishing...</span>
					) : saveSuccess ? (
						<span> Published!</span>
					) : (
						<span className="customisestore-save-button__published">
							{" "}
							<IoIosSend /> Publish
						</span>
					)}
				</div>
			</div>
			<PremiumAlertModal />
			<PaymentModal />
			<BusinessInfoModal />
			<CustomiseCardModal />
			<CardViewerModal />
		</>
	);
};

export default IndexMenuCustomiseStore;
