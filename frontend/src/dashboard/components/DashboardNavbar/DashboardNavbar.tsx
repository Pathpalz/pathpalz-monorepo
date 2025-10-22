import "./DashboardNavbar.css";
import user from "@/assets/images/meto.png";
import drop from "@/assets/icons/image 214.svg";
import { GoBell } from "react-icons/go";
import { IoIosSearch } from "react-icons/io";

function DashboardNavbar() {
	return (
		<div className="dashboard-navbar--user">
			<div className="dashboard-navbar--user_subcontainer">
				{" "}
				<div className="dashboard-navbar__top">
					<div className="dashboard-navbar__filter">
						<div className="dashboard-navbar__filter-label">
							<span>All</span>
							<span>
								<img
									src={drop}
									alt=""
								/>
							</span>
						</div>
						<div className="dashboard-navbar__filter-input-wrapper">
							<input
								type="text"
								placeholder="Search Product"
								className="dashboard-navbar__filter-input"
							/>
						</div>
						<button className="dashboard-navbar__filter-icon">
							<IoIosSearch />
						</button>
					</div>
					<div className="dashboard-navbar__tabs">
						<div className="dashboard-navbar__tab navbar__tab--user">User</div>
						<div className="dashboard-navbar__tab navbar__tab--business navbar__tab--active">
							Business
						</div>
					</div>
				</div>
				<div className="dashboard-navbar__bottom">
					{/* <div className="dashboard-navbar__nav-item">
          <NavLink to="/" className="dashboard-navbar__nav-link">
            Home
          </NavLink>
        </div> */}
					{/* <div className="dashboard-navbar__icon dashboard-navbar__icon--cart">
          <img src={coloredCart} alt="" />
        </div> */}
					<div className="dashboard-navbar__icon dashboard-navbar__icon--bell">
						<GoBell />
						<div className="dashboard-navbar__dot"></div>
					</div>
					<div className="dashboard-navbar__icon dashboard-navbar__icon--user">
						<img
							src={user}
							alt=""
						/>
					</div>
				</div>
			</div>
		</div>
	);
}

export default DashboardNavbar;
