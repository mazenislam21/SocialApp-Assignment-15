import { Injectable, inject, signal, computed, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { AppNotification } from '../models/notification.model';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private platformId = inject(PLATFORM_ID);
  private isBrowser = isPlatformBrowser(this.platformId);
  private storageKey = 'route_posts_notifications';

  notifications = signal<AppNotification[]>(this.loadInitial());

  unreadCount = computed(() => {
    return this.notifications().filter(n => !n.isRead).length;
  });

  private getSeedNotifications(): AppNotification[] {
    const now = Date.now();
    return [
      {
        id: 'notif-1',
        type: 'like',
        actor: {
          _id: 'u-nourhan',
          name: 'Nourhan Ali',
          username: 'nourhan_ali',
          photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80'
        },
        actionText: 'liked your post',
        detail: 'Exploring modern frontend development with Angular signals and clean architecture!',
        createdAt: new Date(now - 1000 * 60 * 12).toISOString(), // 12 mins ago
        isRead: false,
        targetUrl: '/feed'
      },
      {
        id: 'notif-2',
        type: 'comment',
        actor: {
          _id: 'u-ahmed',
          name: 'Ahmed Hassan',
          username: 'ahmed_h',
          photo: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80'
        },
        actionText: 'commented on your post',
        detail: '"Great work! The UI looks very neat and responsive."',
        createdAt: new Date(now - 1000 * 60 * 45).toISOString(), // 45 mins ago
        isRead: false,
        targetUrl: '/feed'
      },
      {
        id: 'notif-3',
        type: 'follow',
        actor: {
          _id: 'u-omar',
          name: 'Omar Tarek',
          username: 'omartarek',
          photo: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&auto=format&fit=crop&q=80'
        },
        actionText: 'started following you',
        createdAt: new Date(now - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
        isRead: false,
        targetUrl: '/profile/u-omar'
      },
      {
        id: 'notif-4',
        type: 'share',
        actor: {
          _id: 'u-sarah',
          name: 'Sarah Mahmoud',
          username: 'sarah_m',
          photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=80'
        },
        actionText: 'shared your post with the community',
        createdAt: new Date(now - 1000 * 60 * 60 * 5).toISOString(), // 5 hours ago
        isRead: true,
        targetUrl: '/feed'
      },
      {
        id: 'notif-5',
        type: 'like',
        actor: {
          _id: 'u-karim',
          name: 'Karim Adel',
          username: 'karim_adel',
          photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'
        },
        actionText: 'liked your photo',
        createdAt: new Date(now - 1000 * 60 * 60 * 24).toISOString(), // 1 day ago
        isRead: true,
        targetUrl: '/feed'
      },
      {
        id: 'notif-6',
        type: 'comment',
        actor: {
          _id: 'u-mariam',
          name: 'Mariam Youssef',
          username: 'mariam_y',
          photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80'
        },
        actionText: 'commented on your post',
        detail: '"All the best with your project presentation! Well done."',
        createdAt: new Date(now - 1000 * 60 * 60 * 48).toISOString(), // 2 days ago
        isRead: true,
        targetUrl: '/feed'
      }
    ];
  }

  private loadInitial(): AppNotification[] {
    if (!this.isBrowser) return this.getSeedNotifications();
    try {
      const stored = localStorage.getItem(this.storageKey);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch {
      // fallback to default
    }
    const seed = this.getSeedNotifications();
    this.persist(seed);
    return seed;
  }

  private persist(items: AppNotification[]): void {
    if (this.isBrowser) {
      try {
        localStorage.setItem(this.storageKey, JSON.stringify(items));
      } catch {
        // ignore quota errors
      }
    }
  }

  markAsRead(id: string): void {
    this.notifications.update(list => {
      const updated = list.map(item => item.id === id ? { ...item, isRead: true } : item);
      this.persist(updated);
      return updated;
    });
  }

  markAsUnread(id: string): void {
    this.notifications.update(list => {
      const updated = list.map(item => item.id === id ? { ...item, isRead: false } : item);
      this.persist(updated);
      return updated;
    });
  }

  toggleRead(id: string): void {
    this.notifications.update(list => {
      const updated = list.map(item => item.id === id ? { ...item, isRead: !item.isRead } : item);
      this.persist(updated);
      return updated;
    });
  }

  markAllAsRead(): void {
    this.notifications.update(list => {
      const updated = list.map(item => ({ ...item, isRead: true }));
      this.persist(updated);
      return updated;
    });
  }

  deleteNotification(id: string): void {
    this.notifications.update(list => {
      const updated = list.filter(item => item.id !== id);
      this.persist(updated);
      return updated;
    });
  }

  clearAll(): void {
    this.notifications.set([]);
    this.persist([]);
  }

  resetDemo(): void {
    const seed = this.getSeedNotifications();
    this.notifications.set(seed);
    this.persist(seed);
  }
}
