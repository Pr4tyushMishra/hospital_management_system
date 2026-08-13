import BaseController from './base.controller.js';
import notificationService from '../services/notification.service.js';
import ApiResponse from '../utils/apiResponse.js';
import asyncHandler from '../utils/asyncHandler.js';

export class NotificationController extends BaseController {
  constructor() {
    super(notificationService);
  }

  list = asyncHandler(async (req, res) => {
    const filter = { userId: req.user.id };
    if (req.query.unread === 'true') {
      filter.readAt = null;
    }
    const { data, meta } = await notificationService.find(filter, req.query, []);
    return ApiResponse.paginated(res, data, meta, 'Notifications retrieved');
  });

  markRead = asyncHandler(async (req, res) => {
    const notif = await notificationService.markAsRead(req.params.id, req.user.id);
    return ApiResponse.success(res, notif, 'Notification marked as read');
  });

  markAllRead = asyncHandler(async (req, res) => {
    const result = await notificationService.markAllAsRead(req.user.id);
    return ApiResponse.success(res, result, 'All notifications marked as read');
  });
}

export const notificationController = new NotificationController();
export default notificationController;
