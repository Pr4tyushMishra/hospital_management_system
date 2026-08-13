import BaseController from './base.controller.js';
import userService from '../services/user.service.js';
import ApiResponse from '../utils/apiResponse.js';
import asyncHandler from '../utils/asyncHandler.js';

export class UserController extends BaseController {
  constructor() {
    super(userService);
  }

  buildFilter(req) {
    const filter = {};
    if (req.query.role) {
      filter.role = req.query.role;
    }
    if (req.query.status) {
      filter.status = req.query.status;
    }
    if (req.query.search) {
      filter.$or = [
        { name: { $regex: req.query.search, $options: 'i' } },
        { email: { $regex: req.query.search, $options: 'i' } },
      ];
    }
    return filter;
  }

  createStaff = asyncHandler(async (req, res) => {
    const user = await userService.createAdminOrStaff(req.body);
    return ApiResponse.created(res, user, 'Staff user provisioned successfully');
  });

  updatePermissions = asyncHandler(async (req, res) => {
    const user = await userService.updatePermissions(req.params.id, req.body.permissions);
    return ApiResponse.success(res, user, 'Permissions updated successfully');
  });

  toggleStatus = asyncHandler(async (req, res) => {
    const user = await userService.toggleStatus(req.params.id, req.body.status);
    return ApiResponse.success(res, user, `User status changed to ${req.body.status}`);
  });
}

export const userController = new UserController();
export default userController;
