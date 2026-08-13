import BaseApiService from './BaseApiService';
import { mockNotifications } from './mockData';

class NotificationsService extends BaseApiService {
  constructor() {
    super('/notifications', mockNotifications, 'Notification');
  }

  async markAsRead(id) {
    try {
      const response = await this.patch(`${id}/read`, {});
      return response;
    } catch (error) {
      if (this.useMock) {
        const notif = this.mockData.find((n) => n._id === id);
        if (notif) notif.readAt = new Date().toISOString();
        return { success: true, data: notif };
      }
      throw error;
    }
  }

  async markAllAsRead() {
    if (this.useMock) {
      this.mockData.forEach((n) => {
        n.readAt = new Date().toISOString();
      });
      return { success: true, message: 'All notifications marked as read' };
    }
    return this.patch('read-all', {});
  }
}

export const notificationsService = new NotificationsService();
export default notificationsService;
