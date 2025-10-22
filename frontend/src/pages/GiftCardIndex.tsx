import { Outlet, useLocation } from "react-router-dom";
import UserNavbar from "@/components/NavbarUserPages/navbar";
import Footer from "@/components/Footer/footer";

// for auth pages
function GiftcardIndex() {
  const location = useLocation();

  return (
    <div>
      <UserNavbar />

      <Outlet />
      {location.pathname !== "/user/update-profile" && <Footer />}
    </div>
  );
}

export default GiftcardIndex;
