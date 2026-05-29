export class Teacher {
  readonly name = 'Öğretmen';
  private readonly notificationType = 'email';

  getNotificationType(): string {
    return this.notificationType;
  }
}
