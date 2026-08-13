import BaseService from './base.service.js';
import Notification from '../models/Notification.js';

export class NotificationService extends BaseService {
  constructor() {
    super(Notification, 'Notification');
  }

  async markAsRead(id, userId) {
    const notif = await Notification.findOneAndUpdate(
      { _id: id, userId },
      { readAt: new Date() },
      { new: true }
    );
    return notif;
  }

  async markAllAsRead(userId) {
    await Notification.updateMany(
      { userId, readAt: null },
      { $set: { readAt: new Date() } }
    );
    return { success: true, message: 'All notifications marked as read' };
  }
}

export const notificationService = new NotificationService();
export default notificationService;
