import authService from '../services/auth.service.js';
import ApiResponse from '../utils/apiResponse.js';
import asyncHandler from '../utils/asyncHandler.js';

export class AuthController {
  register = asyncHandler(async (req, res) => {
    const result = await authService.registerPatient(req.body);
    return ApiResponse.created(res, result, 'Patient registration successful');
  });

  login = asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    const result = await authService.login(email, password);
    return ApiResponse.success(res, result, 'Login successful');
  });

  refresh = asyncHandler(async (req, res) => {
    const refreshToken = req.body.refreshToken || req.cookies?.refreshToken;
    const tokens = await authService.refreshToken(refreshToken);
    return ApiResponse.success(res, tokens, 'Token refreshed successfully');
  });

  logout = asyncHandler(async (req, res) => {
    return ApiResponse.success(res, null, 'Logged out successfully');
  });

  getMe = asyncHandler(async (req, res) => {
    const me = await authService.getMe(req.user.id);
    return ApiResponse.success(res, me, 'Current user profile retrieved');
  });

  changePassword = asyncHandler(async (req, res) => {
    const { currentPassword, newPassword } = req.body;
    const result = await authService.changePassword(req.user.id, currentPassword, newPassword);
    return ApiResponse.success(res, result, 'Password changed successfully');
  });
}

export const authController = new AuthController();
export default authController;
