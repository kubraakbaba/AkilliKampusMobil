import type { INotification } from '../interfaces/INotification';

export class PushNotification implements INotification {
  send(message: string): void {
    console.log('Mobil bildirimi gönderildi:');
    console.log(message);
  }
}
