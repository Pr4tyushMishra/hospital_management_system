import settingService from '../services/setting.service.js';
import ApiResponse from '../utils/apiResponse.js';
import asyncHandler from '../utils/asyncHandler.js';

export class SettingController {
  getSettings = asyncHandler(async (req, res) => {
    const settings = await settingService.getAllSettings();
    return ApiResponse.success(res, settings, 'System settings retrieved');
  });

  updateSettings = asyncHandler(async (req, res) => {
    const updated = await settingService.updateSettings(req.body);
    return ApiResponse.success(res, updated, 'System settings updated successfully');
  });
}

export const settingController = new SettingController();
export default settingController;
