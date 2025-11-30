import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  useColorScheme,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, borderRadius, fontSize, spacing } from '@/constants/theme';

interface EventCardProps {
  id: string;
  title: string;
  date: Date;
  time?: string;
  location?: string;
  color: string;
  calendarName?: string;
  onPress?: () => void;
}

export function EventCard({
  title,
  date,
  time,
  location,
  color,
  calendarName,
  onPress,
}: EventCardProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  const formattedDate = new Intl.DateTimeFormat('ko-KR', {
    month: 'short',
    day: 'numeric',
    weekday: 'short',
  }).format(date);

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      style={[
        styles.container,
        { backgroundColor: colors.card, borderColor: colors.border },
      ]}
    >
      <View style={[styles.colorBar, { backgroundColor: color }]} />
      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.text }]} numberOfLines={1}>
          {title}
        </Text>
        <Text style={[styles.date, { color: colors.textMuted }]}>
          {formattedDate}
          {time && ` ${time}`}
        </Text>
        {location && (
          <View style={styles.locationRow}>
            <Ionicons name="location-outline" size={14} color={colors.textMuted} />
            <Text
              style={[styles.location, { color: colors.textMuted }]}
              numberOfLines={1}
            >
              {location}
            </Text>
          </View>
        )}
        {calendarName && (
          <View style={styles.calendarRow}>
            <View style={[styles.calendarDot, { backgroundColor: color }]} />
            <Text style={[styles.calendarName, { color: colors.textMuted }]}>
              {calendarName}
            </Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    overflow: 'hidden',
  },
  colorBar: {
    width: 4,
  },
  content: {
    flex: 1,
    padding: spacing.md,
  },
  title: {
    fontSize: fontSize.md,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  date: {
    fontSize: fontSize.sm,
    marginBottom: spacing.xs,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginBottom: spacing.xs,
  },
  location: {
    fontSize: fontSize.sm,
    flex: 1,
  },
  calendarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: spacing.xs,
  },
  calendarDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  calendarName: {
    fontSize: fontSize.xs,
  },
});
