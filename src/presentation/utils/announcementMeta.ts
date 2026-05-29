import { Ionicons } from '@expo/vector-icons';

import type { AnnouncementType } from '../../application/types/PublishedAnnouncement';
import { colors } from '../theme/colors';

export function getAnnouncementMeta(type: AnnouncementType | string) {
  if (type === 'exam') {
    return {
      iconName: 'document-text' as keyof typeof Ionicons.glyphMap,
      accentColor: colors.exam,
    };
  }

  return {
    iconName: 'calendar' as keyof typeof Ionicons.glyphMap,
    accentColor: colors.event,
  };
}
