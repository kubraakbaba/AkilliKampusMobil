import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { RoleFactory } from '../../domain/factories/RoleFactory';
import type { CampusUser } from '../../domain/entities/CampusUser';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';

type SavedUserCardProps = {
  user: CampusUser;
};

export function SavedUserCard({ user }: SavedUserCardProps) {
  const isStudent = user.role === 'student';

  return (
    <View style={styles.card}>
      <View
        style={[
          styles.iconBadge,
          { backgroundColor: isStudent ? colors.student : colors.teacher },
        ]}
      >
        <Ionicons
          name={isStudent ? 'school' : 'briefcase'}
          size={22}
          color={colors.buttonText}
        />
      </View>
      <View style={styles.content}>
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.detail}>
          Rol: {RoleFactory.createLabelFromRole(user.role)}
        </Text>
        <Text style={styles.detail}>
          Bildirim: {RoleFactory.getNotificationLabel(user.notificationType)}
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
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.07,
    shadowRadius: 10,
    elevation: 3,
  },
  iconBadge: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  content: {
    flex: 1,
  },
  name: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 4,
  },
  detail: {
    fontSize: 14,
    color: colors.textMuted,
    lineHeight: 20,
  },
});
