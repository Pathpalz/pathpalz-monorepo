import Main from "@/dashboard/components/Main/main";
import Navbar from "@/dashboard/components/Navbar/Navbar";
import Sidebar from "@/dashboard/components/Sidebar/sidebar";
import "./DashboardLayout.css";
import { MenuItem } from "@/interfaces/user";
import { Icon } from "@iconify/react/dist/iconify.js";
import { useState } from "react";

const menuItems: MenuItem[] = [
  {
    name: "Overview",
    icon: <Icon icon="hugeicons:dashboard-circle" height="25" width="25" />,
    to: "./overview",
  },
  {
    name: "Products",
    icon: (
      <Icon
        icon="material-symbols-light:storefront-outline"
        height="25"
        width="25"
      />
    ),
    to: "./storefront",
  },
  {
    name: "Customise Store",
    icon: (
      <Icon
        icon="material-symbols:inbox-customize-outline"
        height="30"
        width="30"
      />
    ),
    to: "./customise-store",
  },
  {
    name: "Business Card",
    icon: <Icon icon="streamline:business-card" height="25" width="25" />,
    to: "./business-card",
  },
  {
    name: "Bidding",
    icon: <Icon icon="mdi:clipboard-search-outline" height="25" width="25" />,
    to: "./bidding",
  },
  {
    name: "Orders",
    icon: (
      <Icon
        icon="material-symbols-light:menu-book-outline"
        height="25"
        width="25"
      />
    ),
    to: "./orders",
  },
  {
    name: "Returns & Refund",
    icon: (
      <Icon icon="mdi:assignment-returned-outline" height="25" width="25" />
    ),
    to: "./return-refund",
  },
  {
    name: "Payments",
    icon: <Icon icon="fluent:gift-card-16-regular" height="25" width="25" />,
    to: "./payments",
  },
  {
    name: "Feedback",
    icon: (
      <Icon icon="fluent:person-feedback-16-regular" height="25" width="25" />
    ),
    to: "./feedback",
  },
  {
    name: "Update Profile",
    icon: <Icon icon="hugeicons:user" height="25" width="25" />,
    to: "./update-profile",
  },
];

function BusinessDashboardLayout() {
  const [isOpen, setIsOpen] = useState(false);

  const toggle = () => setIsOpen(!isOpen);
  return (
    <div className="dashboard row">
      <section className={`dashboard__sidebar ${isOpen ? "active" : ""}`}>
        <Sidebar menuItems={menuItems} toggle={toggle} />
      </section>
      <section className="dashboard__main">
        <Navbar isBusiness={true} toggleNav={toggle} isOpen={isOpen} />
        <Main />
      </section>
    </div>
  );
}

export default BusinessDashboardLayout;
