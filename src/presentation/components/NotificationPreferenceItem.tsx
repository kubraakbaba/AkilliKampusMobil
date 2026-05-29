import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';

export type NotificationPreferenceType = 'email' | 'sms' | 'push';

type NotificationPreferenceItemProps = {
  label: string;
  value: NotificationPreferenceType;
  iconName: keyof typeof Ionicons.glyphMap;
  accentColor: string;
  selected: boolean;
  onSelect: (value: NotificationPreferenceType) => void;
};

export function NotificationPreferenceItem({
  label,
  value,
  iconName,
  accentColor,
  selected,
  onSelect,
}: NotificationPreferenceItemProps) {
  return (
    <Pressable
      style={[styles.item, selected && styles.itemSelected]}
      onPress={() => onSelect(value)}
    >
      <View style={[styles.iconBadge, { backgroundColor: accentColor }]}>
        <Ionicons name={iconName} size={20} color={colors.buttonText} />
      </View>
      <Text style={[styles.label, selected && styles.labelSelected]}>{label}</Text>
      {selected && (
        <Ionicons name="checkmark-circle" size={22} color={colors.primary} />
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 14,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  itemSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryLight,
  },
  iconBadge: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  label: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  labelSelected: {
    color: colors.primary,
  },
});
