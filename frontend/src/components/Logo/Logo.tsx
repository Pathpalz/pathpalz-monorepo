import { NavLink } from "react-router-dom";
import SiteLogo from "@/assets/images/logo.png";
import "./Logo.css"
function Logo() {
  return (
    <div className="site-logo__wrapper">

      <NavLink to="/">
        <div className="site-logo__content">

          <img
            src={SiteLogo}
            alt="Logo"
            className="site-logo__image"
          />

          <div className="site-logo__martzync">
            <div className="site-logo__mart" >

              Mart
            </div>
            <div className="site-logo__zync">

            zync
            </div>

            </div>
        </div>
      </NavLink>
    </div>
  );
}

export default Logo;