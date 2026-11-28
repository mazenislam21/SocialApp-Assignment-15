export type NotificationType = 'like' | 'comment' | 'follow' | 'share';

export interface NotificationUser {
  _id: string;
  name: string;
  username?: string;
  photo?: string;
}

export interface NotificationPost {
  _id: string;
  body?: string;
  image?: string;
}

export interface AppNotification {
  id: string;
  type: NotificationType;
  actor: NotificationUser;
  post?: NotificationPost;
  actionText: string;
  detail?: string;
  createdAt: string;
  isRead: boolean;
  targetUrl: string;
}
