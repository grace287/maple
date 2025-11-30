import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  useColorScheme,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, maple, borderRadius, fontSize, spacing } from '@/constants/theme';

interface CalendarEvent {
  id: string;
  title: string;
  date: Date;
  color: string;
}

interface MonthlyCalendarProps {
  events?: CalendarEvent[];
  onDatePress?: (date: Date) => void;
  onEventPress?: (event: CalendarEvent) => void;
}

const DAYS = ['일', '월', '화', '수', '목', '금', '토'];
const MONTHS = [
  '1월', '2월', '3월', '4월', '5월', '6월',
  '7월', '8월', '9월', '10월', '11월', '12월',
];

export function MonthlyCalendar({
  events = [],
  onDatePress,
}: MonthlyCalendarProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const [currentDate, setCurrentDate] = useState(new Date());

  const { year, month, days, firstDayIndex } = useMemo(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const firstDayIndex = firstDay.getDay();
    const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

    return { year, month, days, firstDayIndex };
  }, [currentDate]);

  const goToToday = () => setCurrentDate(new Date());
  const goToPrevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const goToNextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  const getEventsForDate = (day: number) => {
    return events.filter((event) => {
      const eventDate = new Date(event.date);
      return (
        eventDate.getFullYear() === year &&
        eventDate.getMonth() === month &&
        eventDate.getDate() === day
      );
    });
  };

  const isToday = (day: number) => {
    const today = new Date();
    return (
      today.getFullYear() === year &&
      today.getMonth() === month &&
      today.getDate() === day
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.card, borderColor: colors.border }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={goToToday} style={styles.todayButton}>
          <Text style={[styles.todayButtonText, { color: maple.primary }]}>오늘</Text>
        </TouchableOpacity>
        
        <View style={styles.navigation}>
          <TouchableOpacity onPress={goToPrevMonth} style={styles.navButton}>
            <Ionicons name="chevron-back" size={24} color={colors.text} />
          </TouchableOpacity>
          <Text style={[styles.monthText, { color: colors.text }]}>
            {year}년 {MONTHS[month]}
          </Text>
          <TouchableOpacity onPress={goToNextMonth} style={styles.navButton}>
            <Ionicons name="chevron-forward" size={24} color={colors.text} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Days Header */}
      <View style={styles.daysHeader}>
        {DAYS.map((day, index) => (
          <View key={day} style={styles.dayHeaderCell}>
            <Text
              style={[
                styles.dayHeaderText,
                index === 0 && styles.sundayText,
                index === 6 && styles.saturdayText,
              ]}
            >
              {day}
            </Text>
          </View>
        ))}
      </View>

      {/* Calendar Grid */}
      <View style={styles.grid}>
        {/* Empty cells */}
        {Array.from({ length: firstDayIndex }).map((_, index) => (
          <View key={`empty-${index}`} style={styles.dayCell} />
        ))}

        {/* Day cells */}
        {days.map((day) => {
          const dayEvents = getEventsForDate(day);
          const dayOfWeek = (firstDayIndex + day - 1) % 7;

          return (
            <TouchableOpacity
              key={day}
              style={styles.dayCell}
              onPress={() => onDatePress?.(new Date(year, month, day))}
            >
              <View
                style={[
                  styles.dayNumber,
                  isToday(day) && styles.todayNumber,
                ]}
              >
                <Text
                  style={[
                    styles.dayText,
                    isToday(day) && styles.todayText,
                    !isToday(day) && dayOfWeek === 0 && styles.sundayText,
                    !isToday(day) && dayOfWeek === 6 && styles.saturdayText,
                  ]}
                >
                  {day}
                </Text>
              </View>
              
              {/* Event Dots */}
              <View style={styles.dotsContainer}>
                {dayEvents.slice(0, 3).map((event) => (
                  <View
                    key={event.id}
                    style={[styles.dot, { backgroundColor: event.color }]}
                  />
                ))}
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: borderRadius.xl,
    borderWidth: 1,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  todayButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  todayButtonText: {
    fontSize: fontSize.sm,
    fontWeight: '600',
  },
  navigation: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  navButton: {
    padding: spacing.xs,
  },
  monthText: {
    fontSize: fontSize.lg,
    fontWeight: '600',
  },
  daysHeader: {
    flexDirection: 'row',
    paddingVertical: spacing.sm,
  },
  dayHeaderCell: {
    flex: 1,
    alignItems: 'center',
  },
  dayHeaderText: {
    fontSize: fontSize.sm,
    fontWeight: '500',
    color: '#6B7280',
  },
  sundayText: {
    color: '#EF4444',
  },
  saturdayText: {
    color: '#3B82F6',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: spacing.sm,
  },
  dayCell: {
    width: '14.28%',
    aspectRatio: 1,
    alignItems: 'center',
    paddingVertical: spacing.xs,
  },
  dayNumber: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
  },
  todayNumber: {
    backgroundColor: maple.primary,
  },
  dayText: {
    fontSize: fontSize.sm,
    fontWeight: '500',
  },
  todayText: {
    color: '#FFFFFF',
  },
  dotsContainer: {
    flexDirection: 'row',
    gap: 2,
    marginTop: 2,
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
  },
});
