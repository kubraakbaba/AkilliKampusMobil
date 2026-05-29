import { RoleType } from '../entities/RoleType';
import type { NotificationChannel, UserRole } from '../entities/CampusUser';

export class RoleFactory {
  static createLabel(role: RoleType): string {
    switch (role) {
      case RoleType.Student:
        return 'Öğrenci';
      case RoleType.Teacher:
        return 'Öğretmen';
    }
  }

  static createLabelFromRole(role: UserRole): string {
    return role === 'student' ? 'Öğrenci' : 'Öğretmen';
  }

  static getNotificationLabel(channel: NotificationChannel): string {
    switch (channel) {
      case 'sms':
        return 'SMS';
      case 'email':
        return 'Email';
      case 'push':
        return 'Mobil Bildirim';
    }
  }
}
