import { createSlice } from '@reduxjs/toolkit';
import { apiCallBegan } from '../../api';
import { appService, appBusinessService } from '@/services/axios';
import { NotificationType } from '@/interfaces/notification';

const initialState = {
  allNotifications: {
    loading: false,
    notifications: [] as NotificationType[],
    error: null as null | string,
  },
  unreadNotifications: {
    loading: false,
    notifications: [] as NotificationType[],
    error: null as null | string,
  },
  markReadStatus: {
    loading: false,
    error: null as null | string,
  },
  singleMarkReadStatus: {
    loading: false,
    error: null as null | string,
  },
  deleteStatus: {
    loading: false,
    error: null as null | string,
  },
  singleDeleteStatus: {
    loading: false,
    error: null as null | string,
  },
};

const busiessNotificationsSlice = createSlice({
  name: 'businessNotification',
  initialState,
  reducers: {
    // All notifications
    initiateGetAllNotifications: (state) => {
      state.allNotifications.loading = true;
      state.allNotifications.error = null;
    },
    getAllNotificationsSuccessful: (state, action) => {
      state.allNotifications.loading = false;
      state.allNotifications.notifications = action.payload;
    },
    getAllNotificationsFailed: (state, action) => {
      state.allNotifications.loading = false;
      state.allNotifications.error = action.payload;
    },

    // Unread notifications
    initiateGetUnreadNotifications: (state) => {
      state.unreadNotifications.loading = true;
      state.unreadNotifications.error = null;
    },
    getUnreadNotificationsSuccessful: (state, action) => {
      state.unreadNotifications.loading = false;
      state.unreadNotifications.notifications = action.payload
    },
    getUnreadNotificationsFailed: (state, action) => {
      state.unreadNotifications.loading = false;
      state.unreadNotifications.error = action.payload;
    },

    // Mark all as read
    initiateMarkAllAsRead: (state) => {
      state.markReadStatus.loading = true;
      state.markReadStatus.error = null;
    },
    markAllAsReadSuccessful: (state) => {
      state.markReadStatus.loading = false;

      state.unreadNotifications.notifications = [];
    },
    markAllAsReadFailed: (state, action) => {
      state.markReadStatus.loading = false;
      state.markReadStatus.error = action.payload;
    },

    // Single notification mark as read
    initiateSingleMarkAsRead: (state) => {
      state.singleMarkReadStatus.loading = true;
      state.singleMarkReadStatus.error = null;
    },
    singleMarkAsReadSuccessful: (state, action) => {
      state.singleMarkReadStatus.loading = false;
      const typedAction = action as unknown as {
        payload: any;
        meta: { notificationId: string };
      };

      const notificationId = typedAction.meta.notificationId;

      // Remove from unread notifications
      const unreadIndex = state.unreadNotifications.notifications.findIndex(
        (notif) => notif.id === notificationId
      );
      if (unreadIndex !== -1) {
        state.unreadNotifications.notifications.splice(unreadIndex, 1);
      }

      // Mark as read in all notifications
      const allIndex = state.allNotifications.notifications.findIndex(
        (notif) => notif.id === notificationId
      );
      if (allIndex !== -1) {
        state.allNotifications.notifications[allIndex].read_at =
          new Date().toISOString();
      }
    },
    singleMarkAsReadFailed: (state, action) => {
      state.singleMarkReadStatus.loading = false;
      state.singleMarkReadStatus.error = action.payload;
    },

    // Delete all notifications
    initiateDeleteAllNotifications: (state) => {
      state.deleteStatus.loading = true;
      state.deleteStatus.error = null;
    },
    deleteAllNotificationsSuccessful: (state) => {
      state.deleteStatus.loading = false;
      state.deleteStatus.error = null;

      state.allNotifications.notifications = [];
      state.unreadNotifications.notifications = [];
    },
    deleteAllNotificationsFailed: (state, action) => {
      state.deleteStatus.loading = false;
      state.deleteStatus.error = action.payload;
    },

    // Delete single notification
    initiateDeleteSingleNotification: (state) => {
      state.singleDeleteStatus.loading = true;
      state.singleDeleteStatus.error = null;
    },
    deleteSingleNotificationSuccessful: (state, action) => {
      state.singleDeleteStatus.loading = false;
      state.singleDeleteStatus.error = null;
      const typedAction = action as unknown as {
        payload: any;
        meta: { notificationId: string };
      };

      const notificationId = typedAction.meta?.notificationId;

      const unreadIndex = state.unreadNotifications.notifications.findIndex(
        (notif) => notif.id === notificationId
      );
      if (unreadIndex !== -1) {
        state.unreadNotifications.notifications.splice(unreadIndex, 1);
      }

      const allIndex = state.allNotifications.notifications.findIndex(
        (notif) => notif.id === notificationId
      );
      if (allIndex !== -1) {
        state.allNotifications.notifications.splice(allIndex, 1);
      }
    },
    deleteSingleNotificationFailed: (state, action) => {
      state.singleDeleteStatus.loading = false;
      state.singleDeleteStatus.error = action.payload;
    },
  },
});

