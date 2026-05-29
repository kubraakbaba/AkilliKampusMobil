import type { INotification } from '../interfaces/INotification';
import { EmailNotification } from '../entities/EmailNotification';
import { PushNotification } from '../entities/PushNotification';
import { SMSNotification } from '../entities/SMSNotification';

export class NotificationFactory {
  static createNotification(type: string): INotification {
    switch (type) {
      case 'email':
        return new EmailNotification();
      case 'sms':
        return new SMSNotification();
      case 'push':
        return new PushNotification();
      default:
        throw new Error(`Desteklenmeyen bildirim tipi: ${type}`);
    }
  }
}
