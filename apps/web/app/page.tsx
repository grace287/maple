'use client';

import { useState } from 'react';
import { AppShell } from '@/components/layout';
import { MonthlyCalendar, EventCard, EventModal } from '@/components/calendar';
import { Button } from '@/components/ui';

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
  {
    id: '4',
    title: '팬미팅',
    date: new Date(2025, 11, 1),
    color: '#A855F7',
    calendarName: 'LE SSERAFIM',
  },
];

const mockCalendars = [
  { id: '1', name: '내 캘린더', color: '#3B82F6' },
  { id: '2', name: '그룹 캘린더', color: '#22C55E' },
];

export default function HomePage() {
  const [isEventModalOpen, setIsEventModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const handleDateClick = (date: Date) => {
    setSelectedDate(date);
  };

  const handleEventSubmit = (data: any) => {
    console.log('New event:', data);
  };

  const upcomingEvents = mockEvents
    .filter((e) => e.date >= new Date())
    .sort((a, b) => a.date.getTime() - b.date.getTime())
    .slice(0, 5);

  return (
    <AppShell>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Calendar */}
        <div className="lg:col-span-2">
          <MonthlyCalendar
            events={mockEvents}
            onDateClick={handleDateClick}
          />
        </div>

        {/* Right Sidebar */}
        <div className="space-y-4">
          {/* Today */}
          <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-4">
            <div className="text-center">
              <p className="text-sm text-gray-500">오늘</p>
              <p className="text-4xl font-bold text-[#E85D4C]">
                {new Date().getDate()}
              </p>
              <p className="text-sm text-gray-500">
                {new Date().toLocaleDateString('ko-KR', { weekday: 'long', month: 'long' })}
              </p>
            </div>
          </div>

          {/* Upcoming Events */}
          <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">다가오는 일정</h3>
              <Button size="sm" variant="ghost" onClick={() => setIsEventModalOpen(true)}>
                + 추가
              </Button>
            </div>
            <div className="space-y-3">
              {upcomingEvents.length === 0 ? (
                <p className="text-sm text-gray-500 text-center py-4">
                  예정된 일정이 없습니다
                </p>
              ) : (
                upcomingEvents.map((event) => (
                  <EventCard
                    key={event.id}
                    id={event.id}
                    title={event.title}
                    date={event.date}
                    color={event.color}
                    calendarName={event.calendarName}
                    location={event.location}
                  />
                ))
              )}
            </div>
          </div>

          {/* D-Day Widget */}
          <div className="bg-gradient-to-br from-[#E85D4C] to-[#D14A3A] rounded-xl p-4 text-white">
            <p className="text-sm opacity-80">다음 팬미팅까지</p>
            <p className="text-3xl font-bold mt-1">D-14</p>
            <p className="text-sm mt-2 opacity-90">LE SSERAFIM 팬사인회</p>
          </div>
        </div>
      </div>

      {/* FAB */}
      <button
        onClick={() => setIsEventModalOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-[#E85D4C] hover:bg-[#D14A3A] text-white rounded-full shadow-lg flex items-center justify-center transition-colors lg:hidden"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
      </button>

      <EventModal
        isOpen={isEventModalOpen}
        onClose={() => setIsEventModalOpen(false)}
        onSubmit={handleEventSubmit}
        calendars={mockCalendars}
        initialData={selectedDate ? { startDate: selectedDate.toISOString().split('T')[0] } : undefined}
      />
    </AppShell>
  );
}
