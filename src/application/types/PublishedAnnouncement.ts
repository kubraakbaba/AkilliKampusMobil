export type AnnouncementType = 'exam' | 'event';

export type PublishedAnnouncement = {
  id: string;
  title: string;
  message: string;
  date: string;
  announcementType: AnnouncementType;
};
