import { Icon } from "@iconify/react/dist/iconify.js";
import { NavLink } from "react-router-dom";
import "./BackToHome.css"

function BackToHome({backgroundColor}:{backgroundColor?:string}) {
  return (
    <div className="back-to-home" style={{backgroundColor:backgroundColor||"var(--white)" }}>
      <NavLink to={"/"}>
        <span className="back-to-home__left-angle">
          <Icon icon="fontisto:angle-left" />
        </span>
        <span>Back to home page</span>
      </NavLink>
    </div>
  );
}

export default BackToHome;