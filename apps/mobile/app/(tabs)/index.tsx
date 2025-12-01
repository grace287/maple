import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  useColorScheme,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { MonthlyCalendar, EventCard } from '@/components/calendar';
import { Colors, maple, spacing, fontSize, borderRadius } from '@/constants/theme';

// ============================================================================
// Mock Data
// ============================================================================

const mockEvents = [
  {
    id: '1',
    title: '팬사인회',
    date: new Date(2025, 11, 15),
    color: '#A855F7',
    calendarName: 'LE SSERAFIM',
    location: '하이브 강남센터',
    category: 'fansign',
  },
  {
    id: '2',
    title: '콘서트',
    date: new Date(2025, 11, 20),
    color: '#EC4899',
    calendarName: 'NewJeans',
    category: 'concert',
  },
  {
    id: '3',
    title: '컴백 앨범 발매',
    date: new Date(2025, 11, 25),
    color: '#3B82F6',
    calendarName: 'aespa',
    category: 'release',
  },
  {
    id: '4',
    title: '음악방송 출연',
    date: new Date(2025, 11, 18),
    color: '#10B981',
    calendarName: 'IVE',
    category: 'broadcast',
  },
];

const subscribedCalendars = [
  { id: '1', name: 'LE SSERAFIM', color: '#A855F7', icon: '💜', count: 12 },
  { id: '2', name: 'NewJeans', color: '#EC4899', icon: '🐰', count: 8 },
  { id: '3', name: 'aespa', color: '#3B82F6', icon: '🦋', count: 15 },
  { id: '4', name: 'IVE', color: '#10B981', icon: '💎', count: 6 },
];

