import { useCallback, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { announcementService } from '../../application/services/announcementServiceInstance';
import {
  CampusUser,
  type NotificationChannel,
  type UserRole,
} from '../../domain/entities/CampusUser';
import { UserStorage } from '../../infrastructure/storage/UserStorage';
import { FormTextInput } from '../components/FormTextInput';
import { OptionChips } from '../components/OptionChips';
import { OutlineButton } from '../components/OutlineButton';
import { PrimaryButton } from '../components/PrimaryButton';
import { SavedUserCard } from '../components/SavedUserCard';
import { SectionHeader } from '../components/SectionHeader';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';

const ROLE_OPTIONS = [
  { label: 'Öğrenci', value: 'student' as UserRole },
  { label: 'Öğretmen', value: 'teacher' as UserRole },
];

const NOTIFICATION_OPTIONS = [
  { label: 'SMS', value: 'sms' as NotificationChannel },
  { label: 'Email', value: 'email' as NotificationChannel },
  { label: 'Mobil Bildirim', value: 'push' as NotificationChannel },
];

export function UsersScreen() {
  const [users, setUsers] = useState<CampusUser[]>([]);
  const [userName, setUserName] = useState('');
  const [selectedRole, setSelectedRole] = useState<UserRole>('student');
  const [selectedNotification, setSelectedNotification] =
    useState<NotificationChannel>('sms');

  const loadUsers = useCallback(async () => {
    const storedUsers = await UserStorage.getUsers();
    announcementService.clearRegisteredUsers();
    storedUsers.forEach((user) => announcementService.registerUser(user));
    setUsers(storedUsers);
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadUsers();
    }, [loadUsers]),
  );

  const handleSaveUser = useCallback(async () => {
    const trimmedName = userName.trim();

    if (!trimmedName) {
      Alert.alert('Uyarı', 'Lütfen kullanıcı adı girin.');
      return;
    }

    const user = new CampusUser(
      `${Date.now()}`,
      trimmedName,
      selectedRole,
      selectedNotification,
    );

    announcementService.registerUser(user);
    const updatedUsers = [user, ...users];
    setUsers(updatedUsers);
    await UserStorage.saveUsers(updatedUsers);
    setUserName('');
    console.log(`${trimmedName} kullanıcısı kaydedildi.`);
  }, [selectedNotification, selectedRole, userName, users]);

  const handleClearUsers = useCallback(() => {
    Alert.alert(
      'Kullanıcıları Sil',
      'Tüm kayıtlı kullanıcılar silinsin mi?',
      [
        { text: 'İptal', style: 'cancel' },
        {
          text: 'Sil',
          style: 'destructive',
          onPress: async () => {
            await UserStorage.clearUsers();
            announcementService.clearRegisteredUsers();
            setUsers([]);
            console.log('Tüm kullanıcılar silindi.');
          },
        },
      ],
    );
  }, []);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <Text style={styles.title}>Kullanıcılar</Text>
          <Text style={styles.subtitle}>Kullanıcı ekleyin ve bildirim tercihlerini yönetin</Text>
        </View>

        <SectionHeader title="Kullanıcı Ekle" />
        <View style={styles.formCard}>
          <FormTextInput
            label="Kullanıcı Adı"
            value={userName}
            onChangeText={setUserName}
            placeholder="Örn: Ahmet Yılmaz"
          />
          <OptionChips
            label="Rol Seçimi"
            options={ROLE_OPTIONS}
            selected={selectedRole}
            onSelect={setSelectedRole}
          />
          <OptionChips
            label="Bildirim Tipi"
            options={NOTIFICATION_OPTIONS}
            selected={selectedNotification}
            onSelect={setSelectedNotification}
          />
          <PrimaryButton title="Kullanıcıyı Kaydet" onPress={handleSaveUser} />
        </View>

        <SectionHeader title="Kayıtlı Kullanıcılar" />
        {users.length === 0 ? (
          <Text style={styles.emptyText}>Henüz kullanıcı eklenmedi.</Text>
        ) : (
          users.map((user) => <SavedUserCard key={user.id} user={user} />)
        )}
        {users.length > 0 && (
          <OutlineButton
            title="Tüm Kullanıcıları Sil"
            onPress={handleClearUsers}
          />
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
    fontSize: 14,
    color: colors.textMuted,
    marginBottom: spacing.lg,
    fontStyle: 'italic',
  },
});
