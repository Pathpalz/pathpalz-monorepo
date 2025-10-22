import GeneralPageNav from "@/components/GeneralPageNav.tsx/GeneralPageNav";
import "./QueryPages.css";
import { Outlet } from "react-router-dom";
import BackToHome from "@/components/BackToHome/BackToHome";
function QueryPages() {
  const generalNavBgColor = "var(--dark-grayish)"
  return (
    <div className="query-pages">
      <GeneralPageNav />
      <BackToHome />
      <Outlet />
    </div>
  );
}

export default QueryPages;