// ============================================================================
// Component
// ============================================================================

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const [refreshing, setRefreshing] = useState(false);

  const upcomingEvents = mockEvents
    .filter((e) => e.date >= new Date())
    .sort((a, b) => a.date.getTime() - b.date.getTime())
    .slice(0, 4);

  // D-Day 계산
  const nextEvent = upcomingEvents[0];
  const daysUntil = nextEvent
    ? Math.ceil((nextEvent.date.getTime() - Date.now()) / (1000 * 60 * 60 * 24))
    : 0;

  const handleDatePress = (date: Date) => {
    console.log('Selected date:', date);
  };

  const handleEventPress = (eventId: string) => {
    // @ts-expect-error - Route types are generated dynamically
    router.push({ pathname: '/event/[id]', params: { id: eventId } });
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setRefreshing(false);
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
      edges={['bottom']}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={maple.primary}
            colors={[maple.primary]}
          />
        }
      >
        {/* 구독 캘린더 퀵 액세스 */}
        <Animated.View entering={FadeInDown.delay(100)} style={styles.quickAccess}>
          <View style={styles.quickAccessHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              구독 캘린더
            </Text>
            <TouchableOpacity onPress={() => router.push('/(tabs)/explore')}>
              <Text style={styles.seeAll}>전체보기</Text>
            </TouchableOpacity>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.calendarChips}
          >
            {subscribedCalendars.map((cal) => (
              <TouchableOpacity
                key={cal.id}
                style={[styles.calendarChip, { borderColor: cal.color }]}
              >
                <Text style={styles.calendarIcon}>{cal.icon}</Text>
                <Text style={styles.calendarName}>{cal.name}</Text>
                <View style={[styles.calendarBadge, { backgroundColor: cal.color }]}>
                  <Text style={styles.calendarBadgeText}>{cal.count}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </Animated.View>

        {/* 캘린더 */}
        <Animated.View entering={FadeInDown.delay(200)}>
          <MonthlyCalendar events={mockEvents} onDatePress={handleDatePress} />
        </Animated.View>

        {/* D-Day 위젯 */}
        {nextEvent && (
          <Animated.View entering={FadeInDown.delay(300)}>
            <View
              style={[styles.ddayWidget, { backgroundColor: maple.primary }]}
            >
              <View style={styles.ddayBadge}>
                <Text style={styles.ddayBadgeText}>D-{daysUntil}</Text>
              </View>
              <View style={styles.ddayContent}>
                <Text style={styles.ddayLabel}>다음 일정</Text>
                <Text style={styles.ddayEvent}>{nextEvent.title}</Text>
                <Text style={styles.ddayCalendar}>📅 {nextEvent.calendarName}</Text>
              </View>
              <TouchableOpacity
                style={styles.ddayAction}
                onPress={() => handleEventPress(nextEvent.id)}
              >
                <Ionicons name="chevron-forward" size={20} color="rgba(255,255,255,0.8)" />
              </TouchableOpacity>
            </View>
          </Animated.View>
        )}

        {/* AI 입력 바로가기 */}
        <Animated.View entering={FadeInDown.delay(400)}>
          <TouchableOpacity
            style={styles.aiQuickAccess}
            onPress={() => router.push('/modal')}
          >
            <View style={styles.aiIcon}>
              <Text style={{ fontSize: 24 }}>✨</Text>
            </View>
            <View style={styles.aiContent}>
              <Text style={styles.aiTitle}>AI로 일정 등록</Text>
              <Text style={styles.aiSubtitle}>
                &quot;내일 오후 3시 팬미팅&quot; 처럼 말해보세요
              </Text>
            </View>
            <Ionicons name="mic-outline" size={24} color={maple.primary} />
          </TouchableOpacity>
        </Animated.View>

        {/* 다가오는 일정 */}
        <Animated.View entering={FadeInDown.delay(500)} style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              다가오는 일정
            </Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>더보기</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.eventList}>
            {upcomingEvents.map((event, index) => (
              <Animated.View
                key={event.id}
                entering={FadeInDown.delay(600 + index * 100)}
              >
                <EventCard
                  id={event.id}
                  title={event.title}
                  date={event.date}
                  color={event.color}
                  calendarName={event.calendarName}
                  location={event.location}
                  onPress={() => handleEventPress(event.id)}
                />
              </Animated.View>
            ))}
          </View>
        </Animated.View>

        {/* 하단 여백 */}
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* FAB */}
      <TouchableOpacity style={styles.fab} onPress={() => router.push('/modal')}>
        <View style={[styles.fabGradient, { backgroundColor: maple.primary }]}>
          <Ionicons name="add" size={28} color="#FFFFFF" />
        </View>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

// ============================================================================
// Styles
// ============================================================================

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { paddingHorizontal: spacing.md, gap: spacing.md, paddingTop: spacing.sm },

  // Quick Access
  quickAccess: { gap: spacing.sm },
  quickAccessHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  calendarChips: { gap: 10, paddingVertical: 4 },
  calendarChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 14,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1.5,
    gap: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  calendarIcon: { fontSize: 18 },
  calendarName: { fontSize: 14, fontWeight: '600', color: '#4A3728' },
  calendarBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  calendarBadgeText: { fontSize: 11, fontWeight: '700', color: '#FFFFFF' },

  // D-Day Widget
  ddayWidget: {
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
  },
  ddayBadge: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    marginRight: 16,
  },
  ddayBadgeText: {
    fontSize: 18,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  ddayContent: { flex: 1 },
  ddayLabel: { fontSize: fontSize.xs, color: 'rgba(255,255,255,0.75)' },
  ddayEvent: {
    fontSize: fontSize.lg,
    fontWeight: '700',
    color: '#FFFFFF',
    marginVertical: 2,
  },
  ddayCalendar: { fontSize: fontSize.sm, color: 'rgba(255,255,255,0.9)' },
  ddayAction: {
    padding: 8,
  },

  // AI Quick Access
  aiQuickAccess: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(217, 119, 87, 0.08)',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(217, 119, 87, 0.15)',
  },
  aiIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: 'rgba(217, 119, 87, 0.12)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  aiContent: { flex: 1 },
  aiTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#4A3728',
    marginBottom: 2,
  },
  aiSubtitle: {
    fontSize: 12,
    color: '#8B7355',
  },

  // Section
  section: { gap: spacing.md },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: { fontSize: fontSize.lg, fontWeight: '600' },
  seeAll: {
    fontSize: fontSize.sm,
    color: maple.primary,
    fontWeight: '500',
  },
  eventList: { gap: spacing.sm },

  // FAB
  fab: {
    position: 'absolute',
    bottom: spacing.lg,
    right: spacing.lg,
    shadowColor: maple.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  fabGradient: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
