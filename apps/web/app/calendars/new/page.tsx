'use client';

import { useState } from 'react';
import { AppShell } from '@/components/layout';
import { Button, Input, ColorPicker, CalendarColor } from '@/components/ui';
import { useRouter } from 'next/navigation';

export default function NewCalendarPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    color: 'blue' as CalendarColor,
    isPublic: false,
    description: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Create calendar:', formData);
    // API call here
    router.push('/');
  };

  return (
    <AppShell>
      <div className="max-w-lg mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold mb-2">새 캘린더 만들기</h1>
          <p className="text-gray-500">
            개인 일정이나 그룹 스케줄을 관리할 캘린더를 만드세요
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-6 space-y-6">
            {/* Name */}
            <Input
              label="캘린더 이름"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="예: 내 일정, 팀 프로젝트"
              required
            />

            {/* Color */}
            <ColorPicker
              label="색상"
              value={formData.color}
              onChange={(color) => setFormData({ ...formData, color })}
            />

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                설명 (선택)
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="캘린더에 대한 설명을 입력하세요"
                rows={3}
                className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#E85D4C] resize-none"
              />
            </div>

            {/* Public Toggle */}
            <div className="flex items-center justify-between py-3 border-t border-gray-200 dark:border-gray-700">
              <div>
                <p className="font-medium">공개 캘린더</p>
                <p className="text-sm text-gray-500">
                  다른 사람들이 이 캘린더를 검색하고 구독할 수 있습니다
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.isPublic}
                  onChange={(e) => setFormData({ ...formData, isPublic: e.target.checked })}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:ring-2 peer-focus:ring-[#E85D4C] rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#E85D4C]"></div>
              </label>
            </div>
          </div>

          {/* Submit Buttons */}
          <div className="flex gap-3">
            <Button
              type="button"
              variant="ghost"
              fullWidth
              onClick={() => router.back()}
            >
              취소
            </Button>
            <Button type="submit" fullWidth>
              생성하기
            </Button>
          </div>
        </form>
      </div>
    </AppShell>
  );
}
