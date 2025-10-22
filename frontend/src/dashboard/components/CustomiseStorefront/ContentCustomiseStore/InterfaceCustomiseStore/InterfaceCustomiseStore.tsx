import { useAppDispatch, useAppSelector } from "@/store/hook";
import "react-quill-new/dist/quill.snow.css";
import "./InterfaceCustomiseStore.css";

import heroBackground from "@/assets/dashboardscreen/storefront/dashboard_customisestorefront_backgroundimage_desktop.png";
import logo from "@/assets/images/logo.png";
import { IoIosSearch } from "react-icons/io";

import coloredCart from "@/assets/icons/image 216.svg";
import { useEffect } from "react";

import { resetViewOnUnmount } from "@/store/slices/customisestore";
const InterfaceCustomiseStore: React.FC = () => {
	const dispatch = useAppDispatch();
	const { text } = useAppSelector(
		(state) => state.customiseStore.views.headerDesign
	);
	const { title, subtitle } = useAppSelector(
		(state) => state.customiseStore.views.heroDesign
	);
	const { text: footerTitle } = useAppSelector(
		(state) => state.customiseStore.views.footerDesign
	);

	const heroImagePreviewUrl = useAppSelector(
		(state) => state.customiseStore.views.heroDesign.previewUrl
	);
	useEffect(() => {
		return () => {
			dispatch({ type: resetViewOnUnmount.type });
		};
	}, []);

	return (
		<section className="interfacecustomisestore ql-editor">
			<div className="interfacecustomisestore-container">
				<div className="interfacecustomisestore-subcontainer">
					<nav className="interfacecustomisestore-navbar">
						<div className="interfacecustomisestore-navbar-content">
							<div className="interfacecustomisestore-navbar-content-left">
								<div
									className="interfacecustomisestore-navbar-content-left-main-text"
									dangerouslySetInnerHTML={{ __html: text }}
								></div>
								<span>Contact</span>
							</div>
							<div className="interfacecustomisestore-navbar-content-right">
								<div className="interfacecustomisestore-navbar-content-right__filter">
									<div className="interfacecustomisestore-navbar-content-right__filter-input-wrapper">
										<input
											type="text"
											placeholder="Search Product"
											className="interfacecustomisestore-navbar-content-right__filter-input"
											value={""}
										/>
									</div>
									<button
										className="interfacecustomisestore-navbar-content-right__filter-icon"
										onClick={() => {}}
									>
										<IoIosSearch />
									</button>
								</div>
								<div className="interfacecustomisestore-navbar-content-right__icon interfacecustomisestore-navbar-content-right__icon--cart">
									<div className="interfacecustomisestore-navbar-content-right__cart-icon-wrapper">
										<img
											src={coloredCart}
											alt="Cart"
										/>
									</div>
								</div>
							</div>
						</div>
					</nav>
					<div
						className="interfacecustomisestore-content"
						style={{
							// backgroundImage: "url('path/to/your/image.jpg')",
							backgroundImage: heroImagePreviewUrl
								? `url(${heroImagePreviewUrl})`
								: `url(${heroBackground})`,
							// backgroundImage: `url${heroBackground}`,
						}}
					>
						<div className="interfacecustomisestore-content-input-container">
							<div className="interfacecustomisestore-content-input-subcontainer">
								<div className="interfacecustomisestore-headline-container">
									<span dangerouslySetInnerHTML={{ __html: title }}></span>
								</div>
								<div className="interfacecustomisestore-subheadline-container">
									<span dangerouslySetInnerHTML={{ __html: subtitle }}></span>
								</div>
							</div>
						</div>
					</div>
					{/* --light-blue */}
					<footer className="interfacecustomisestore-footer">
						<div className="interfacecustomisestore-footer-left">
							<span className="interfacecustomisestore-footer-left__sub-conatainer">
								Powered by Martzync product of
								<img
									src={logo}
									height={25}
									width="auto"
									alt=""
								/>{" "}
								<a href="#">Pathpalz Ltd</a>
							</span>
							<span className="interfacecustomisestore-footer-left--login">
								Are you the store owner? Log in here
							</span>
						</div>
						<div className="interfacecustomisestore-footer-right">
							<div
								className="interfacecustomisestore-footer-right-subcontainer"
								dangerouslySetInnerHTML={{ __html: footerTitle }}
							></div>
						</div>
					</footer>
				</div>
			</div>
		</section>
	);
};

export default InterfaceCustomiseStore;
