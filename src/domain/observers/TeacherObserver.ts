import type { IObserver } from '../interfaces/IObserver';
import type { AnnouncementPayload } from './AnnouncementPublisher';

export class TeacherObserver implements IObserver<AnnouncementPayload> {
  update(data: AnnouncementPayload): void {
    console.log('Öğretmen yeni duyuruyu aldı:');
    console.log(data.message);
  }
}
