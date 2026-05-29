import { AnnouncementFactory } from '../../domain/factories/AnnouncementFactory';
import { CampusUser } from '../../domain/entities/CampusUser';
import { Student } from '../../domain/entities/Student';
import { Teacher } from '../../domain/entities/Teacher';
import { AnnouncementPublisher } from '../../domain/observers/AnnouncementPublisher';
import { CampusUserObserver } from '../../domain/observers/CampusUserObserver';
import { StudentObserver } from '../../domain/observers/StudentObserver';
import { TeacherObserver } from '../../domain/observers/TeacherObserver';
import type {
  AnnouncementType,
  PublishedAnnouncement,
} from '../types/PublishedAnnouncement';
import { NotificationService } from './NotificationService';

type RegisteredUser = {
  user: CampusUser;
  observer: CampusUserObserver;
};

export class AnnouncementService {
  private readonly student = new Student();
  private readonly teacher = new Teacher();
  private readonly studentObserver = new StudentObserver();
  private readonly teacherObserver = new TeacherObserver();
  private readonly publisher = new AnnouncementPublisher();
  private readonly notificationService = new NotificationService();
  private readonly registeredUsers = new Map<string, RegisteredUser>();

  constructor() {
    // Demo senaryosu publishToObserver ile çalışır; kayıtlı kullanıcılar attach ile eklenir.
  }

  registerUser(user: CampusUser): void {
    if (this.registeredUsers.has(user.id)) {
      return;
    }

    const observer = new CampusUserObserver(user.name);
    this.registeredUsers.set(user.id, { user, observer });
    this.publisher.attach(observer);
  }

  clearRegisteredUsers(): void {
    this.registeredUsers.forEach(({ observer }) => {
      this.publisher.detach(observer);
    });
    this.registeredUsers.clear();
  }

  publishAnnouncement(
    type: AnnouncementType,
    customMessage: string,
  ): PublishedAnnouncement | null {
    const users = Array.from(this.registeredUsers.values());

    if (users.length === 0) {
      console.log('Yayın için kayıtlı kullanıcı bulunamadı.');
      return null;
    }

    const announcement = AnnouncementFactory.createAnnouncement(type);
    const message = customMessage.trim() || announcement.getMessage();
    const title = announcement.getTitle();
    const date = this.formatDate(new Date());

    console.log(`${title} oluşturuldu`);
    console.log('');

    this.publisher.notify({ message });

    users.forEach(({ user }) => {
      this.notificationService.sendForUser(user, message);
    });

    return {
      id: `${Date.now()}`,
      title,
      message,
      date,
      announcementType: type,
    };
  }

  runExamAnnouncementScenario(): void {
    const announcement = AnnouncementFactory.createAnnouncement('exam');
    const message = announcement.getMessage();

    console.log(`${announcement.getTitle()} oluşturuldu`);
    console.log('');

    this.publisher.publishToObserver(this.studentObserver, message);
    this.notificationService.sendForStudent(this.student, message);

    this.publisher.publishToObserver(this.teacherObserver, message);
    this.notificationService.sendForTeacher(this.teacher, message);
  }

  private formatDate(date: Date): string {
    return date.toLocaleDateString('tr-TR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  }
}
