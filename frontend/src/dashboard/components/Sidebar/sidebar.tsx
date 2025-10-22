import { MenuItem } from "@/interfaces/user";
import { Logout } from "@/utils/logout";
import { Icon } from "@iconify/react/dist/iconify.js";
import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import "./sidebar.css";
import Logo from "@/components/Logo/Logo";

interface SidebarType {
  menuItems: MenuItem[];
  toggle: () => void;
}

const Sidebar: React.FC<SidebarType> = ({ menuItems, toggle }) => {
  const [activeTab, setActiveTab] = useState("");
  const location = useLocation();
  const [pathParams] = useState(location.pathname.split("/"));
  const changeTab = (event: React.MouseEvent<HTMLLIElement>) => {
    const name = event.currentTarget.getAttribute("data-name");
    if (name) setActiveTab(name);
    close();
  };

  useEffect(() => {
    return () => {};
  }, []);

  return (
    <div className="sidebar">
      <div className="sidebar__company-name">
        <Logo />
      </div>
      <div className="sidebar__menu">
        <div className="sidebar__link_back" onClick={toggle}>
          <Icon icon="mdi:arrow-back" height="25" width="25" />
        </div>
        <ul className="sidebar__list">
          {menuItems.map((v, index) => {
            const to = v.to.split("/");
            const toData = to[to.length - 1];

            return (
              <li
                key={index}
                data-name={toData}
                className={`sidebar__list-item ${
                  toData === "overview"
                    ? "overview-margin "
                    : toData === "logout"
                    ? "sidebar-logout "
                    : ""
                }
                   ${
                     toData ===
                     (activeTab ||
                       pathParams[pathParams.length - 1].toLowerCase())
                       ? " sidebar__list-item--active"
                       : ""
                   } 
                
                `}
                onClick={changeTab}
              >
                <NavLink to={v.to} className="sidebar__link">
                  {v.icon && v.icon}
                  <span className="sidebar_link_name">{v.name}</span>
                </NavLink>
              </li>
            );
          })}
          <li
            className={`sidebar__list-item sidebar-logout`}
            onClick={() => {
              Logout();
            }}
          >
            <div className="sidebar__link">
              <Icon icon="hugeicons:logout-03" height="25" width="25" />
              <span className="sidebar_link_name">Logout</span>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;
