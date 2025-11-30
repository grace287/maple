import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  useColorScheme,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

import { MonthlyCalendar, EventCard } from '@/components/calendar';
import { Colors, maple, spacing, fontSize, borderRadius } from '@/constants/theme';

// Mock Data
const mockEvents = [
  {
    id: '1',
    title: '팬사인회',
    date: new Date(2025, 11, 15),
    color: '#A855F7',
    calendarName: 'LE SSERAFIM',
    location: '하이브 강남센터',
  },
  {
    id: '2',
    title: '콘서트',
    date: new Date(2025, 11, 20),
    color: '#EC4899',
    calendarName: 'NewJeans',
  },
  {
    id: '3',
    title: '개인 일정',
    date: new Date(2025, 11, 25),
    color: '#3B82F6',
    calendarName: '내 캘린더',
  },
];

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  const upcomingEvents = mockEvents
    .filter((e) => e.date >= new Date())
    .sort((a, b) => a.date.getTime() - b.date.getTime())
    .slice(0, 3);

  const handleDatePress = (date: Date) => {
    console.log('Selected date:', date);
  };

  const handleEventPress = (eventId: string) => {
    // @ts-expect-error - Route types are generated dynamically
    router.push({ pathname: '/event/[id]', params: { id: eventId } });
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
      edges={['bottom']}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <MonthlyCalendar
          events={mockEvents}
          onDatePress={handleDatePress}
        />

        {/* D-Day Widget */}
        <View style={styles.ddayWidget}>
          <Text style={styles.ddayLabel}>다음 팬미팅까지</Text>
          <Text style={styles.ddayNumber}>D-14</Text>
          <Text style={styles.ddayEvent}>LE SSERAFIM 팬사인회</Text>
        </View>

        {/* Upcoming Events */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            다가오는 일정
          </Text>
          <View style={styles.eventList}>
            {upcomingEvents.map((event) => (
              <EventCard
                key={event.id}
                id={event.id}
                title={event.title}
                date={event.date}
                color={event.color}
                calendarName={event.calendarName}
                location={event.location}
                onPress={() => handleEventPress(event.id)}
              />
            ))}
          </View>
        </View>
      </ScrollView>

      {/* FAB */}
      <TouchableOpacity style={styles.fab} onPress={() => router.push('/modal')}>
        <Ionicons name="add" size={28} color="#FFFFFF" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { padding: spacing.md, gap: spacing.md },
  ddayWidget: {
    backgroundColor: maple.primary,
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
  },
  ddayLabel: { fontSize: fontSize.sm, color: 'rgba(255,255,255,0.8)' },
  ddayNumber: { fontSize: 36, fontWeight: '700', color: '#FFF', marginVertical: spacing.xs },
  ddayEvent: { fontSize: fontSize.sm, color: 'rgba(255,255,255,0.9)' },
  section: { gap: spacing.md },
  sectionTitle: { fontSize: fontSize.lg, fontWeight: '600' },
  eventList: { gap: spacing.sm },
  fab: {
    position: 'absolute',
    bottom: spacing.lg,
    right: spacing.lg,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: maple.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
});
