import type { IAnnouncement } from './IAnnouncement';

export class ExamAnnouncement implements IAnnouncement {
  getTitle(): string {
    return 'Sınav Duyurusu';
  }

  getMessage(): string {
    return 'Sınav tarihi güncellendi';
  }
}
