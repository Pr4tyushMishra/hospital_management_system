import Setting from '../models/Setting.js';

export class SettingService {
  async getAllSettings() {
    const settings = await Setting.find();
    const result = {
      hospitalName: 'CarePulse Super Specialty Hospital & Research Institute',
      tagline: 'Leading the Future of Compassionate Clinical Excellence',
      emergencyPhone: '+1 (800) 555-CARE (2273)',
      generalPhone: '+1 (555) 019-2834',
      email: 'contact@carepulse-hospital.org',
      address: '742 Healthcare Boulevard, Medical District, Springfield, IL 62701',
      taxRatePercent: 8,
      cancellationCutoffHours: 4,
    };

    settings.forEach((s) => {
      result[s.key] = s.value;
    });

    return result;
  }

  async updateSettings(newSettings) {
    const promises = Object.entries(newSettings).map(([key, value]) =>
      Setting.findOneAndUpdate(
        { key },
        { key, value },
        { upsert: true, new: true, setDefaultsOnInsert: true }
      )
    );

    await Promise.all(promises);
    return this.getAllSettings();
  }
}

export const settingService = new SettingService();
export default settingService;
