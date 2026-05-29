import { useCallback, useMemo, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { announcementService } from '../../application/services/announcementServiceInstance';
import type {
  AnnouncementType,
  PublishedAnnouncement,
} from '../../application/types/PublishedAnnouncement';
import { AnnouncementStorage } from '../../infrastructure/storage/AnnouncementStorage';
import { UserStorage } from '../../infrastructure/storage/UserStorage';
import { AnnouncementListCard } from '../components/AnnouncementListCard';
import { FormTextInput } from '../components/FormTextInput';
import { OptionChips } from '../components/OptionChips';
import { PrimaryButton } from '../components/PrimaryButton';
import { SectionHeader } from '../components/SectionHeader';
import { getAnnouncementMeta } from '../utils/announcementMeta';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';

const ANNOUNCEMENT_TYPE_OPTIONS: { label: string; value: AnnouncementType }[] = [
  { label: 'Sınav', value: 'exam' },
  { label: 'Etkinlik', value: 'event' },
];

export function AnnouncementsScreen() {
  const [announcements, setAnnouncements] = useState<PublishedAnnouncement[]>([]);
  const [announcementType, setAnnouncementType] =
    useState<AnnouncementType>('exam');
  const [announcementMessage, setAnnouncementMessage] = useState('');

  const loadAnnouncements = useCallback(async () => {
    const stored = await AnnouncementStorage.getAnnouncements();
    setAnnouncements(stored);
  }, []);

  const syncUsers = useCallback(async () => {
    const storedUsers = await UserStorage.getUsers();
    announcementService.clearRegisteredUsers();
    storedUsers.forEach((user) => announcementService.registerUser(user));
  }, []);

  useFocusEffect(
    useCallback(() => {
      syncUsers();
      loadAnnouncements();
    }, [loadAnnouncements, syncUsers]),
  );

  const handlePublishAnnouncement = useCallback(async () => {
    const users = await UserStorage.getUsers();

    if (users.length === 0) {
      Alert.alert('Uyarı', 'Önce Kullanıcılar sekmesinden en az bir kullanıcı ekleyin.');
      return;
    }

    await syncUsers();

    console.log('--- Duyuru Yayınlama Başlatıldı ---');

    const published = announcementService.publishAnnouncement(
      announcementType,
      announcementMessage,
    );

    if (published) {
      const updatedAnnouncements = [published, ...announcements];
      setAnnouncements(updatedAnnouncements);
      await AnnouncementStorage.saveAnnouncements(updatedAnnouncements);
      setAnnouncementMessage('');
    }

    console.log('--- Duyuru Yayınlama Tamamlandı ---');
  }, [
    announcementMessage,
    announcementType,
    announcements,
    syncUsers,
  ]);

  const sortedAnnouncements = useMemo(() => announcements, [announcements]);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <Text style={styles.title}>Duyurular</Text>
          <Text style={styles.subtitle}>Duyuru oluşturun ve paylaşılanları görüntüleyin</Text>
        </View>

        <SectionHeader title="Duyuru Oluştur" />
        <View style={styles.formCard}>
          <OptionChips
            label="Duyuru Türü"
            options={ANNOUNCEMENT_TYPE_OPTIONS}
            selected={announcementType}
            onSelect={setAnnouncementType}
          />
          <FormTextInput
            label="Mesaj"
            value={announcementMessage}
            onChangeText={setAnnouncementMessage}
            placeholder="Duyuru mesajınızı yazın..."
            multiline
          />
          <PrimaryButton
            title="Duyuruyu Yayınla"
            onPress={handlePublishAnnouncement}
          />
        </View>

        <SectionHeader title="Tüm Duyurular" />
        {sortedAnnouncements.length === 0 ? (
          <Text style={styles.emptyText}>
            Henüz paylaşılmış duyuru bulunmuyor
          </Text>
        ) : (
          sortedAnnouncements.map((item) => {
            const meta = getAnnouncementMeta(item.announcementType);
            return (
              <AnnouncementListCard
                key={item.id}
                title={item.title}
                description={item.message}
                date={item.date}
                iconName={meta.iconName}
                accentColor={meta.accentColor}
              />
            );
          })
        )}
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
  header: {
    marginBottom: spacing.lg,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.secondary,
    marginBottom: spacing.sm,
  },
  subtitle: {
    fontSize: 15,
    color: colors.textMuted,
    lineHeight: 22,
  },
  formCard: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: spacing.md,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 2,
  },
  emptyText: {
    fontSize: 15,
    color: colors.textMuted,
    fontStyle: 'italic',
    textAlign: 'center',
    marginTop: spacing.md,
  },
});
