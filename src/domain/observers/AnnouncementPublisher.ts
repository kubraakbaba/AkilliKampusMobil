import type { IObserver } from '../interfaces/IObserver';
import type { ISubject } from '../interfaces/ISubject';

export type AnnouncementPayload = {
  message: string;
};

export class AnnouncementPublisher implements ISubject<AnnouncementPayload> {
  private readonly observers: IObserver<AnnouncementPayload>[] = [];

  attach(observer: IObserver<AnnouncementPayload>): void {
    this.observers.push(observer);
  }

  detach(observer: IObserver<AnnouncementPayload>): void {
    const index = this.observers.indexOf(observer);
    if (index >= 0) {
      this.observers.splice(index, 1);
    }
  }

  notify(data: AnnouncementPayload): void {
    this.observers.forEach((observer) => observer.update(data));
  }

  publishAnnouncement(message: string): void {
    this.notify({ message });
  }

  publishToObserver(
    observer: IObserver<AnnouncementPayload>,
    message: string,
  ): void {
    observer.update({ message });
  }
}
