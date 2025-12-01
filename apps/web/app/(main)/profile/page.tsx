// ============================================================================
// Maple Calendar - Enhanced Profile Page
// 프로필 페이지 (상세 구현)
// ============================================================================

"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Settings,
  Bell,
  Moon,
  Shield,
  LogOut,
  ChevronRight,
  Calendar,
  Heart,
  Star,
  TrendingUp,
  Edit2,
  Camera,
  Gift,
  Clock,
  Sparkles,
  Share2,
  Award,
} from "lucide-react";
import { Header } from "@/components/layout/HeaderNew";
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/shadcn";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/shadcn";

// ============================================================================
// Mock Data
// ============================================================================

const user = {
  id: "1",
  displayName: "Grace",
  email: "grace@maple.com",
  avatar: null,
  bio: "K-POP 덕질 중 🍁 르세라핌 최애 💜",
  joinedAt: "2024-06-15",
  tier: "Premium",
  badges: ["Early Adopter", "Super Fan", "Active User"],
};

const stats = {
  calendars: 5,
  subscriptions: 12,
  totalEvents: 156,
  savedEvents: 45,
  sharedCalendars: 3,
  streak: 28,
};

const myCalendars = [
  { id: "1", name: "개인 일정", color: "#3B82F6", eventCount: 12, isDefault: true },
  { id: "2", name: "업무", color: "#22C55E", eventCount: 8, isDefault: false },
  { id: "3", name: "친구들과 공유", color: "#F59E0B", eventCount: 4, shared: true, memberCount: 5 },
];

const subscribedCalendars = [
  { id: "3", name: "LE SSERAFIM", color: "#A855F7", eventCount: 24, upcomingCount: 3 },
  { id: "4", name: "NewJeans", color: "#EC4899", eventCount: 18, upcomingCount: 2 },
  { id: "5", name: "BTS Official", color: "#8B5CF6", eventCount: 45, upcomingCount: 5 },
  { id: "6", name: "aespa", color: "#06B6D4", eventCount: 22, upcomingCount: 1 },
];

const recentActivity = [
  { type: "subscribe", calendar: "TWICE", date: "2일 전", icon: "💜" },
  { type: "create", calendar: "개인 일정", event: "팬미팅 참석", date: "3일 전", icon: "📅" },
  { type: "share", calendar: "르세라핌 일정 공유", date: "5일 전", icon: "🔗" },
];

const upcomingDdays = [
  { title: "LE SSERAFIM 콘서트", dday: 14, color: "#A855F7" },
  { title: "NewJeans 팬미팅", dday: 21, color: "#EC4899" },
  { title: "aespa 컴백", dday: 7, color: "#06B6D4" },
];

