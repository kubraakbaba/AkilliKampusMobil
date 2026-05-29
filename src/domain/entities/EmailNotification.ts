import type { INotification } from '../interfaces/INotification';

export class EmailNotification implements INotification {
  send(message: string): void {
    console.log('Email bildirimi gönderildi:');
    console.log(message);
  }
}
