import type { IObserver } from '../interfaces/IObserver';
import type { AnnouncementPayload } from './AnnouncementPublisher';

export class StudentObserver implements IObserver<AnnouncementPayload> {
  update(data: AnnouncementPayload): void {
    console.log('Öğrenci yeni duyuruyu aldı:');
    console.log(data.message);
  }
}
