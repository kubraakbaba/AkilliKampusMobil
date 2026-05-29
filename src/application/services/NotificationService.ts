import { RoleFactory } from '../../domain/factories/RoleFactory';
import type { CampusUser } from '../../domain/entities/CampusUser';
import { NotificationCenter } from '../../infrastructure/singleton/NotificationCenter';
import type { Student } from '../../domain/entities/Student';
import type { Teacher } from '../../domain/entities/Teacher';

export class NotificationService {
  private readonly notificationCenter = NotificationCenter.getInstance();

  sendForUser(user: CampusUser, message: string): void {
    this.notificationCenter.sendNotification(user.getNotificationType(), message);
    console.log(
      `${user.name} için ${RoleFactory.getNotificationLabel(user.notificationType)} bildirimi gönderildi`,
    );
  }

  sendForStudent(student: Student, message: string): void {
    this.notificationCenter.sendNotification(student.getNotificationType(), message);
  }

  sendForTeacher(teacher: Teacher, message: string): void {
    this.notificationCenter.sendNotification(teacher.getNotificationType(), message);
  }

  sendPush(message: string): void {
    this.notificationCenter.sendNotification('push', message);
  }
}
