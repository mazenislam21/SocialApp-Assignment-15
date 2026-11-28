import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { NotificationService } from '../../core/services/notification.service';
import { AppNotification, NotificationType } from '../../core/models/notification.model';
import { TimeAgoPipe } from '../../shared/pipes/time-ago.pipe';

type FilterType = 'all' | 'unread' | 'like' | 'comment' | 'follow';

@Component({
  selector: 'app-notifications',
  standalone: true,
  imports: [CommonModule, RouterModule, TimeAgoPipe],
  templateUrl: './notifications.component.html'
})
export class NotificationsComponent {
  notificationService = inject(NotificationService);
  private router = inject(Router);

  activeFilter = signal<FilterType>('all');

  filteredNotifications = computed(() => {
    const all = this.notificationService.notifications();
    const filter = this.activeFilter();

    switch (filter) {
      case 'unread':
        return all.filter(n => !n.isRead);
      case 'like':
        return all.filter(n => n.type === 'like');
      case 'comment':
        return all.filter(n => n.type === 'comment');
      case 'follow':
        return all.filter(n => n.type === 'follow');
      case 'all':
      default:
        return all;
    }
  });

  unreadLikesCount = computed(() => {
    return this.notificationService.notifications().filter(n => n.type === 'like' && !n.isRead).length;
  });

  unreadCommentsCount = computed(() => {
    return this.notificationService.notifications().filter(n => n.type === 'comment' && !n.isRead).length;
  });

  unreadFollowsCount = computed(() => {
    return this.notificationService.notifications().filter(n => n.type === 'follow' && !n.isRead).length;
  });

  setFilter(filter: FilterType): void {
    this.activeFilter.set(filter);
  }

  onNotificationClick(notification: AppNotification): void {
    if (!notification.isRead) {
      this.notificationService.markAsRead(notification.id);
    }
    if (notification.targetUrl) {
      this.router.navigateByUrl(notification.targetUrl);
    }
  }

  toggleRead(notification: AppNotification, event: Event): void {
    event.stopPropagation();
    this.notificationService.toggleRead(notification.id);
  }

  deleteNotification(notification: AppNotification, event: Event): void {
    event.stopPropagation();
    this.notificationService.deleteNotification(notification.id);
  }

  markAllAsRead(): void {
    this.notificationService.markAllAsRead();
  }

  clearAll(): void {
    if (confirm('Are you sure you want to clear all notifications?')) {
      this.notificationService.clearAll();
    }
  }

  resetDemo(): void {
    this.notificationService.resetDemo();
  }
}
