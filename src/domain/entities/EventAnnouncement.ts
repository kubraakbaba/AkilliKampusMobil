import type { IAnnouncement } from './IAnnouncement';

export class EventAnnouncement implements IAnnouncement {
  getTitle(): string {
    return 'Etkinlik Duyurusu';
  }

  getMessage(): string {
    return 'Kampüs etkinliği yayınlandı';
  }
}