// ============================================================================
// Component
// ============================================================================

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<"calendars" | "activity" | "dday">("calendars");

  const joinedDays = useMemo(() => {
    const now = new Date();
    return Math.floor(
      (now.getTime() - new Date(user.joinedAt).getTime()) / (1000 * 60 * 60 * 24)
    );
  }, []);

  return (
    <>
      <Header />
      <main className="min-h-screen" style={{ background: "linear-gradient(180deg, #FEF7F3 0%, #FFFFFF 100%)" }}>
        <div className="max-w-3xl mx-auto p-6 space-y-6">
          {/* Profile Header Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-white to-[#FEF7F3] rounded-3xl border border-[#D97757]/10 shadow-lg overflow-hidden"
          >
            {/* Banner */}
            <div className="h-28 relative" style={{ background: "linear-gradient(135deg, #D97757 0%, #B85C42 50%, #8B6914 100%)" }}>
              <button className="absolute top-4 right-4 p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors">
                <Camera className="h-4 w-4 text-white" />
              </button>
              <div className="absolute bottom-0 left-6 translate-y-1/2">
                <div className="w-20 h-20 rounded-full border-4 border-white shadow-lg overflow-hidden">
                  <Avatar className="w-full h-full">
                    <AvatarImage src={user.avatar || undefined} />
                    <AvatarFallback className="bg-gradient-to-br from-[#D97757] to-[#8B6914] text-white text-2xl font-bold">
                      {user.displayName[0]}
                    </AvatarFallback>
                  </Avatar>
                </div>
              </div>
            </div>

            {/* Profile Info */}
            <div className="pt-14 px-6 pb-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-3">
                    <h1 className="text-2xl font-bold text-[#2D1B14]">{user.displayName}</h1>
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold text-white" style={{ background: "linear-gradient(135deg, #8B6914 0%, #6B5010 100%)" }}>
                      <Sparkles className="h-3 w-3" />
                      {user.tier}
                    </span>
                  </div>
                  <p className="text-[#8B7355] mt-1">{user.email}</p>
                  <p className="text-[#6B5C4C] mt-2">{user.bio}</p>
                </div>
                <Button variant="outline" size="sm" className="rounded-full gap-2 border-[#D97757] text-[#D97757] hover:bg-[#D97757]/10">
                  <Edit2 className="h-4 w-4" />
                  편집
                </Button>
              </div>

              {/* Badges */}
              <div className="flex flex-wrap gap-2 mb-6">
                {user.badges.map((badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-[#D97757]/10 text-[#D97757]"
                  >
                    <Award className="h-3 w-3" />
                    {badge}
                  </span>
                ))}
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { icon: Calendar, value: stats.calendars, label: "내 캘린더", color: "#D97757" },
                  { icon: Heart, value: stats.subscriptions, label: "구독중", color: "#D97757" },
                  { icon: TrendingUp, value: stats.streak, label: "연속 접속", color: "#8B6914" },
                ].map((stat) => (
                  <motion.div
                    key={stat.label}
                    className="p-4 rounded-2xl text-center bg-[#D97757]/5"
                    whileHover={{ scale: 1.02, backgroundColor: "rgba(217, 119, 87, 0.1)" }}
                  >
                    <div className="flex items-center justify-center gap-2 text-2xl font-bold" style={{ color: stat.color }}>
                      <stat.icon className="h-5 w-5" />
                      {stat.value}
                    </div>
                    <p className="text-sm text-[#8B7355] mt-1">{stat.label}</p>
                  </motion.div>
                ))}
              </div>

              {/* Join Info */}
              <div className="flex items-center justify-center gap-2 mt-4 pt-4 border-t border-[#D97757]/10 text-sm text-[#8B7355]">
                <Gift className="h-4 w-4" />
                {joinedDays}일째 Maple과 함께하고 있어요! 🍁
              </div>
            </div>
          </motion.div>

          {/* Tabs */}
          <div className="flex gap-2 p-1 bg-[#F5F0EB] rounded-xl">
            {[
              { id: "calendars", label: "캘린더", icon: Calendar },
              { id: "activity", label: "활동", icon: Clock },
              { id: "dday", label: "D-Day", icon: Star },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-sm font-medium transition-all ${
                  activeTab === tab.id
                    ? "bg-white text-[#D97757] shadow-sm"
                    : "text-[#8B7355] hover:text-[#D97757]"
                }`}
              >
                <tab.icon className="h-4 w-4" />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <AnimatePresence mode="wait">
            {activeTab === "calendars" && (
              <motion.div
                key="calendars"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
              >
                {/* My Calendars */}
                <Card className="border-[#D97757]/10 shadow-sm">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base flex items-center gap-2 text-[#2D1B14]">
                        <Calendar className="h-4 w-4 text-[#D97757]" />
                        내 캘린더
                      </CardTitle>
                      <Button variant="ghost" size="sm" className="text-[#D97757]">
                        + 새 캘린더
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0 space-y-2">
                    {myCalendars.map((cal) => (
                      <motion.button
                        key={cal.id}
                        className="w-full flex items-center gap-3 p-3 rounded-xl transition-colors"
                        whileHover={{ backgroundColor: "rgba(217, 119, 87, 0.05)" }}
                      >
                        <div className="w-4 h-4 rounded-full shrink-0" style={{ backgroundColor: cal.color }} />
                        <div className="flex-1 text-left">
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-[#2D1B14]">{cal.name}</span>
                            {cal.isDefault && (
                              <span className="text-xs px-2 py-0.5 rounded-full bg-[#D97757]/10 text-[#D97757]">기본</span>
                            )}
                            {cal.shared && (
                              <span className="text-xs px-2 py-0.5 rounded-full bg-[#8B6914]/10 text-[#8B6914]">
                                공유 · {cal.memberCount}명
                              </span>
                            )}
                          </div>
                          <span className="text-sm text-[#8B7355]">{cal.eventCount}개 일정</span>
                        </div>
                        <ChevronRight className="h-4 w-4 text-[#C4B8A8]" />
                      </motion.button>
                    ))}
                  </CardContent>
                </Card>

                {/* Subscribed Calendars */}
                <Card className="border-[#D97757]/10 shadow-sm">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base flex items-center gap-2 text-[#2D1B14]">
                        <Heart className="h-4 w-4 text-[#D97757]" />
                        구독한 캘린더
                      </CardTitle>
                      <Button variant="ghost" size="sm" className="text-[#D97757]">더보기</Button>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0 space-y-2">
                    {subscribedCalendars.map((cal) => (
                      <motion.button
                        key={cal.id}
                        className="w-full flex items-center gap-3 p-3 rounded-xl transition-colors"
                        whileHover={{ backgroundColor: "rgba(217, 119, 87, 0.05)" }}
                      >
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-sm" style={{ backgroundColor: cal.color }}>
                          {cal.name[0]}
                        </div>
                        <div className="flex-1 text-left">
                          <span className="font-medium text-[#2D1B14]">{cal.name}</span>
                          <div className="flex items-center gap-3 text-sm text-[#8B7355]">
                            <span>{cal.eventCount}개 일정</span>
                            {cal.upcomingCount > 0 && (
                              <span className="text-[#D97757]">예정 {cal.upcomingCount}개</span>
                            )}
                          </div>
                        </div>
                        <ChevronRight className="h-4 w-4 text-[#C4B8A8]" />
                      </motion.button>
                    ))}
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {activeTab === "activity" && (
              <motion.div
                key="activity"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <Card className="border-[#D97757]/10 shadow-sm">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2 text-[#2D1B14]">
                      <Clock className="h-4 w-4 text-[#D97757]" />
                      최근 활동
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0 space-y-3">
                    {recentActivity.map((activity, index) => (
                      <div key={index} className="flex items-center gap-4 p-3 rounded-xl bg-[#FEF7F3]/50">
                        <span className="text-2xl">{activity.icon}</span>
                        <div className="flex-1">
                          <p className="text-sm text-[#2D1B14]">
                            {activity.type === "subscribe" && <><strong>{activity.calendar}</strong> 캘린더를 구독했어요</>}
                            {activity.type === "create" && <><strong>{activity.calendar}</strong>에 &quot;{activity.event}&quot; 일정 추가</>}
                            {activity.type === "share" && <><strong>{activity.calendar}</strong></>}
                          </p>
                          <span className="text-xs text-[#8B7355]">{activity.date}</span>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {activeTab === "dday" && (
              <motion.div
                key="dday"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <Card className="border-[#D97757]/10 shadow-sm">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2 text-[#2D1B14]">
                      <Star className="h-4 w-4 text-[#D97757]" />
                      나의 D-Day
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0 space-y-3">
                    {upcomingDdays.map((dday, index) => (
                      <motion.div
                        key={index}
                        className="flex items-center gap-4 p-4 rounded-xl"
                        style={{ backgroundColor: `${dday.color}10` }}
                        whileHover={{ scale: 1.01 }}
                      >
                        <div className="w-16 h-16 rounded-2xl flex flex-col items-center justify-center text-white" style={{ backgroundColor: dday.color }}>
                          <span className="text-xs font-medium">D-</span>
                          <span className="text-xl font-bold">{dday.dday}</span>
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold text-[#2D1B14]">{dday.title}</p>
                          <p className="text-sm text-[#8B7355]">{dday.dday}일 후</p>
                        </div>
                        <Button variant="ghost" size="sm" className="text-[#8B7355]">
                          <Share2 className="h-4 w-4" />
                        </Button>
                      </motion.div>
                    ))}
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Settings Menu */}
          <Card className="border-[#D97757]/10 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2 text-[#2D1B14]">
                <Settings className="h-4 w-4 text-[#D97757]" />
                설정
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0 space-y-1">
              {[
                { icon: Bell, label: "알림 설정", href: "/settings/notifications", desc: "푸시, 이메일 알림" },
                { icon: Moon, label: "테마", href: "/settings/theme", desc: "다크모드, 컬러" },
                { icon: Shield, label: "개인정보", href: "/settings/privacy", desc: "데이터, 보안" },
                { icon: Settings, label: "계정 설정", href: "/settings/account", desc: "프로필, 비밀번호" },
              ].map((item) => (
                <motion.button
                  key={item.label}
                  className="w-full flex items-center gap-3 p-3 rounded-xl transition-colors"
                  whileHover={{ backgroundColor: "rgba(217, 119, 87, 0.05)" }}
                >
                  <div className="w-10 h-10 rounded-xl bg-[#FEF7F3] flex items-center justify-center">
                    <item.icon className="h-5 w-5 text-[#D97757]" />
                  </div>
                  <div className="flex-1 text-left">
                    <span className="font-medium text-[#2D1B14]">{item.label}</span>
                    <p className="text-xs text-[#8B7355]">{item.desc}</p>
                  </div>
                  <ChevronRight className="h-4 w-4 text-[#C4B8A8]" />
                </motion.button>
              ))}
            </CardContent>
          </Card>

          {/* Logout */}
          <Button variant="outline" className="w-full text-red-500 hover:text-red-600 hover:bg-red-50 border-red-200 rounded-xl h-12">
            <LogOut className="h-4 w-4 mr-2" />
            로그아웃
          </Button>

          {/* Footer */}
          <div className="text-center text-sm text-[#C4B8A8] pb-8">
            Maple Calendar v1.0.0 · Made with 🍁
          </div>
        </div>
      </main>
    </>
  );
}
