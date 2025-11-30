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
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { Card, Avatar } from '@/components/ui';
import { Colors, maple, spacing, fontSize, borderRadius, calendarColors } from '@/constants/theme';

// Mock Data
const mockEvent = {
  id: '1',
  title: 'LE SSERAFIM 팬미팅',
  description: '팬들과 함께하는 특별한 만남! 다양한 이벤트와 함께 진행됩니다.',
  startDate: '2025-02-15',
  startTime: '14:00',
  endTime: '17:00',
  location: '서울 올림픽공원 KSPO돔',
  calendar: {
    id: '1',
    name: 'LE SSERAFIM',
    color: calendarColors.purple,
  },
  isAllDay: false,
};

const mockComments = [
  {
    id: '1',
    user: { id: '1', displayName: '팬A', avatar: null },
    content: '너무 기대돼요! 꼭 가고 싶어요 ㅠㅠ',
    createdAt: '2025-01-10T10:30:00Z',
    likes: 12,
  },
  {
    id: '2',
    user: { id: '2', displayName: '팬B', avatar: null },
    content: '예매 언제 시작하나요?',
    createdAt: '2025-01-10T11:00:00Z',
    likes: 5,
  },
  {
    id: '3',
    user: { id: '3', displayName: '팬C', avatar: null },
    content: '지방에서 올라가는데 숙소부터 알아봐야겠어요!',
    createdAt: '2025-01-10T12:15:00Z',
    likes: 8,
  },
];

