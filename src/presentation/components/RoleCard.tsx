import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';

type RoleCardProps = {
  title: string;
  notificationLabel: string;
  accentColor: string;
  iconName: keyof typeof Ionicons.glyphMap;
};

export function RoleCard({
  title,
  notificationLabel,
  accentColor,
  iconName,
}: RoleCardProps) {
  return (
    <View style={styles.card}>
      <View style={[styles.iconBadge, { backgroundColor: accentColor }]}>
        <Ionicons name={iconName} size={28} color={colors.buttonText} />
      </View>
      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.notification}>
          Bildirim:{' '}
          <Text style={styles.notificationValue}>{notificationLabel}</Text>
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  iconBadge: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 6,
  },
  notification: {
    fontSize: 14,
    color: colors.textMuted,
  },
  notificationValue: {
    fontWeight: '700',
    color: colors.text,
  },
});
