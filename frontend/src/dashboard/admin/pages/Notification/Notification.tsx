import { useAppDispatch, useAppSelector } from '@/store/hook';
import { DeleteSingleNotificationAction, MarkSingleNotificationAsReadAction } from '@/store/slices/adminSlice/notification';
import { BiTrash } from 'react-icons/bi';
import "./Notification.css";
function AdminNotification() {
  const dispatch = useAppDispatch();
  const notificationStore = useAppSelector(store => store.adminNotification);
  const handleDelete = (id: string) => {
    dispatch(DeleteSingleNotificationAction(id));
  };
  const markAsRead = (id: string) => {
    dispatch(MarkSingleNotificationAsReadAction(id));
  };
  return (
    <div className='admin-notification-component'>
      <h2>Notification</h2>
      <div className="admin-notification-component__list">
        {notificationStore?.allNotifications?.notifications?.length > 0 ? notificationStore.allNotifications?.notifications.map(({ id, data, read_at }) => (
          <div className="admin-notification-component__item" key={id}>
            <div className="admin-notification-component__header-row">
              <div className="admin-notification-component__title">{data?.title}</div>
              <div className='admin-notification-component__marker-section'>
                {!read_at && <div className="admin-notification-component__unread">unread</div>}
                {!read_at && <div className="admin-notification-component__markasread" onClick={() => { markAsRead(id); }}>{"mark as read"}</div>}
              </div>
            </div>
            <div className="admin-notification-component__time">{read_at}</div>
            <div className="admin-notification-component__message">{data?.message}</div>
            <div className="admin-notification-component__delete">
              <button
                className="admin-notification-component__delete-btn"
                onClick={() => handleDelete(id)}
                aria-label="Delete notification"
              >
                <BiTrash />
              </button>
            </div>
          </div>
        )) : <div className="not-available">No  notification found</div>}
      </div>
    </div>
  );
}

export default AdminNotification;