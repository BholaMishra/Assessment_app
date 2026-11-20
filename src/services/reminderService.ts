import notifee, {
  AndroidImportance,
  AndroidNotificationSetting,
  AuthorizationStatus,
  TriggerType,
} from '@notifee/react-native';
import type { TimestampTrigger } from '@notifee/react-native';
import { Platform } from 'react-native';
import { storage } from './storage';
import type { Reminder, Medicine } from '../types';
const KEY = 'medicine-reminders';
const times = { morning: [8, 0], afternoon: [13, 0], night: [20, 0] } as const;
export const reminderService = {
  async list() {
    return storage.get<Reminder[]>(KEY, []);
  },
  async schedule(
    medicine: Medicine,
    timing: 'morning' | 'afternoon' | 'night',
  ) {
    const permission = await notifee.requestPermission();
    if (permission.authorizationStatus < AuthorizationStatus.AUTHORIZED)
      throw new Error('Notification permission was not granted.');
    await notifee.createChannel({
      id: 'medicine-reminders',
      name: 'Medicine reminders',
      importance: AndroidImportance.HIGH,
    });
    if (Platform.OS === 'android') {
      const settings = await notifee.getNotificationSettings();
      if (settings.android.alarm !== AndroidNotificationSetting.ENABLED) {
        await notifee.openAlarmPermissionSettings();
        throw new Error(
          'Please allow Alarms & reminders for Tapza Care, then tap Set reminder again.',
        );
      }
    }
    const id = `${medicine.id}-${timing}`;
    const all = await this.list();
    const previous = all.find(x => x.id === id);
    if (previous)
      for (const oldId of previous.notificationIds)
        await notifee.cancelTriggerNotification(oldId);
    const [hour, minute] = times[timing];
    const now = new Date();
    const first = new Date();
    first.setHours(hour, minute, 0, 0);
    if (first <= now) first.setDate(first.getDate() + 1);
    const days = Math.max(1, Math.min(medicine.days, 30));
    const pending = await notifee.getTriggerNotifications();
    if (pending.length + days > 50)
      throw new Error(
        'Too many reminders are already scheduled. Disable an old reminder and try again.',
      );
    const notificationIds: string[] = [];
    for (let day = 0; day < days; day++) {
      const trigger: TimestampTrigger = {
        type: TriggerType.TIMESTAMP,
        timestamp: first.getTime() + day * 24 * 60 * 60 * 1000,
        alarmManager: { allowWhileIdle: true },
      };
      const notificationId = await notifee.createTriggerNotification(
        {
          title: `Time for ${medicine.name}`,
          body: `${medicine.dose} · ${timing} dose`,
          android: {
            channelId: 'medicine-reminders',
            pressAction: { id: 'default' },
          },
        },
        trigger,
      );
      notificationIds.push(notificationId);
    }
    const reminder: Reminder = {
      id,
      medicineId: medicine.id,
      medicine: medicine.name,
      dose: medicine.dose,
      timing,
      days,
      enabled: true,
      notificationIds,
    };
    await storage.set(KEY, [reminder, ...all.filter(x => x.id !== id)]);
    return reminder;
  },
  async cancel(reminder: Reminder) {
    for (const id of reminder.notificationIds)
      await notifee.cancelTriggerNotification(id);
    const all = await this.list();
    await storage.set(
      KEY,
      all.filter(x => x.id !== reminder.id),
    );
  },
};
