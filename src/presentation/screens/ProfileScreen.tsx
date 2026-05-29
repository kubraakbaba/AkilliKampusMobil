import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  NotificationPreferenceItem,
  type NotificationPreferenceType,
} from '../components/NotificationPreferenceItem';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';

const NOTIFICATION_LABELS: Record<NotificationPreferenceType, string> = {
  email: 'Email',
  sms: 'SMS',
  push: 'Mobil Bildirim',
};

export function ProfileScreen() {
  const [preference, setPreference] =
    useState<NotificationPreferenceType>('sms');

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Profil</Text>
          <Text style={styles.subtitle}>Hesap ve bildirim ayarlarınız</Text>
        </View>

        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={36} color={colors.primary} />
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Ad:</Text>
            <Text style={styles.infoValue}>Öğrenci Kullanıcı</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Rol:</Text>
            <Text style={styles.infoValue}>Öğrenci</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Bildirim tercihi:</Text>
            <Text style={styles.infoValue}>{NOTIFICATION_LABELS[preference]}</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Bildirim Tercihi Seçin</Text>

        <NotificationPreferenceItem
          label="Email"
          value="email"
          iconName="mail"
          accentColor={colors.email}
          selected={preference === 'email'}
          onSelect={setPreference}
        />
        <NotificationPreferenceItem
          label="SMS"
          value="sms"
          iconName="chatbubble"
          accentColor={colors.sms}
          selected={preference === 'sms'}
          onSelect={setPreference}
        />
        <NotificationPreferenceItem
          label="Mobil Bildirim"
          value="push"
          iconName="phone-portrait"
          accentColor={colors.push}
          selected={preference === 'push'}
          onSelect={setPreference}
        />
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
    paddingBottom: spacing.xl,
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
  profileCard: {
    backgroundColor: colors.surface,
    borderRadius: 20,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: spacing.sm,
  },
  infoLabel: {
    width: 130,
    fontSize: 15,
    color: colors.textMuted,
    fontWeight: '500',
  },
  infoValue: {
    flex: 1,
    fontSize: 15,
    color: colors.text,
    fontWeight: '700',
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.secondary,
    marginBottom: spacing.md,
  },
});
