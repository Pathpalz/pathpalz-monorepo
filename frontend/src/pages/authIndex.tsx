import { Outlet } from "react-router-dom";
import Navbar from "@/components/NavbarAuthPages/navbar";

// for auth pages
function Index() {
	return (
		<div>
			<Navbar />
			<div className="row">
				<Outlet />
			</div>
		</div>
	);
}

export default Index;
