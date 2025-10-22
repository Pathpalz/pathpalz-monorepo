import Logo from "@/assets/images/logo.png";
import { RouteProps } from "interfaces/route";
import { NavLink } from "react-router-dom";
import "./navbar.css";
const Navbar: React.FC = () => {
  const routes: RouteProps[] = [
    // { path: "/", component: <Login />, page: "Home" },
    // { path: "/features", component: <Login />, page: "Features" },
    // { path: "/how-it-works", component: <Login />, page: "How it works" },
    // { path: "/pricing", component: <Login />, page: "Pricing" },
    // { path: "/contact-us", component: <Login />, page: "Contact" },
  ];

  return (
    <div className="navbar">
      <div className="navbar__container">
        <NavLink to="/">
          <div className="navbar__logo">
            <img
              src={Logo}
              alt="Logo"
              className="navbar__logo-image"
            />

            <span>Martzync</span>
          </div>
        </NavLink>
        <nav className="navbar__nav">
          <ul className="navbar__nav-list">
            {routes.map((item: RouteProps) => {
              return (
                <li
                  key={item.path}
                  className="navbar__nav-item"
                >
                  <NavLink
                    to={item.path}
                    className="navbar__nav-link"
                  >
                    {item.page}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
      <div className="navbar__extras">
        {/* {getToken("authToken") ? <ul className="navbar__extras-list --navyblue-signup" > <li onClick={Logout} className="navbar__extras-item">Sign Out</li></ul> : <ul className="navbar__extras-list">
          <NavLink to={"/auth/login"}>
            <li className="navbar__extras-item">Login</li>
          </NavLink>
          <NavLink to={"/auth/signup"}>
            <li className="navbar__extras-item --navyblue-signup">Sign up</li>
          </NavLink>
        </ul>} */}
      </div>
    </div>
  );
};

export default Navbar;
