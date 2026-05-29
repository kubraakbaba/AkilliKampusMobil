import type { INotification } from '../interfaces/INotification';

export class SMSNotification implements INotification {
  send(message: string): void {
    console.log('SMS bildirimi gönderildi:');
    console.log(message);
  }
}
