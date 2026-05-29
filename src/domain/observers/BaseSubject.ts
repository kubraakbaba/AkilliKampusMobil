import type { IObserver } from '../interfaces/IObserver';
import type { ISubject } from '../interfaces/ISubject';

export abstract class BaseSubject<T = unknown> implements ISubject<T> {
  private readonly observers: IObserver<T>[] = [];

  attach(observer: IObserver<T>): void {
    this.observers.push(observer);
  }

  detach(observer: IObserver<T>): void {
    const index = this.observers.indexOf(observer);
    if (index >= 0) {
      this.observers.splice(index, 1);
    }
  }

  notify(data: T): void {
    this.observers.forEach((observer) => observer.update(data));
  }
}
