'use client';

import { use } from 'react';
import { AppShell } from '@/components/layout';
import { Button, Avatar, Card } from '@/components/ui';

// Mock Data
const mockEvent = {
  id: '1',
  title: '팬사인회',
  description: '하이브 강남센터에서 개최되는 팬사인회입니다. 당첨자 발표는 D-7에 진행됩니다.',
  startDate: new Date(2025, 0, 16, 14, 0),
  endDate: new Date(2025, 0, 16, 17, 0),
  location: '하이브 강남센터 1층',
  isPublic: true,
  calendar: {
    id: '1',
    name: 'LE SSERAFIM Official',
    color: '#A855F7',
  },
  comments: [
    {
      id: '1',
      user: { id: '1', nickname: 'grace', avatar: null },
      content: '대기줄 엄청 길었음… 다들 일찍 가세요!',
      createdAt: new Date(2025, 0, 10),
    },
    {
      id: '2',
      user: { id: '2', nickname: 'fan123', avatar: null },
      content: '현장 분위기 최고였어요 🔥',
      createdAt: new Date(2025, 0, 11),
    },
  ],
};

export default function EventDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const event = mockEvent; // In real app, fetch by id

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('ko-KR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      weekday: 'long',
    }).format(date);
  };

  const formatTime = (date: Date) => {
    return new Intl.DateTimeFormat('ko-KR', {
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  return (
    <AppShell>
      <div className="max-w-2xl mx-auto">
        {/* Event Header */}
        <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden mb-6">
          {/* Color Bar */}
          <div
            className="h-2"
            style={{ backgroundColor: event.calendar.color }}
          />
          
          <div className="p-6">
            {/* Title */}
            <h1 className="text-2xl font-bold mb-4">{event.title}</h1>

            {/* Meta Info */}
            <div className="space-y-3 text-gray-600 dark:text-gray-400">
              {/* Date */}
              <div className="flex items-center gap-3">
                <CalendarIcon />
                <div>
                  <p>{formatDate(event.startDate)}</p>
                  <p className="text-sm">
                    {formatTime(event.startDate)} - {formatTime(event.endDate)}
                  </p>
                </div>
              </div>

              {/* Location */}
              {event.location && (
                <div className="flex items-center gap-3">
                  <LocationIcon />
                  <span>{event.location}</span>
                </div>
              )}

              {/* Calendar */}
              <div className="flex items-center gap-3">
                <div
                  className="w-5 h-5 rounded flex items-center justify-center"
                  style={{ backgroundColor: event.calendar.color + '30' }}
                >
                  <div
                    className="w-2.5 h-2.5 rounded-sm"
                    style={{ backgroundColor: event.calendar.color }}
                  />
                </div>
                <span>{event.calendar.name}</span>
                {event.isPublic && (
                  <span className="px-2 py-0.5 text-xs bg-green-100 text-green-700 rounded-full">
                    공개
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Description */}
        {event.description && (
          <Card className="mb-6">
            <h2 className="font-semibold mb-3">설명</h2>
            <p className="text-gray-600 dark:text-gray-400 whitespace-pre-wrap">
              {event.description}
            </p>
          </Card>
        )}

        {/* Comments */}
        <Card className="mb-6">
          <h2 className="font-semibold mb-4">
            댓글 <span className="text-gray-400">({event.comments.length})</span>
          </h2>

          {/* Comment List */}
          <div className="space-y-4 mb-4">
            {event.comments.map((comment) => (
              <div key={comment.id} className="flex gap-3">
                <Avatar name={comment.user.nickname} size="sm" />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-sm">{comment.user.nickname}</span>
                    <span className="text-xs text-gray-400">
                      {new Intl.DateTimeFormat('ko-KR').format(comment.createdAt)}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    {comment.content}
                  </p>
                </div>
                <button className="text-xs text-gray-400 hover:text-red-500">
                  삭제
                </button>
              </div>
            ))}
          </div>

          {/* Comment Input */}
          <div className="flex gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
            <Avatar name="Grace" size="sm" />
            <input
              type="text"
              placeholder="댓글을 입력하세요..."
              className="flex-1 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#E85D4C]"
            />
            <Button size="sm">등록</Button>
          </div>
        </Card>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <Button variant="outline" fullWidth leftIcon={<StarIcon />}>
            D-day 설정
          </Button>
          <Button variant="outline" fullWidth>
            수정
          </Button>
          <Button variant="danger" fullWidth>
            삭제
          </Button>
        </div>
      </div>
    </AppShell>
  );
}

// Icons
function CalendarIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  );
}

function LocationIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
    </svg>
  );
}
