import userImage from "@/assets/images/meto.png";

import { useAppDispatch, useAppSelector } from "@/store/hook";
import { GetAllNotificationsAction as AdminGetAllNotificationsAction } from "@/store/slices/adminSlice/notification";
import { GetAllNotificationsAction } from "@/store/slices/businessSlice/notification";
import { useEffect } from "react";
import { PiBellLight } from "react-icons/pi";
import { useNavigate } from "react-router-dom";
import "./navbar.css";
import Logo from "@/components/Logo/Logo";
import { RiMenu2Fill } from "react-icons/ri";
import { useGetUser } from "@/states/user";

const Navbar: React.FC<{
  isBusiness?: boolean;
  isOpen: boolean;
  toggleNav?: () => void;
}> = ({ isBusiness, isOpen, toggleNav }) => {
  const navigate = useNavigate();
  const { data: user } = useGetUser();
  const businessNotificationStore = useAppSelector(
    (store) => store.businessNotification.allNotifications
  );
  const adminNotificationStore = useAppSelector(
    (store) => store.adminNotification.allNotifications
  );
  const notificationStore = isBusiness
    ? businessNotificationStore
    : adminNotificationStore;
  const dispatch = useAppDispatch();
  const GoToNotification = () => {
    if (!isBusiness) {
      navigate("/admin/dashboard/notification");
    } else {
      navigate("/business/dashboard/notification");
    }
  };

  useEffect(() => {
    if (isBusiness) {
      dispatch(GetAllNotificationsAction());
    } else {
      dispatch(AdminGetAllNotificationsAction());
    }
  }, [isBusiness]);

  return (
    <div className="navbar--user">
      <div className="navbar__top">
        {!isOpen && <RiMenu2Fill size={20} onClick={toggleNav} />}
        <div className="navbar__top_content">
          <Logo />
        </div>
      </div>

      <div className="navbar__bottom">
        <div className="navbar__icon navbar__icon--bell">
          <PiBellLight onClick={GoToNotification} size={10} />
          {notificationStore?.notifications?.length > 0 && (
            <div className="navbar__dot">
              {notificationStore.notifications.length}
            </div>
          )}
        </div>
        <div className="navbar__icon navbar__icon--user">
          <img src={user?.profile_image || userImage} alt="" />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
