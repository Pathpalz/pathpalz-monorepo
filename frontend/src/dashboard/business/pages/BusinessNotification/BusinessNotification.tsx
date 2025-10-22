import { useAppDispatch, useAppSelector } from '@/store/hook';
import { DeleteSingleNotificationAction, MarkSingleNotificationAsReadAction } from '@/store/slices/businessSlice/notification';
import { BiTrash } from 'react-icons/bi';
import "./BusinessNotification.css";
function BusinessNotification() {

  const dispatch = useAppDispatch();

  const notificationStore = useAppSelector(store => store.businessNotification);
  const handleDelete = (id: string) => {
    dispatch(DeleteSingleNotificationAction(id));
  };
  const markAsRead = (id: string) => {
    dispatch(MarkSingleNotificationAsReadAction(id));
  };
  return (
    <div className='business-notification-component'>
      <h2>Notification</h2>
      <div className="business-notification-component__list">
        {notificationStore?.allNotifications?.notifications?.length > 0 ? notificationStore.allNotifications?.notifications.map(({ id, data, read_at }) => (
          <div className="business-notification-component__item" key={id}>
            <div className="business-notification-component__header-row">
              <div className="business-notification-component__title">{data?.title}</div>
              <div className='business-notification-component__marker-section'>
                {!read_at && <div className="business-notification-component__unread">unread</div>}
                {!read_at && <div className="business-notification-component__markasread" onClick={() => { markAsRead(id); }}>{"mark as read"}</div>}
              </div>
            </div>

            <div className="business-notification-component__time">{read_at}</div>
            <div className="business-notification-component__message">{data?.message}</div>
            <div className="business-notification-component__delete">

              <button
                className="business-notification-component__delete-btn"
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

export default BusinessNotification;