export default function EventDetailScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const router = useRouter();
  const params = useLocalSearchParams<{ id: string }>();
  const [commentText, setCommentText] = useState('');
  const [isLiked, setIsLiked] = useState(false);

  // Use params.id for API calls in production
  console.log('Event ID:', params.id);

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      weekday: 'long',
    });
  };

  const formatCommentTime = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('ko-KR', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <>
      <Stack.Screen
        options={{
          title: '',
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()} style={styles.headerButton}>
              <Ionicons name="arrow-back" size={24} color={colors.text} />
            </TouchableOpacity>
          ),
          headerRight: () => (
            <View style={styles.headerActions}>
              <TouchableOpacity
                onPress={() => setIsLiked(!isLiked)}
                style={styles.headerButton}
              >
                <Ionicons
                  name={isLiked ? 'heart' : 'heart-outline'}
                  size={24}
                  color={isLiked ? maple.primary : colors.text}
                />
              </TouchableOpacity>
              <TouchableOpacity style={styles.headerButton}>
                <Ionicons name="share-outline" size={24} color={colors.text} />
              </TouchableOpacity>
            </View>
          ),
        }}
      />
      <SafeAreaView
        style={[styles.container, { backgroundColor: colors.background }]}
        edges={['bottom']}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          {/* Event Header */}
          <View style={styles.eventHeader}>
            <View
              style={[
                styles.calendarBadge,
                { backgroundColor: mockEvent.calendar.color + '20' },
              ]}
            >
              <View
                style={[styles.colorDot, { backgroundColor: mockEvent.calendar.color }]}
              />
              <Text
                style={[styles.calendarName, { color: mockEvent.calendar.color }]}
              >
                {mockEvent.calendar.name}
              </Text>
            </View>

            <Text style={[styles.eventTitle, { color: colors.text }]}>
              {mockEvent.title}
            </Text>
          </View>

          {/* Event Info Card */}
          <Card>
            <View style={styles.infoRow}>
              <Ionicons name="calendar-outline" size={20} color={colors.textSecondary} />
              <View style={styles.infoContent}>
                <Text style={[styles.infoLabel, { color: colors.textMuted }]}>
                  날짜
                </Text>
                <Text style={[styles.infoValue, { color: colors.text }]}>
                  {formatDate(mockEvent.startDate)}
                </Text>
              </View>
            </View>

            <View style={[styles.divider, { backgroundColor: colors.border }]} />

            <View style={styles.infoRow}>
              <Ionicons name="time-outline" size={20} color={colors.textSecondary} />
              <View style={styles.infoContent}>
                <Text style={[styles.infoLabel, { color: colors.textMuted }]}>시간</Text>
                <Text style={[styles.infoValue, { color: colors.text }]}>
                  {mockEvent.startTime} - {mockEvent.endTime}
                </Text>
              </View>
            </View>

            <View style={[styles.divider, { backgroundColor: colors.border }]} />

            <View style={styles.infoRow}>
              <Ionicons name="location-outline" size={20} color={colors.textSecondary} />
              <View style={styles.infoContent}>
                <Text style={[styles.infoLabel, { color: colors.textMuted }]}>
                  장소
                </Text>
                <Text style={[styles.infoValue, { color: colors.text }]}>
                  {mockEvent.location}
                </Text>
              </View>
            </View>
          </Card>

          {/* Description */}
          {mockEvent.description && (
            <Card>
              <Text style={[styles.descriptionTitle, { color: colors.text }]}>
                상세 내용
              </Text>
              <Text style={[styles.descriptionText, { color: colors.textSecondary }]}>
                {mockEvent.description}
              </Text>
            </Card>
          )}

          {/* Comments Section */}
          <View style={styles.commentsSection}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              댓글 {mockComments.length}개
            </Text>

            {mockComments.map((comment) => (
              <Card key={comment.id}>
                <View style={styles.commentHeader}>
                  <Avatar
                    size="sm"
                    fallback={comment.user.displayName[0]}
                    style={{ backgroundColor: maple.accent }}
                  />
                  <View style={styles.commentUserInfo}>
                    <Text style={[styles.commentUser, { color: colors.text }]}>
                      {comment.user.displayName}
                    </Text>
                    <Text style={[styles.commentTime, { color: colors.textMuted }]}>
                      {formatCommentTime(comment.createdAt)}
                    </Text>
                  </View>
                </View>
                <Text style={[styles.commentContent, { color: colors.text }]}>
                  {comment.content}
                </Text>
                <TouchableOpacity style={styles.likeButton}>
                  <Ionicons name="heart-outline" size={16} color={colors.textMuted} />
                  <Text style={[styles.likeCount, { color: colors.textMuted }]}>
                    {comment.likes}
                  </Text>
                </TouchableOpacity>
              </Card>
            ))}
          </View>
        </ScrollView>

        {/* Comment Input */}
        <View
          style={[
            styles.commentInputContainer,
            { backgroundColor: colors.card, borderTopColor: colors.border },
          ]}
        >
          <TextInput
            style={[
              styles.commentInput,
              { backgroundColor: colors.background, color: colors.text },
            ]}
            placeholder="댓글을 입력하세요..."
            placeholderTextColor={colors.textMuted}
            value={commentText}
            onChangeText={setCommentText}
            multiline
          />
          <TouchableOpacity
            style={[
              styles.sendButton,
              commentText.length === 0 && styles.sendButtonDisabled,
            ]}
            disabled={commentText.length === 0}
          >
            <Ionicons
              name="send"
              size={20}
              color={commentText.length > 0 ? '#FFFFFF' : colors.textMuted}
            />
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  headerButton: { padding: spacing.xs },
  headerActions: { flexDirection: 'row', gap: spacing.sm },
  scrollContent: { padding: spacing.md, gap: spacing.md },
  eventHeader: { gap: spacing.sm },
  calendarBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.md,
    gap: spacing.xs,
  },
  colorDot: { width: 8, height: 8, borderRadius: 4 },
  calendarName: { fontSize: fontSize.sm, fontWeight: '600' },
  eventTitle: { fontSize: fontSize['2xl'], fontWeight: '700' },
  infoRow: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.md },
  infoContent: { flex: 1, gap: 2 },
  infoLabel: { fontSize: fontSize.sm },
  infoValue: { fontSize: fontSize.md, fontWeight: '500' },
  divider: { height: 1, marginVertical: spacing.md },
  descriptionTitle: { fontSize: fontSize.md, fontWeight: '600', marginBottom: spacing.sm },
  descriptionText: { fontSize: fontSize.md, lineHeight: 24 },
  commentsSection: { gap: spacing.md },
  sectionTitle: { fontSize: fontSize.lg, fontWeight: '600' },
  commentHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  commentUserInfo: { flex: 1 },
  commentUser: { fontSize: fontSize.sm, fontWeight: '600' },
  commentTime: { fontSize: fontSize.xs },
  commentContent: { fontSize: fontSize.md, marginTop: spacing.sm, lineHeight: 22 },
  likeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: spacing.sm,
    alignSelf: 'flex-start',
  },
  likeCount: { fontSize: fontSize.sm },
  commentInputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    padding: spacing.md,
    borderTopWidth: 1,
    gap: spacing.sm,
  },
  commentInput: {
    flex: 1,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    fontSize: fontSize.md,
    maxHeight: 100,
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: maple.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendButtonDisabled: { backgroundColor: '#E5E7EB' },
});