export const {
  initiateGetAllNotifications,
  getAllNotificationsSuccessful,
  getAllNotificationsFailed,
  initiateGetUnreadNotifications,
  getUnreadNotificationsSuccessful,
  getUnreadNotificationsFailed,
  initiateMarkAllAsRead,
  markAllAsReadSuccessful,
  markAllAsReadFailed,
  initiateSingleMarkAsRead,
  singleMarkAsReadSuccessful,
  singleMarkAsReadFailed,
  initiateDeleteAllNotifications,
  deleteAllNotificationsSuccessful,
  deleteAllNotificationsFailed,
  initiateDeleteSingleNotification,
  deleteSingleNotificationSuccessful,
  deleteSingleNotificationFailed,
} = busiessNotificationsSlice.actions;

export const businessNotificationsReducer = busiessNotificationsSlice.reducer;

export const GetAllNotificationsAction = () => async (dispatch: any) => {
  console.log("nofi")
  dispatch(
    apiCallBegan({
      base_url: appBusinessService,
      subUrl: 'notifications/all',
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
      onStart: initiateGetAllNotifications.type,
      onSuccess: getAllNotificationsSuccessful.type,
      onError: getAllNotificationsFailed.type,
    })
  );
};

export const GetUnreadNotificationsAction = () => async (dispatch: any) => {
  dispatch(
    apiCallBegan({
      base_url: appBusinessService,
      subUrl: 'notifications/unread',
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
      onStart: initiateGetUnreadNotifications.type,
      onSuccess: getUnreadNotificationsSuccessful.type,
      onError: getUnreadNotificationsFailed.type,
    })
  );
};

export const MarkAllNotificationsAsReadAction = () => async (dispatch: any) => {
  dispatch(
    apiCallBegan({
      base_url:appBusinessService,
      subUrl: 'notifications/mark-all-as-read',
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      onStart: initiateMarkAllAsRead.type,
      onSuccess: markAllAsReadSuccessful.type,
      onError: markAllAsReadFailed.type,
    })
  );
};

export const MarkSingleNotificationAsReadAction =
  (notificationId: string) => async (dispatch: any) => {
    dispatch(
      apiCallBegan({
        base_url: appBusinessService,
        subUrl: `notifications/${notificationId}`,
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        onStart: initiateSingleMarkAsRead.type,
        onSuccess: singleMarkAsReadSuccessful.type,
        onError: singleMarkAsReadFailed.type,
        meta: notificationId,
      })
    );
  };

export const DeleteAllNotificationsAction = () => async (dispatch: any) => {
  dispatch(
    apiCallBegan({
      base_url: appBusinessService,
      subUrl: 'notifications/delete-all',
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      onStart: initiateDeleteAllNotifications.type,
      onSuccess: deleteAllNotificationsSuccessful.type,
      onError: deleteAllNotificationsFailed.type,
    })
  );
};

export const DeleteSingleNotificationAction =
  (notificationId: string) => async (dispatch: any) => {
    dispatch(
      apiCallBegan({
        base_url: appBusinessService,
        subUrl: `notifications/${notificationId}`,
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        onStart: initiateDeleteSingleNotification.type,
        onSuccess: deleteSingleNotificationSuccessful.type,
        onError: deleteSingleNotificationFailed.type,
        meta: { notificationId },
      })
    );
  };
