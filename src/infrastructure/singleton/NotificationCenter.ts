import { NotificationFactory } from '../../domain/factories/NotificationFactory';

const NOTIFICATION_CHANNELS = ['email', 'sms', 'push'] as const;

export class NotificationCenter {
  private static instance: NotificationCenter | null = null;

  private constructor() {}

  static getInstance(): NotificationCenter {
    if (!NotificationCenter.instance) {
      NotificationCenter.instance = new NotificationCenter();
    }
    return NotificationCenter.instance;
  }

  sendNotification(type: string, message: string): void {
    const notification = NotificationFactory.createNotification(type);
    notification.send(message);
  }

  sendAll(message: string): void {
    NOTIFICATION_CHANNELS.forEach((channel) => {
      this.sendNotification(channel, message);
    });
  }
}
