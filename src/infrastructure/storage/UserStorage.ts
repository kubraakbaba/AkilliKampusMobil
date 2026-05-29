import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  CampusUser,
  type NotificationChannel,
  type UserRole,
} from '../../domain/entities/CampusUser';

const STORAGE_KEY = '@akilli_kampus_users';

export type StoredUser = {
  id: string;
  name: string;
  role: UserRole;
  notificationType: NotificationChannel;
};

export class UserStorage {
  static async saveUsers(users: CampusUser[]): Promise<void> {
    const data: StoredUser[] = users.map((user) => ({
      id: user.id,
      name: user.name,
      role: user.role,
      notificationType: user.notificationType,
    }));

    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  static async getUsers(): Promise<CampusUser[]> {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);

    if (!raw) {
      return [];
    }

    const parsed = JSON.parse(raw) as StoredUser[];

    return parsed.map(
      (user) =>
        new CampusUser(
          user.id,
          user.name,
          user.role,
          user.notificationType,
        ),
    );
  }

  static async clearUsers(): Promise<void> {
    await AsyncStorage.removeItem(STORAGE_KEY);
  }
}
