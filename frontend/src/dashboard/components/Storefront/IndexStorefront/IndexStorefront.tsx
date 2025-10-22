import "./IndexStorefront.css";
import { Link } from "react-router-dom";
import banner from "@/assets/dashboardscreen/storefront/dashboard_storefront_hero_banner_desktop.png";
import groupimage from "@/assets/dashboardscreen/storefront/dashboard_storefront_groupimage_desktop.png";
import plusicon from "@/assets/dashboardscreen/storefront/dashboard_storefront_plus_icon.png";

const IndexStorefront: React.FC = () => {
	return (
		<section className="storefront__section">
			<div className="storefront__banner">
				<img
					src={banner}
					alt=""
				/>
			</div>
			<div className="storefront__subcontainer">
				<div className="storefront__groupimage">
					<img
						src={groupimage}
						alt=""
					/>
				</div>
				<div className="storefront__texts">
					<p>Stock Your Store with Products Customers Will Love</p>
					<p>
						Get started by adding items that inspire and attract your audience
					</p>
				</div>
				<div className="storefront__plusicon__container">
					<div className="storefront__plusicon__subcontainer">
						<img
							src={plusicon}
							alt="plusicon"
						/>
						<Link to={"addproduct"}>
							<span>Add Product</span>
						</Link>
					</div>
				</div>
			</div>
		</section>
	);
};

export default IndexStorefront;
