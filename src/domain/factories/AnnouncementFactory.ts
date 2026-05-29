import type { IAnnouncement } from '../entities/IAnnouncement';
import { ExamAnnouncement } from '../entities/ExamAnnouncement';
import { EventAnnouncement } from '../entities/EventAnnouncement';

export class AnnouncementFactory {
  static createAnnouncement(type: string): IAnnouncement {
    switch (type) {
      case 'exam':
        return new ExamAnnouncement();
      case 'event':
        return new EventAnnouncement();
      default:
        throw new Error(`Desteklenmeyen duyuru tipi: ${type}`);
    }
  }
}
