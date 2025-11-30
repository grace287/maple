'use client';

import { useState } from 'react';
import { Button, Input, Modal, ColorPicker, CalendarColor } from '@/components/ui';

interface EventFormData {
  title: string;
  description: string;
  startDate: string;
  startTime: string;
  endDate: string;
  endTime: string;
  location: string;
  isAllDay: boolean;
  isPublic: boolean;
  calendarId: string;
}

interface EventModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: EventFormData) => void;
  initialData?: Partial<EventFormData>;
  calendars?: { id: string; name: string; color: string }[];
}

export function EventModal({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  calendars = [],
}: EventModalProps) {
  const [formData, setFormData] = useState<EventFormData>({
    title: initialData?.title || '',
    description: initialData?.description || '',
    startDate: initialData?.startDate || new Date().toISOString().split('T')[0],
    startTime: initialData?.startTime || '09:00',
    endDate: initialData?.endDate || new Date().toISOString().split('T')[0],
    endTime: initialData?.endTime || '10:00',
    location: initialData?.location || '',
    isAllDay: initialData?.isAllDay || false,
    isPublic: initialData?.isPublic || false,
    calendarId: initialData?.calendarId || calendars[0]?.id || '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="새 일정"
      size="lg"
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            취소
          </Button>
          <Button onClick={handleSubmit}>
            저장
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Title */}
        <Input
          label="제목"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          placeholder="일정 제목을 입력하세요"
          required
        />

        {/* Calendar Select */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
            캘린더
          </label>
          <select
            value={formData.calendarId}
            onChange={(e) => setFormData({ ...formData, calendarId: e.target.value })}
            className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#E85D4C]"
          >
            {calendars.map((cal) => (
              <option key={cal.id} value={cal.id}>
                {cal.name}
              </option>
            ))}
          </select>
        </div>

        {/* All Day Toggle */}
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={formData.isAllDay}
            onChange={(e) => setFormData({ ...formData, isAllDay: e.target.checked })}
            className="w-4 h-4 rounded border-gray-300 text-[#E85D4C] focus:ring-[#E85D4C]"
          />
          <span className="text-sm text-gray-700 dark:text-gray-300">하루 종일</span>
        </label>

        {/* Date & Time */}
        <div className="grid grid-cols-2 gap-4">
          <Input
            label="시작일"
            type="date"
            value={formData.startDate}
            onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
          />
          {!formData.isAllDay && (
            <Input
              label="시작 시간"
              type="time"
              value={formData.startTime}
              onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
            />
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Input
            label="종료일"
            type="date"
            value={formData.endDate}
            onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
          />
          {!formData.isAllDay && (
            <Input
              label="종료 시간"
              type="time"
              value={formData.endTime}
              onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
            />
          )}
        </div>

        {/* Location */}
        <Input
          label="장소"
          value={formData.location}
          onChange={(e) => setFormData({ ...formData, location: e.target.value })}
          placeholder="장소를 입력하세요"
          leftIcon={<LocationIcon />}
        />

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
            설명
          </label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="일정에 대한 설명을 입력하세요"
            rows={3}
            className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#E85D4C] resize-none"
          />
        </div>

        {/* Public Toggle */}
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={formData.isPublic}
            onChange={(e) => setFormData({ ...formData, isPublic: e.target.checked })}
            className="w-4 h-4 rounded border-gray-300 text-[#E85D4C] focus:ring-[#E85D4C]"
          />
          <span className="text-sm text-gray-700 dark:text-gray-300">공개 일정</span>
        </label>
      </form>
    </Modal>
  );
}

function LocationIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}
