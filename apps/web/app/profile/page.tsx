'use client';

import { useState } from 'react';
import { AppShell } from '@/components/layout';
import { Button, Input, Avatar, Card } from '@/components/ui';

// Mock user data
const mockUser = {
  id: '1',
  email: 'grace@example.com',
  nickname: 'grace',
  name: 'Grace Lucia',
  username: 'grace287',
  birthday: '1999-02-87',
  avatar: null,
  createdAt: new Date(2024, 0, 1),
};

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    nickname: mockUser.nickname,
    name: mockUser.name || '',
    birthday: mockUser.birthday || '',
  });

  const handleSave = () => {
    console.log('Save profile:', formData);
    setIsEditing(false);
  };

  return (
    <AppShell>
      <div className="max-w-lg mx-auto">
        {/* Profile Header */}
        <div className="text-center mb-8">
          <div className="relative inline-block">
            <Avatar name={mockUser.nickname} size="xl" />
            {isEditing && (
              <button className="absolute bottom-0 right-0 w-8 h-8 bg-[#E85D4C] text-white rounded-full flex items-center justify-center shadow-lg hover:bg-[#D14A3A] transition-colors">
                <EditIcon />
              </button>
            )}
          </div>
          <h1 className="text-2xl font-bold mt-4">{mockUser.nickname}</h1>
          <p className="text-gray-500">{mockUser.email}</p>
        </div>

        {/* Profile Info */}
        <Card className="mb-6">
          {isEditing ? (
            <div className="space-y-4">
              <Input
                label="닉네임"
                value={formData.nickname}
                onChange={(e) => setFormData({ ...formData, nickname: e.target.value })}
              />
              <Input
                label="이름"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
              <Input
                label="생일"
                type="date"
                value={formData.birthday}
                onChange={(e) => setFormData({ ...formData, birthday: e.target.value })}
              />
            </div>
          ) : (
            <div className="space-y-4">
              <ProfileItem label="닉네임" value={mockUser.nickname} />
              <ProfileItem label="이름" value={mockUser.name || '-'} />
              <ProfileItem label="아이디" value={mockUser.username || '-'} />
              <ProfileItem label="생일" value={mockUser.birthday || '-'} />
              <ProfileItem
                label="가입일"
                value={new Intl.DateTimeFormat('ko-KR').format(mockUser.createdAt)}
              />
            </div>
          )}
        </Card>

        {/* Action Buttons */}
        <div className="space-y-3">
          {isEditing ? (
            <div className="flex gap-3">
              <Button variant="ghost" fullWidth onClick={() => setIsEditing(false)}>
                취소
              </Button>
              <Button fullWidth onClick={handleSave}>
                저장
              </Button>
            </div>
          ) : (
            <Button fullWidth onClick={() => setIsEditing(true)}>
              프로필 수정
            </Button>
          )}

          <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
            <Button variant="ghost" fullWidth className="text-gray-500">
              로그아웃
            </Button>
            <Button variant="ghost" fullWidth className="text-red-500 mt-2">
              계정 삭제
            </Button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

function ProfileItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800 last:border-0">
      <span className="text-gray-500">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}

function EditIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
    </svg>
  );
}
