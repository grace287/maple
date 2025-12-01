// ============================================================================
// Maple Calendar - Notification Settings Page
// 알림 설정 페이지
// ============================================================================

"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Bell,
  Mail,
  Smartphone,
  Clock,
  Calendar,
  Star,
  Volume2,
  VolumeX,
  ChevronLeft,
  Sparkles,
  MessageSquare,
  Zap,
  Gift,
  Users,
} from "lucide-react";
import Link from "next/link";
import { Header } from "@/components/layout/HeaderNew";
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Switch,
} from "@/components/ui/shadcn";

// ============================================================================
// Types & Data
// ============================================================================

interface NotificationSetting {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  enabled: boolean;
  category: "push" | "email" | "dday";
}

const initialSettings: NotificationSetting[] = [
  // Push Notifications
  { id: "push_new_event", title: "새 일정 알림", description: "구독 캘린더에 새 일정 추가 시", icon: Calendar, enabled: true, category: "push" },
  { id: "push_reminder", title: "일정 리마인더", description: "일정 시작 전 알림", icon: Clock, enabled: true, category: "push" },
  { id: "push_important", title: "중요 일정 강조", description: "중요 표시된 일정은 더 눈에 띄게", icon: Star, enabled: true, category: "push" },
  { id: "push_social", title: "공유 알림", description: "캘린더 초대 및 공유 요청", icon: Users, enabled: true, category: "push" },
  { id: "push_ai", title: "AI 추천 알림", description: "관심 가능성 높은 일정 추천", icon: Sparkles, enabled: false, category: "push" },
  // Email Notifications
  { id: "email_digest", title: "일간 요약", description: "오늘의 일정 요약 메일", icon: Mail, enabled: true, category: "email" },
  { id: "email_weekly", title: "주간 리포트", description: "이번 주 일정 요약", icon: MessageSquare, enabled: false, category: "email" },
  { id: "email_promo", title: "이벤트/프로모션", description: "Maple 소식 및 이벤트", icon: Gift, enabled: false, category: "email" },
  // D-Day Notifications
  { id: "dday_30", title: "D-30 알림", description: "30일 전 알림", icon: Zap, enabled: false, category: "dday" },
  { id: "dday_7", title: "D-7 알림", description: "7일 전 알림", icon: Zap, enabled: true, category: "dday" },
  { id: "dday_1", title: "D-1 알림", description: "1일 전 알림", icon: Zap, enabled: true, category: "dday" },
  { id: "dday_day", title: "당일 알림", description: "D-Day 당일 알림", icon: Zap, enabled: true, category: "dday" },
];

const reminderTimes = [
  { value: 5, label: "5분 전" },
  { value: 10, label: "10분 전" },
  { value: 15, label: "15분 전" },
  { value: 30, label: "30분 전" },
  { value: 60, label: "1시간 전" },
  { value: 120, label: "2시간 전" },
  { value: 1440, label: "1일 전" },
];

// ============================================================================
// Component
// ============================================================================

