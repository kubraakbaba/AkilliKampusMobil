import AsyncStorage from '@react-native-async-storage/async-storage';

import type { PublishedAnnouncement } from '../../application/types/PublishedAnnouncement';

const STORAGE_KEY = '@akilli_kampus_announcements';

export class AnnouncementStorage {
  static async saveAnnouncements(
    announcements: PublishedAnnouncement[],
  ): Promise<void> {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(announcements));
  }

  static async getAnnouncements(): Promise<PublishedAnnouncement[]> {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);

    if (!raw) {
      return [];
    }

    return JSON.parse(raw) as PublishedAnnouncement[];
  }

  static async clearAnnouncements(): Promise<void> {
    await AsyncStorage.removeItem(STORAGE_KEY);
  }
}
