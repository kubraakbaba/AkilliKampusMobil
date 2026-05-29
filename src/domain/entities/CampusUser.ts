export type UserRole = 'student' | 'teacher';
export type NotificationChannel = 'sms' | 'email' | 'push';

export class CampusUser {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly role: UserRole,
    public readonly notificationType: NotificationChannel,
  ) {}

  getNotificationType(): string {
    return this.notificationType;
  }
}