export default function NotificationSettingsPage() {
  const [settings, setSettings] = useState(initialSettings);
  const [reminderTime, setReminderTime] = useState(30);
  const [quietHoursEnabled, setQuietHoursEnabled] = useState(false);
  const [quietHoursStart, setQuietHoursStart] = useState("22:00");
  const [quietHoursEnd, setQuietHoursEnd] = useState("08:00");
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [vibrationEnabled, setVibrationEnabled] = useState(true);

  const toggleSetting = (id: string) => {
    setSettings(prev =>
      prev.map(s => s.id === id ? { ...s, enabled: !s.enabled } : s)
    );
  };

  const pushSettings = settings.filter(s => s.category === "push");
  const emailSettings = settings.filter(s => s.category === "email");
  const ddaySettings = settings.filter(s => s.category === "dday");

  return (
    <>
      <Header />
      <main className="min-h-screen" style={{ background: "linear-gradient(180deg, #FEF7F3 0%, #FFFFFF 100%)" }}>
        <div className="max-w-2xl mx-auto p-6 space-y-6">
          {/* Back & Title */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-4"
          >
            <Link href="/profile">
              <Button variant="ghost" size="icon" className="rounded-full">
                <ChevronLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-[#2D1B14]">알림 설정</h1>
              <p className="text-sm text-[#8B7355]">언제, 어떻게 알림받을지 설정하세요</p>
            </div>
          </motion.div>

          {/* Master Toggle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="border-[#D97757]/10 shadow-sm overflow-hidden">
              <div className="h-1 bg-gradient-to-r from-[#D97757] to-[#8B6914]" />
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#D97757] to-[#8B6914] flex items-center justify-center">
                      <Bell className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#2D1B14]">모든 알림</h3>
                      <p className="text-sm text-[#8B7355]">알림 전체 켜기/끄기</p>
                    </div>
                  </div>
                  <Switch defaultChecked className="data-[state=checked]:bg-[#D97757]" />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Push Notifications */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="border-[#D97757]/10 shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2 text-[#2D1B14]">
                  <Smartphone className="h-4 w-4 text-[#D97757]" />
                  푸시 알림
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0 space-y-1">
                {pushSettings.map((setting) => (
                  <motion.div
                    key={setting.id}
                    className="flex items-center justify-between p-3 rounded-xl hover:bg-[#FEF7F3] transition-colors"
                    whileHover={{ x: 2 }}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-[#D97757]/10 flex items-center justify-center">
                        <setting.icon className="h-4 w-4 text-[#D97757]" />
                      </div>
                      <div>
                        <p className="font-medium text-sm text-[#2D1B14]">{setting.title}</p>
                        <p className="text-xs text-[#8B7355]">{setting.description}</p>
                      </div>
                    </div>
                    <Switch
                      checked={setting.enabled}
                      onCheckedChange={() => toggleSetting(setting.id)}
                      className="data-[state=checked]:bg-[#D97757]"
                    />
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Reminder Time */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="border-[#D97757]/10 shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2 text-[#2D1B14]">
                  <Clock className="h-4 w-4 text-[#D97757]" />
                  기본 리마인더 시간
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-2">
                <div className="flex flex-wrap gap-2">
                  {reminderTimes.map((time) => (
                    <button
                      key={time.value}
                      onClick={() => setReminderTime(time.value)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                        reminderTime === time.value
                          ? "bg-[#D97757] text-white"
                          : "bg-[#F5F0EB] text-[#6B5C4C] hover:bg-[#D97757]/10 hover:text-[#D97757]"
                      }`}
                    >
                      {time.label}
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* D-Day Notifications */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="border-[#D97757]/10 shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2 text-[#2D1B14]">
                  <Star className="h-4 w-4 text-[#D97757]" />
                  D-Day 알림
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0 space-y-1">
                {ddaySettings.map((setting) => (
                  <motion.div
                    key={setting.id}
                    className="flex items-center justify-between p-3 rounded-xl hover:bg-[#FEF7F3] transition-colors"
                    whileHover={{ x: 2 }}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-[#8B6914]/10 flex items-center justify-center">
                        <setting.icon className="h-4 w-4 text-[#8B6914]" />
                      </div>
                      <div>
                        <p className="font-medium text-sm text-[#2D1B14]">{setting.title}</p>
                        <p className="text-xs text-[#8B7355]">{setting.description}</p>
                      </div>
                    </div>
                    <Switch
                      checked={setting.enabled}
                      onCheckedChange={() => toggleSetting(setting.id)}
                      className="data-[state=checked]:bg-[#8B6914]"
                    />
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Email Notifications */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Card className="border-[#D97757]/10 shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2 text-[#2D1B14]">
                  <Mail className="h-4 w-4 text-[#D97757]" />
                  이메일 알림
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0 space-y-1">
                {emailSettings.map((setting) => (
                  <motion.div
                    key={setting.id}
                    className="flex items-center justify-between p-3 rounded-xl hover:bg-[#FEF7F3] transition-colors"
                    whileHover={{ x: 2 }}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-[#D97757]/10 flex items-center justify-center">
                        <setting.icon className="h-4 w-4 text-[#D97757]" />
                      </div>
                      <div>
                        <p className="font-medium text-sm text-[#2D1B14]">{setting.title}</p>
                        <p className="text-xs text-[#8B7355]">{setting.description}</p>
                      </div>
                    </div>
                    <Switch
                      checked={setting.enabled}
                      onCheckedChange={() => toggleSetting(setting.id)}
                      className="data-[state=checked]:bg-[#D97757]"
                    />
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Sound & Vibration */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Card className="border-[#D97757]/10 shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2 text-[#2D1B14]">
                  <Volume2 className="h-4 w-4 text-[#D97757]" />
                  소리 및 진동
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0 space-y-1">
                <div className="flex items-center justify-between p-3 rounded-xl hover:bg-[#FEF7F3] transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#D97757]/10 flex items-center justify-center">
                      {soundEnabled ? <Volume2 className="h-4 w-4 text-[#D97757]" /> : <VolumeX className="h-4 w-4 text-[#D97757]" />}
                    </div>
                    <div>
                      <p className="font-medium text-sm text-[#2D1B14]">알림 소리</p>
                      <p className="text-xs text-[#8B7355]">알림 시 소리 재생</p>
                    </div>
                  </div>
                  <Switch
                    checked={soundEnabled}
                    onCheckedChange={setSoundEnabled}
                    className="data-[state=checked]:bg-[#D97757]"
                  />
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl hover:bg-[#FEF7F3] transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#D97757]/10 flex items-center justify-center">
                      <Smartphone className="h-4 w-4 text-[#D97757]" />
                    </div>
                    <div>
                      <p className="font-medium text-sm text-[#2D1B14]">진동</p>
                      <p className="text-xs text-[#8B7355]">알림 시 진동</p>
                    </div>
                  </div>
                  <Switch
                    checked={vibrationEnabled}
                    onCheckedChange={setVibrationEnabled}
                    className="data-[state=checked]:bg-[#D97757]"
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Quiet Hours */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <Card className="border-[#D97757]/10 shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2 text-[#2D1B14]">
                  <Clock className="h-4 w-4 text-[#D97757]" />
                  방해 금지 시간
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex items-center justify-between p-3 rounded-xl hover:bg-[#FEF7F3] transition-colors mb-3">
                  <div>
                    <p className="font-medium text-sm text-[#2D1B14]">방해 금지 모드</p>
                    <p className="text-xs text-[#8B7355]">설정 시간 동안 알림 없음</p>
                  </div>
                  <Switch
                    checked={quietHoursEnabled}
                    onCheckedChange={setQuietHoursEnabled}
                    className="data-[state=checked]:bg-[#D97757]"
                  />
                </div>
                {quietHoursEnabled && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="flex items-center gap-4 p-3 rounded-xl bg-[#FEF7F3]"
                  >
                    <div className="flex-1">
                      <label className="text-xs text-[#8B7355] block mb-1">시작</label>
                      <input
                        type="time"
                        value={quietHoursStart}
                        onChange={(e) => setQuietHoursStart(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-[#D97757]/20 text-sm"
                      />
                    </div>
                    <span className="text-[#8B7355] mt-4">~</span>
                    <div className="flex-1">
                      <label className="text-xs text-[#8B7355] block mb-1">종료</label>
                      <input
                        type="time"
                        value={quietHoursEnd}
                        onChange={(e) => setQuietHoursEnd(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-[#D97757]/20 text-sm"
                      />
                    </div>
                  </motion.div>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Save Button */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <Button className="w-full h-12 rounded-xl bg-[#D97757] hover:bg-[#C86347] text-white font-semibold">
              설정 저장
            </Button>
          </motion.div>

          <div className="h-8" />
        </div>
      </main>
    </>
  );
}
