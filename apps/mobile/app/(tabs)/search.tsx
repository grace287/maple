import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  useColorScheme,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { Card, Avatar } from '@/components/ui';
import { Colors, maple, spacing, fontSize, borderRadius, calendarColors } from '@/constants/theme';

// Mock Data
const popularCalendars = [
  {
    id: '1',
    name: 'LE SSERAFIM',
    category: '아이돌',
    subscribers: 15420,
    color: calendarColors.purple,
  },
  {
    id: '2',
    name: 'NewJeans',
    category: '아이돌',
    subscribers: 12300,
    color: calendarColors.pink,
  },
  {
    id: '3',
    name: 'aespa',
    category: '아이돌',
    subscribers: 11800,
    color: calendarColors.cyan,
  },
  {
    id: '4',
    name: 'BTS',
    category: '아이돌',
    subscribers: 25000,
    color: calendarColors.violet,
  },
];

const categories = ['전체', '아이돌', '배우', '뮤지션', '스포츠', '기타'];

export default function SearchScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('전체');

  const filteredCalendars = popularCalendars.filter((cal) => {
    const matchesSearch = cal.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === '전체' || cal.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const formatSubscribers = (count: number) => {
    if (count >= 10000) {
      return `${(count / 10000).toFixed(1)}만`;
    }
    return count.toLocaleString();
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
      edges={['bottom']}
    >
      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View
          style={[styles.searchBar, { backgroundColor: colors.card, borderColor: colors.border }]}
        >
          <Ionicons name="search" size={20} color={colors.textMuted} />
          <TextInput
            style={[styles.searchInput, { color: colors.text }]}
            placeholder="캘린더 검색..."
            placeholderTextColor={colors.textMuted}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={20} color={colors.textMuted} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Categories */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoriesContainer}
        contentContainerStyle={styles.categoriesContent}
      >
        {categories.map((category) => (
          <TouchableOpacity
            key={category}
            style={[
              styles.categoryChip,
              selectedCategory === category && styles.categoryChipActive,
              { borderColor: colors.border },
            ]}
            onPress={() => setSelectedCategory(category)}
          >
            <Text
              style={[
                styles.categoryText,
                { color: colors.textSecondary },
                selectedCategory === category && styles.categoryTextActive,
              ]}
            >
              {category}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Results */}
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          {searchQuery ? '검색 결과' : '인기 캘린더'}
        </Text>

        <View style={styles.calendarList}>
          {filteredCalendars.map((cal) => (
            <Card key={cal.id}>
              <View style={styles.calendarItem}>
                <Avatar
                  size="md"
                  fallback={cal.name[0]}
                  style={{ backgroundColor: cal.color }}
                />
                <View style={styles.calendarInfo}>
                  <Text style={[styles.calendarName, { color: colors.text }]}>
                    {cal.name}
                  </Text>
                  <Text style={[styles.calendarMeta, { color: colors.textMuted }]}>
                    {cal.category} · 구독자 {formatSubscribers(cal.subscribers)}명
                  </Text>
                </View>
                <TouchableOpacity style={styles.subscribeButton}>
                  <Text style={styles.subscribeText}>구독</Text>
                </TouchableOpacity>
              </View>
            </Card>
          ))}
        </View>

        {filteredCalendars.length === 0 && (
          <View style={styles.emptyState}>
            <Ionicons name="search-outline" size={48} color={colors.textMuted} />
            <Text style={[styles.emptyText, { color: colors.textMuted }]}>
              검색 결과가 없습니다
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  searchContainer: { padding: spacing.md, paddingBottom: 0 },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    gap: spacing.sm,
  },
  searchInput: { flex: 1, fontSize: fontSize.md, padding: spacing.xs },
  categoriesContainer: { maxHeight: 60 },
  categoriesContent: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    gap: spacing.sm,
  },
  categoryChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    marginRight: spacing.sm,
  },
  categoryChipActive: {
    backgroundColor: maple.primary,
    borderColor: maple.primary,
  },
  categoryText: { fontSize: fontSize.sm, fontWeight: '500' },
  categoryTextActive: { color: '#FFFFFF' },
  scrollContent: { padding: spacing.md, gap: spacing.md },
  sectionTitle: { fontSize: fontSize.lg, fontWeight: '600' },
  calendarList: { gap: spacing.sm },
  calendarItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  calendarInfo: { flex: 1, gap: 2 },
  calendarName: { fontSize: fontSize.md, fontWeight: '600' },
  calendarMeta: { fontSize: fontSize.sm },
  subscribeButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    backgroundColor: maple.primary,
  },
  subscribeText: { fontSize: fontSize.sm, fontWeight: '600', color: '#FFFFFF' },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing['2xl'],
    gap: spacing.md,
  },
  emptyText: { fontSize: fontSize.md },
});
