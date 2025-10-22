import { useEffect, useState } from "react";
import { FaTimes } from "react-icons/fa";
import "./Notification.css";
import { FiDelete } from "react-icons/fi";
import { BiTrash } from "react-icons/bi";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import { DeleteSingleNotificationAction, GetAllNotificationsAction } from "@/store/slices/notification";
import { decodedAuthToken } from "@/store/helpers/authToken";



function Notification() {

  const notificationStore = useAppSelector(store => store.userNotification);

  const dispatch = useAppDispatch();

  const handleDelete = (id: string) => {
    dispatch(DeleteSingleNotificationAction(id));
  }; 
  useEffect(() => {
    if (decodedAuthToken()?.usertype === "user") dispatch(GetAllNotificationsAction());

    return () => {

    };
  }, [dispatch]);


  return (
    <div className="notification-component">
      <div className="notification-component__header">Notifications</div>
      <div className="notification-component__list">
        {notificationStore.allNotifications?.notifications?.length > 0 ? notificationStore.allNotifications?.notifications?.map(({ id, data, read_at }) => (
          <div className="notification-component__item" key={id}>
            <div className="notification-component__header-row">
              <div className="notification-component__title">{data.title}</div>
              <div className="notification-component__time">{read_at}</div>
            </div>
            <div className="notification-component__message">{data.message}</div>
            <div className="notification-component__delete">

              <button
                className="notification-component__delete-btn"
                onClick={() => handleDelete(id)}
                aria-label="Delete notification"
              >
                <BiTrash />
              </button>
            </div>
          </div>
        )) : <div className="not-available">No notification found</div>}
      </div>
    </div>
  );
}

export default Notification;
