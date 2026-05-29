export class Student {
  readonly name = 'Öğrenci';
  private readonly notificationType = 'sms';

  getNotificationType(): string {
    return this.notificationType;
  }
}
