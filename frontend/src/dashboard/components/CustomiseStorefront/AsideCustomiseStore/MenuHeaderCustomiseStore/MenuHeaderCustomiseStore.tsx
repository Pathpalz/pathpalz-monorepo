import "./MenuHeaderCustomiseStore.css";
import backbutton from "@/assets/dashboardscreen/storefront/dashboard_customisestorefront_backbutton_desktop.png";
const MenuHeaderCustomiseStore = ({
	title,
	onBack,
}: {
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	title: any;
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	onBack: any;
}) => {
	return (
		<div className="menu_header_customise_store-container">
			<div className="menu_header_customise_store-subcontainer">
				<img
					src={backbutton}
					alt=""
					className="menu_header_customise_store-back-button"
					onClick={onBack}
				/>

				<span className="menu_header_customise_store-header-title">
					{title }
				</span>
			</div>
		</div>
	);
};

export default MenuHeaderCustomiseStore;
