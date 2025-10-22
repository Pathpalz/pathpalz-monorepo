export interface NotificationType {
  id: string;
  type: string;
  notifiable_type: string;
  notifiable_id: number;
  data: {
    title: string;
    message: string;
  };
  read_at: string | null;
  created_at: string;
  updated_at: string;
}
export interface NotificationStructType {
  id: number;
  title: string;
  message: string;
  time: string;
};