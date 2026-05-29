import type { IObserver } from '../interfaces/IObserver';
import type { AnnouncementPayload } from './AnnouncementPublisher';

export class CampusUserObserver implements IObserver<AnnouncementPayload> {
  constructor(private readonly userName: string) {}

  update(data: AnnouncementPayload): void {
    console.log(`${this.userName} yeni duyuruyu aldı:`);
    console.log(data.message);
  }
}
