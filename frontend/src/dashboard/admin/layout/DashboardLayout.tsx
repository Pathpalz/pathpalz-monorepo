import Main from "@/dashboard/components/Main/main";
import Navbar from "@/dashboard/components/Navbar/Navbar";
import Sidebar from "@/dashboard/components/Sidebar/sidebar";
import "./DashboardLayout.css";
import { MenuItem } from "@/interfaces/user";
import { Icon } from "@iconify/react/dist/iconify.js";

function AdminDashboardLayout() {
  const menuItems: MenuItem[] = [
    {
      name: "Overview",
      icon: <Icon icon="hugeicons:dashboard-circle" height="25" width="25" />,
      to: "./overview",
    },
    {
      name: "Users",
      icon: (
        <Icon
          icon="material-symbols-light:storefront-outline"
          height="25"
          width="25"
        />
      ),
      to: "./users",
    },
    {
      name: "Products",
      icon: <Icon icon="solar:bag-outline" height="25" width="25" />,
      to: "./products",
    },
    {
      name: "Gift Card",
      icon: <Icon icon="fluent:gift-card-16-regular" height="30" width="30" />,
      to: "./gift-card",
    },
    {
      name: "Business",
      icon: <Icon icon="fluent:gift-card-16-regular" height="25" width="25" />,
      to: "./business",
    },
    {
      name: "Transactions",
      icon: <Icon icon="mdi:clipboard-search-outline" height="25" width="25" />,
      to: "./transactions",
    },
    {
      name: "Order",
      icon: (
        <Icon
          icon="material-symbols-light:menu-book-outline"
          height="25"
          width="25"
        />
      ),
      to: "./order",
    },
    {
      name: "Feedback",
      icon: (
        <Icon
          icon="material-symbols-light:menu-book-outline"
          height="25"
          width="25"
        />
      ),
      to: "./feedback",
    },
    {
      name: "Categories",
      icon: <Icon icon="fluent:gift-card-16-regular" height="25" width="25" />,
      to: "./category-occasion",
    },
    {
      name: "Delivery",
      icon: <Icon icon="mdi:shape-outline" height="25" width="25" />,
      to: "./deliveries",
    },
    {
      name: "VAT",
      icon: <Icon icon="fluent:gift-card-16-regular" height="25" width="25" />,
      to: "./vat",
    },
    {
      name: "Product Tag",
      icon: <Icon icon="fluent:gift-card-16-regular" height="25" width="25" />,
      to: "./tag",
    },
    {
      name: "Settings",
      icon: <Icon icon="fluent:gift-card-16-regular" height="25" width="25" />,
      to: "./settings",
    },

    // {
    // 	name: "Update Profile",
    // 	icon: (
    // 		<Icon
    // 			icon="hugeicons:user"
    // 			height="25"
    // 			width="25"
    // 		/>
    // 	),
    // 	to: "./update-profile",
    // },
  ];
  return (
    <div className="dashboard row">
      <section className="dashboard__sidebar">
        <Sidebar menuItems={menuItems} />
      </section>
      <section className="dashboard__main">
        <Navbar />

        <div className="dashboard__main-section">
          <Main />
        </div>
      </section>
    </div>
  );
}

export default AdminDashboardLayout;
