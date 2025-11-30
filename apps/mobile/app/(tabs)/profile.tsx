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

import { Card, Avatar, Button } from '@/components/ui';
import { Colors, maple, spacing, fontSize, borderRadius, calendarColors } from '@/constants/theme';

// Mock Data
const user = {
  id: '1',
  displayName: '홍길동',
  email: 'hong@example.com',
  avatar: null,
  subscribedCalendars: 5,
  createdCalendars: 2,
};

const myCalendars = [
  { id: '1', name: '개인 일정', color: calendarColors.blue, eventCount: 12 },
  { id: '2', name: '그룹 일정', color: calendarColors.green, eventCount: 8 },
];

const menuItems = [
  { id: 'notifications', label: '알림 설정', icon: 'notifications-outline' as const },
  { id: 'appearance', label: '테마 설정', icon: 'color-palette-outline' as const },
  { id: 'privacy', label: '개인정보 처리방침', icon: 'shield-outline' as const },
  { id: 'terms', label: '이용약관', icon: 'document-text-outline' as const },
  { id: 'help', label: '도움말', icon: 'help-circle-outline' as const },
];

export default function ProfileScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
      edges={['bottom']}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Profile Card */}
        <Card>
          <View style={styles.profileHeader}>
            <Avatar
              size="lg"
              fallback={user.displayName[0]}
              style={{ backgroundColor: maple.primary }}
            />
            <View style={styles.profileInfo}>
              <Text style={[styles.displayName, { color: colors.text }]}>
                {user.displayName}
              </Text>
              <Text style={[styles.email, { color: colors.textMuted }]}>
                {user.email}
              </Text>
            </View>
            <TouchableOpacity style={styles.editButton}>
              <Ionicons name="pencil" size={18} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={[styles.statValue, { color: colors.text }]}>
                {user.subscribedCalendars}
              </Text>
              <Text style={[styles.statLabel, { color: colors.textMuted }]}>
                구독중
              </Text>
            </View>
            <View style={[styles.statDivider, { backgroundColor: colors.border }]} />
            <View style={styles.statItem}>
              <Text style={[styles.statValue, { color: colors.text }]}>
                {user.createdCalendars}
              </Text>
              <Text style={[styles.statLabel, { color: colors.textMuted }]}>
                내 캘린더
              </Text>
            </View>
          </View>
        </Card>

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
                  <View>
                    <Text style={[styles.calendarName, { color: colors.text }]}>
                      {cal.name}
                    </Text>
                    <Text style={[styles.calendarMeta, { color: colors.textMuted }]}>
                      이벤트 {cal.eventCount}개
                    </Text>
                  </View>
                </View>
                <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
              </TouchableOpacity>
            ))}
          </Card>
        </View>

        {/* Settings Menu */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>설정</Text>
          <Card padding="none">
            {menuItems.map((item, index) => (
              <TouchableOpacity
                key={item.id}
                style={[
                  styles.menuItem,
                  index > 0 && { borderTopWidth: 1, borderTopColor: colors.border },
                ]}
              >
                <View style={styles.menuItemContent}>
                  <Ionicons name={item.icon} size={22} color={colors.textSecondary} />
                  <Text style={[styles.menuItemLabel, { color: colors.text }]}>
                    {item.label}
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
              </TouchableOpacity>
            ))}
          </Card>
        </View>

        {/* Logout */}
        <Button variant="outline" fullWidth>
          로그아웃
        </Button>

        {/* App Version */}
        <Text style={[styles.versionText, { color: colors.textMuted }]}>
          Maple v1.0.0
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { padding: spacing.md, gap: spacing.lg },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  profileInfo: { flex: 1, gap: 2 },
  displayName: { fontSize: fontSize.lg, fontWeight: '700' },
  email: { fontSize: fontSize.sm },
  editButton: {
    padding: spacing.sm,
    borderRadius: borderRadius.md,
  },
  statsRow: {
    flexDirection: 'row',
    marginTop: spacing.lg,
    paddingTop: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  statItem: { flex: 1, alignItems: 'center', gap: 2 },
  statValue: { fontSize: fontSize.xl, fontWeight: '700' },
  statLabel: { fontSize: fontSize.sm },
  statDivider: { width: 1, alignSelf: 'stretch' },
  section: { gap: spacing.md },
  sectionTitle: { fontSize: fontSize.md, fontWeight: '600' },
  calendarItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
  },
  calendarInfo: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  colorDot: { width: 12, height: 12, borderRadius: 6 },
  calendarName: { fontSize: fontSize.md, fontWeight: '500' },
  calendarMeta: { fontSize: fontSize.sm },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
  },
  menuItemContent: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  menuItemLabel: { fontSize: fontSize.md },
  versionText: { fontSize: fontSize.sm, textAlign: 'center' },
});
