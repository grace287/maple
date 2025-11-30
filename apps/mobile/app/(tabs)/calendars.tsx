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

import { Card, Button } from '@/components/ui';
import { Colors, maple, spacing, fontSize, borderRadius, calendarColors } from '@/constants/theme';

// Mock Data
const myCalendars = [
  { id: '1', name: '개인 일정', color: calendarColors.blue, isOwner: true },
  { id: '2', name: '그룹 캘린더', color: calendarColors.green, isOwner: true },
];

const subscribedCalendars = [
  { id: '3', name: 'LE SSERAFIM', color: calendarColors.purple, isSubscribed: true },
  { id: '4', name: 'NewJeans', color: calendarColors.pink, isSubscribed: true },
  { id: '5', name: 'BTS Official', color: calendarColors.violet, isSubscribed: false },
];

export default function CalendarsScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
      edges={['bottom']}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* My Calendars */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            내 캘린더
          </Text>
          <Card padding="none">
            {myCalendars.map((cal, index) => (
              <TouchableOpacity
                key={cal.id}
                style={[
                  styles.calendarItem,
                  index > 0 && { borderTopWidth: 1, borderTopColor: colors.border },
                ]}
              >
                <View style={styles.calendarInfo}>
                  <View style={[styles.colorDot, { backgroundColor: cal.color }]} />
                  <Text style={[styles.calendarName, { color: colors.text }]}>
                    {cal.name}
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
              </TouchableOpacity>
            ))}
          </Card>
          
          <Button
            variant="outline"
            fullWidth
            leftIcon={<Ionicons name="add" size={20} color={maple.primary} />}
          >
            새 캘린더 만들기
          </Button>
        </View>

        {/* Subscribed Calendars */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            구독한 캘린더
          </Text>
          <Card padding="none">
            {subscribedCalendars.map((cal, index) => (
              <TouchableOpacity
                key={cal.id}
                style={[
                  styles.calendarItem,
                  index > 0 && { borderTopWidth: 1, borderTopColor: colors.border },
                ]}
              >
                <View style={styles.calendarInfo}>
                  <View style={[styles.colorDot, { backgroundColor: cal.color }]} />
                  <Text style={[styles.calendarName, { color: colors.text }]}>
                    {cal.name}
                  </Text>
                </View>
                <TouchableOpacity
                  style={[
                    styles.subscribeButton,
                    cal.isSubscribed && styles.subscribedButton,
                  ]}
                >
                  <Text
                    style={[
                      styles.subscribeText,
                      cal.isSubscribed && styles.subscribedText,
                    ]}
                  >
                    {cal.isSubscribed ? '구독중' : '구독'}
                  </Text>
                </TouchableOpacity>
              </TouchableOpacity>
            ))}
          </Card>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { padding: spacing.md, gap: spacing.lg },
  section: { gap: spacing.md },
  sectionTitle: { fontSize: fontSize.lg, fontWeight: '600' },
  calendarItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
  },
  calendarInfo: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  colorDot: { width: 12, height: 12, borderRadius: 6 },
  calendarName: { fontSize: fontSize.md, fontWeight: '500' },
  subscribeButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    backgroundColor: maple.primary,
  },
  subscribedButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#9CA3AF',
  },
  subscribeText: { fontSize: fontSize.sm, fontWeight: '600', color: '#FFFFFF' },
  subscribedText: { color: '#6B7280' },
});
