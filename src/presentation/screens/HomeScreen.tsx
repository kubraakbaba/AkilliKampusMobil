import { useCallback, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { PublishedAnnouncement } from '../../application/types/PublishedAnnouncement';
import { RoleFactory } from '../../domain/factories/RoleFactory';
import { AnnouncementStorage } from '../../infrastructure/storage/AnnouncementStorage';
import { UserStorage } from '../../infrastructure/storage/UserStorage';
import { SummaryCard } from '../components/SummaryCard';
import { SectionHeader } from '../components/SectionHeader';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';

function getLastAnnouncementTypeLabel(
  announcements: PublishedAnnouncement[],
): string {
  if (announcements.length === 0) {
    return 'Yok';
  }

  const latest = announcements[0];
  return latest.announcementType === 'exam' ? 'Sınav' : 'Etkinlik';
}

function getActiveNotificationTypes(users: { notificationType: string }[]): string {
  if (users.length === 0) {
    return 'Yok';
  }

  const types = new Set(
    users.map((user) =>
      RoleFactory.getNotificationLabel(
        user.notificationType as 'sms' | 'email' | 'push',
      ),
    ),
  );

  return Array.from(types).join(', ');
}

export function HomeScreen() {
  const [userCount, setUserCount] = useState(0);
  const [announcementCount, setAnnouncementCount] = useState(0);
  const [lastAnnouncementType, setLastAnnouncementType] = useState('Yok');
  const [activeNotificationTypes, setActiveNotificationTypes] = useState('Yok');

  const loadSummary = useCallback(async () => {
    const users = await UserStorage.getUsers();
    const announcements = await AnnouncementStorage.getAnnouncements();

    setUserCount(users.length);
    setAnnouncementCount(announcements.length);
    setLastAnnouncementType(getLastAnnouncementTypeLabel(announcements));
    setActiveNotificationTypes(getActiveNotificationTypes(users));
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadSummary();
    }, [loadSummary]),
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.hero}>
          <Text style={styles.title}>Akıllı Kampüs Sistemi</Text>
        </View>

        <SectionHeader title="Özet" />
        <View style={styles.grid}>
          <SummaryCard
            title="Toplam Kullanıcı"
            value={`${userCount}`}
            iconName="people"
            accentColor={colors.student}
          />
          <SummaryCard
            title="Toplam Duyuru"
            value={`${announcementCount}`}
            iconName="megaphone"
            accentColor={colors.exam}
          />
          <SummaryCard
            title="Son Duyuru Türü"
            value={lastAnnouncementType}
            iconName="document-text"
            accentColor={colors.event}
          />
          <SummaryCard
            title="Aktif Bildirim Türleri"
            value={activeNotificationTypes}
            iconName="notifications"
            accentColor={colors.push}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.xxl,
  },
  hero: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    minHeight: 72,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.secondary,
    letterSpacing: -0.5,
    textAlign: 'center',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
});
