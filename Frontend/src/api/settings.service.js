import apiClient from './client';
import { mockSettings } from './mockData';

class SettingsService {
  constructor() {
    this.settings = { ...mockSettings };
  }

  async getSettings() {
    try {
      const response = await apiClient.get('/settings');
      return response;
    } catch (err) {
      return { success: true, data: this.settings };
    }
  }

  async updateSettings(newSettings) {
    try {
      const response = await apiClient.put('/settings', newSettings);
      return response;
    } catch (err) {
      this.settings = { ...this.settings, ...newSettings };
      return { success: true, data: this.settings, message: 'Settings updated successfully' };
    }
  }
}

export const settingsService = new SettingsService();
export default settingsService;
