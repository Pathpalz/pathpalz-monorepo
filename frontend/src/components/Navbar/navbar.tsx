import "./navbar.css";
import  user from "@/assets/images/meto.png";
import drop from "@/assets/icons/image 214.svg";
import { IoIosSearch } from "react-icons/io";
import { GoBell } from "react-icons/go";

function Navbar() {
	return (
		<div className="navbar--user"> 
			<div className="navbar__top">
				<div className="navbar__filter">
					<div className="navbar__filter-label">
						<span>All</span>
						<span>
							<img
								src={drop}
								alt=""
							/>
						</span>
					</div>
					<div className="navbar__filter-input-wrapper">
						<input
							type="text"
							placeholder="Search Product"
							className="navbar__filter-input"
						/>
					</div>
					<button className="navbar__filter-icon">
						<IoIosSearch />
					</button>
				</div>
				<div className="navbar__tabs">
					<div className="navbar__tab navbar__tab--user">User</div>
					<div className="navbar__tab navbar__tab--business navbar__tab--active">
						Business
					</div>
				</div>
			</div>

			<div className="navbar__bottom">
				{/* <div className="navbar__nav-item">
					<NavLink
						to="/"
						className="navbar__nav-link"
					>
						Home
					</NavLink>
				</div> */}
				{/* <div className="navbar__icon navbar__icon--cart">
					<img
						src={coloredCart}
						alt=""
					/>
				</div> */}
				<div className="navbar__icon navbar__icon--bell">
					<GoBell />
					<div className="navbar__dot"></div>
				</div>
				<div className="navbar__icon navbar__icon--user">
					<img
						src={user}
						alt=""
					/>
				</div>
			</div>
		</div>
	);
}

export default Navbar;
