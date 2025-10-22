import { decodedAuthToken } from "@/store/helpers/authToken";
import { useEffect, useState } from "react";
import Modal from "react-modal";
import "./NotificationModal.css";
import { useAppDispatch, useAppSelector } from "@/store/hook";

import { useNavigate } from "react-router-dom";
import { NotificationStructType } from "@/interfaces/notification";
import { MarkSingleNotificationAsReadAction } from "@/store/slices/notification";
interface SwitchUserTypeModalType {
  isModalOpen:
  boolean; isModalOpenFunc: (param: boolean) => void;
}

function NotificationModal() {
  const navigate = useNavigate();

  const dispatch = useAppDispatch();

  const notificationStore = useAppSelector(store => store.userNotification);






  const GoToNotification = () => {
    navigate("/product-review?type=notification");
  };
  const MarkAsRead = (id: string) => {
    dispatch(MarkSingleNotificationAsReadAction(id));
  };

  useEffect(() => {
    return () => {
    };
  }, []);



  return (

    <div className="notification-component-modal">

      {notificationStore.allNotifications?.notifications?.length > 0 ?

        <>
          <div className="notification-component-modal__header">Notifications</div>
          <div className="notification-component-modal__list">
            {notificationStore.allNotifications?.notifications.map(({ id, data, read_at }) => (
              <div className="notification-component-modal__item" key={id}>
                <div className="notification-component-modal__header-row">
                  <div className="notification-component-modal__title" onClick={() => { GoToNotification(); MarkAsRead(id); }}>{data.title}</div>
                  {read_at === null && <div className="notification-component-modal__status">Unread</div>}
                </div>
                <div className="notification-component-modal__message">{data.message}</div>

              </div>
            ))} </div></> : <div className="not-available">There are no new notifications.</div>}

    </div>

  );

};

export default NotificationModal;