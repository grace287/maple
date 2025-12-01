// ============================================================================
// Maple Calendar - Calendar Detail Page
// 캘린더 상세 페이지 (구독 정보)
// ============================================================================

"use client";

import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  Calendar,
  Users,
  Star,
  Bell,
  BellOff,
  Share2,
  ChevronLeft,
  Check,
  Crown,
  Heart,
  Sparkles,
  Clock,
  MapPin,
  ExternalLink,
  Info,
  Settings,
  MoreHorizontal,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import { Header } from "@/components/layout/HeaderNew";
import {
  Button,
  Card,
  CardContent,
  Badge,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Avatar,
  AvatarImage,
  AvatarFallback,
  Switch,
} from "@/components/ui/shadcn";

// ============================================================================
// Mock Data
// ============================================================================

interface CalendarEvent {
  id: string;
  title: string;
  date: Date;
  time?: string;
  location?: string;
  type: "concert" | "broadcast" | "release" | "birthday" | "fanmeeting" | "other";
  isImportant?: boolean;
}

interface CalendarDetail {
  id: string;
  name: string;
  category: string;
  description: string;
  avatar: string;
  coverImage: string;
  subscriberCount: number;
  eventCount: number;
  isVerified: boolean;
  isSubscribed: boolean;
  notificationsEnabled: boolean;
  createdAt: Date;
  updatedAt: Date;
  managers: { name: string; avatar: string }[];
  tags: string[];
  upcomingEvents: CalendarEvent[];
  pastEvents: CalendarEvent[];
}

const mockCalendar: CalendarDetail = {
  id: "1",
  name: "뉴진스 (NewJeans)",
  category: "아이돌",
  description: "뉴진스 공식 일정 캘린더입니다. 콘서트, 방송, 팬미팅, 컴백 등 모든 공식 일정을 확인하세요. 실시간 업데이트되며 정확한 정보를 제공합니다.",
  avatar: "https://i.pravatar.cc/200?img=1",
  coverImage: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800",
  subscriberCount: 125000,
  eventCount: 243,
  isVerified: true,
  isSubscribed: true,
  notificationsEnabled: true,
  createdAt: new Date("2022-07-22"),
  updatedAt: new Date(),
  managers: [
    { name: "Maple Official", avatar: "https://i.pravatar.cc/100?img=10" },
    { name: "NewJeans Staff", avatar: "https://i.pravatar.cc/100?img=11" },
  ],
  tags: ["K-POP", "아이돌", "뉴진스", "하이브"],
  upcomingEvents: [
    { id: "1", title: "뉴진스 팬미팅 'Bunnies Camp'", date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), time: "18:00", location: "서울 KSPO DOME", type: "fanmeeting", isImportant: true },
    { id: "2", title: "KBS 뮤직뱅크 출연", date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), time: "17:30", location: "여의도 KBS", type: "broadcast" },
    { id: "3", title: "민지 생일", date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), type: "birthday", isImportant: true },
    { id: "4", title: "정규 2집 발매", date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), type: "release", isImportant: true },
    { id: "5", title: "MBC 음악중심 출연", date: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000), time: "15:30", location: "상암 MBC", type: "broadcast" },
  ],
  pastEvents: [
    { id: "p1", title: "뉴진스 월드투어 서울 콘서트", date: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000), location: "잠실 올림픽 주경기장", type: "concert" },
    { id: "p2", title: "SBS 인기가요 출연", date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), location: "SBS 프리즘타워", type: "broadcast" },
    { id: "p3", title: "신곡 'How Sweet' 발매", date: new Date(Date.now() - 21 * 24 * 60 * 60 * 1000), type: "release" },
  ],
};

const eventTypeColors: Record<string, { bg: string; text: string; icon: React.ElementType }> = {
  concert: { bg: "bg-purple-100", text: "text-purple-700", icon: Star },
  broadcast: { bg: "bg-blue-100", text: "text-blue-700", icon: ExternalLink },
  release: { bg: "bg-green-100", text: "text-green-700", icon: Sparkles },
  birthday: { bg: "bg-pink-100", text: "text-pink-700", icon: Heart },
  fanmeeting: { bg: "bg-amber-100", text: "text-amber-700", icon: Users },
  other: { bg: "bg-gray-100", text: "text-gray-700", icon: Calendar },
};

const eventTypeLabels: Record<string, string> = {
  concert: "콘서트",
  broadcast: "방송",
  release: "발매",
  birthday: "생일",
  fanmeeting: "팬미팅",
  other: "기타",
};

// ============================================================================
// Helper Functions
// ============================================================================

function formatDate(date: Date): string {
  const now = new Date();
  const diff = date.getTime() - now.getTime();
  const days = Math.ceil(diff / (1000 * 60 * 60 * 24));

  if (days === 0) return "오늘";
  if (days === 1) return "내일";
  if (days > 0 && days <= 7) return `D-${days}`;
  return date.toLocaleDateString("ko-KR", { month: "short", day: "numeric" });
}

function formatNumber(num: number): string {
  if (num >= 10000) return `${(num / 10000).toFixed(1)}만`;
  if (num >= 1000) return `${(num / 1000).toFixed(1)}천`;
  return num.toString();
}

// ============================================================================
// Components
// ============================================================================

function EventCard({ event, isPast = false }: { event: CalendarEvent; isPast?: boolean }) {
  const typeStyle = eventTypeColors[event.type] || eventTypeColors.other;
  const TypeIcon = typeStyle.icon;

  return (
    <motion.div
      whileHover={{ scale: 1.01, x: 3 }}
      className={`p-4 rounded-2xl border border-[#D97757]/10 bg-white hover:shadow-md transition-all ${isPast ? "opacity-60" : ""}`}
    >
      <div className="flex items-start gap-4">
        {/* Date Badge */}
        <div className={`flex-shrink-0 w-14 h-14 rounded-2xl flex flex-col items-center justify-center ${
          event.isImportant && !isPast ? "bg-gradient-to-br from-[#D97757] to-[#8B6914] text-white" : "bg-[#FEF7F3] text-[#D97757]"
        }`}>
          <span className="text-xs font-medium">{event.date.toLocaleDateString("ko-KR", { month: "short" })}</span>
          <span className="text-lg font-bold">{event.date.getDate()}</span>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <Badge className={`text-xs ${typeStyle.bg} ${typeStyle.text} border-0`}>
              <TypeIcon className="h-3 w-3 mr-1" />
              {eventTypeLabels[event.type]}
            </Badge>
            {event.isImportant && !isPast && (
              <Badge className="bg-[#D97757]/10 text-[#D97757] text-xs border-0">
                <Star className="h-3 w-3 mr-1 fill-current" />
                중요
              </Badge>
            )}
            {!isPast && (
              <span className="text-xs text-[#D97757] font-semibold ml-auto">{formatDate(event.date)}</span>
            )}
          </div>
          <h4 className="font-semibold text-[#2D1B14] truncate">{event.title}</h4>
          <div className="flex items-center gap-3 mt-1 text-xs text-[#8B7355]">
            {event.time && (
              <span className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {event.time}
              </span>
            )}
            {event.location && (
              <span className="flex items-center gap-1">
                <MapPin className="h-3 w-3" />
                {event.location}
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ============================================================================
// Main Component
// ============================================================================

export default function CalendarDetailPage() {
  const params = useParams();
  const calendarId = params.id; // Use the calendar ID
  // In real app, fetch calendar by calendarId
  const [calendar, setCalendar] = useState(mockCalendar);
  const [activeTab, setActiveTab] = useState("upcoming");
  const [nowTime] = useState(() => Date.now()); // Capture once at mount

  const toggleSubscription = () => {
    setCalendar(prev => ({ ...prev, isSubscribed: !prev.isSubscribed }));
  };

  const toggleNotifications = () => {
    setCalendar(prev => ({ ...prev, notificationsEnabled: !prev.notificationsEnabled }));
  };

  const daysUsingCalendar = useMemo(() => {
    return Math.floor((nowTime - calendar.createdAt.getTime()) / (1000 * 60 * 60 * 24));
  }, [nowTime, calendar.createdAt]);

  return (
    <>
      <Header />
      <main className="min-h-screen bg-white">
        {/* Cover Image */}
        <div className="relative h-48 md:h-64 overflow-hidden">
          <Image
            src={calendar.coverImage}
            alt={calendar.name}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60" />
          
          {/* Back Button */}
          <Link href="/" className="absolute top-4 left-4 z-10">
            <Button variant="ghost" size="icon" className="rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/40">
              <ChevronLeft className="h-5 w-5 text-white" />
            </Button>
          </Link>

          {/* More Options */}
          <Button variant="ghost" size="icon" className="absolute top-4 right-4 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/40">
            <MoreHorizontal className="h-5 w-5 text-white" />
          </Button>
        </div>

        {/* Profile Section */}
        <div className="max-w-4xl mx-auto px-6 -mt-16 relative z-10">
          <div className="flex flex-col md:flex-row gap-6 items-start">
            {/* Avatar */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex-shrink-0"
            >
              <Avatar className="w-28 h-28 border-4 border-white shadow-xl">
                <AvatarImage src={calendar.avatar} alt={calendar.name} />
                <AvatarFallback className="text-2xl bg-gradient-to-br from-[#D97757] to-[#8B6914] text-white">
                  {calendar.name[0]}
                </AvatarFallback>
              </Avatar>
            </motion.div>

            {/* Info */}
            <div className="flex-1 min-w-0 pt-2">
              <div className="flex items-center gap-2 mb-1">
                <h1 className="text-2xl font-bold text-[#2D1B14]">{calendar.name}</h1>
                {calendar.isVerified && (
                  <div className="w-6 h-6 rounded-full bg-[#D97757] flex items-center justify-center">
                    <Check className="h-4 w-4 text-white" />
                  </div>
                )}
              </div>
              <div className="flex items-center gap-2 text-sm text-[#8B7355] mb-3">
                <Badge variant="secondary" className="bg-[#FEF7F3] text-[#D97757] border-0">
                  {calendar.category}
                </Badge>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Users className="h-4 w-4" />
                  {formatNumber(calendar.subscriberCount)} 구독
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {calendar.eventCount}개 일정
                </span>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2">
                <Button
                  onClick={toggleSubscription}
                  className={`rounded-full px-6 ${
                    calendar.isSubscribed
                      ? "bg-[#F5F0EB] text-[#2D1B14] hover:bg-[#E5E0DB]"
                      : "bg-[#D97757] text-white hover:bg-[#C86347]"
                  }`}
                >
                  {calendar.isSubscribed ? (
                    <>
                      <Check className="h-4 w-4 mr-2" />
                      구독중
                    </>
                  ) : (
                    <>
                      <Star className="h-4 w-4 mr-2" />
                      구독하기
                    </>
                  )}
                </Button>
                
                <Button
                  variant="outline"
                  size="icon"
                  onClick={toggleNotifications}
                  className={`rounded-full border-[#D97757]/20 ${
                    calendar.notificationsEnabled ? "bg-[#D97757]/10 text-[#D97757]" : ""
                  }`}
                >
                  {calendar.notificationsEnabled ? <Bell className="h-4 w-4" /> : <BellOff className="h-4 w-4" />}
                </Button>

                <Button variant="outline" size="icon" className="rounded-full border-[#D97757]/20">
                  <Share2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="mt-6 border-[#D97757]/10 shadow-sm">
              <CardContent className="p-5">
                <div className="flex items-start gap-3">
                  <Info className="h-5 w-5 text-[#D97757] flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-[#6B5C4C] leading-relaxed">{calendar.description}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Subscription Info Card */}
          {calendar.isSubscribed && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="mt-4 border-[#D97757]/10 shadow-sm overflow-hidden">
                <div className="h-1 bg-gradient-to-r from-[#D97757] to-[#8B6914]" />
                <CardContent className="p-5">
                  <div className="flex items-center gap-2 mb-4">
                    <Crown className="h-5 w-5 text-[#8B6914]" />
                    <h3 className="font-semibold text-[#2D1B14]">나의 구독 정보</h3>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center p-3 rounded-xl bg-[#FEF7F3]">
                      <p className="text-2xl font-bold text-[#D97757]">{daysUsingCalendar}</p>
                      <p className="text-xs text-[#8B7355]">구독일수</p>
                    </div>
                    <div className="text-center p-3 rounded-xl bg-[#FEF7F3]">
                      <p className="text-2xl font-bold text-[#D97757]">{calendar.upcomingEvents.length}</p>
                      <p className="text-xs text-[#8B7355]">예정 일정</p>
                    </div>
                    <div className="text-center p-3 rounded-xl bg-[#FEF7F3]">
                      <p className="text-2xl font-bold text-[#D97757]">{calendar.upcomingEvents.filter(e => e.isImportant).length}</p>
                      <p className="text-xs text-[#8B7355]">중요 일정</p>
                    </div>
                    <div className="text-center p-3 rounded-xl bg-[#FEF7F3]">
                      <p className="text-2xl font-bold text-[#D97757]">{calendar.notificationsEnabled ? "ON" : "OFF"}</p>
                      <p className="text-xs text-[#8B7355]">알림 상태</p>
                    </div>
                  </div>

                  {/* Notification Settings Quick Access */}
                  <div className="mt-4 p-3 rounded-xl bg-[#F5F0EB] flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Bell className="h-4 w-4 text-[#D97757]" />
                      <span className="text-sm text-[#2D1B14]">알림 받기</span>
                    </div>
                    <Switch
                      checked={calendar.notificationsEnabled}
                      onCheckedChange={toggleNotifications}
                      className="data-[state=checked]:bg-[#D97757]"
                    />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Tags */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-4 flex flex-wrap gap-2"
          >
            {calendar.tags.map(tag => (
              <Badge key={tag} variant="outline" className="border-[#D97757]/20 text-[#8B7355] text-xs rounded-full">
                #{tag}
              </Badge>
            ))}
          </motion.div>

          {/* Managers */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-4 flex items-center gap-2 text-sm text-[#8B7355]"
          >
            <Settings className="h-4 w-4" />
            <span>관리:</span>
            <div className="flex -space-x-2">
              {calendar.managers.map((manager, idx) => (
                <Avatar key={idx} className="w-6 h-6 border-2 border-white">
                  <AvatarImage src={manager.avatar} alt={manager.name} />
                  <AvatarFallback>{manager.name[0]}</AvatarFallback>
                </Avatar>
              ))}
            </div>
            <span className="text-xs">{calendar.managers.map(m => m.name).join(", ")}</span>
          </motion.div>

          {/* Events Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-8"
          >
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="w-full h-12 bg-[#F5F0EB] rounded-2xl p-1">
                <TabsTrigger
                  value="upcoming"
                  className="flex-1 rounded-xl data-[state=active]:bg-white data-[state=active]:text-[#D97757] data-[state=active]:shadow-sm"
                >
                  <Calendar className="h-4 w-4 mr-2" />
                  예정 일정
                  <Badge className="ml-2 bg-[#D97757]/10 text-[#D97757] text-xs border-0">
                    {calendar.upcomingEvents.length}
                  </Badge>
                </TabsTrigger>
                <TabsTrigger
                  value="past"
                  className="flex-1 rounded-xl data-[state=active]:bg-white data-[state=active]:text-[#D97757] data-[state=active]:shadow-sm"
                >
                  <Clock className="h-4 w-4 mr-2" />
                  지난 일정
                </TabsTrigger>
              </TabsList>

              <TabsContent value="upcoming" className="mt-4 space-y-3">
                {calendar.upcomingEvents.length === 0 ? (
                  <div className="text-center py-12 text-[#8B7355]">
                    <Calendar className="h-12 w-12 mx-auto mb-3 opacity-30" />
                    <p>예정된 일정이 없습니다</p>
                  </div>
                ) : (
                  calendar.upcomingEvents.map((event, idx) => (
                    <motion.div
                      key={event.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 * idx }}
                    >
                      <EventCard event={event} />
                    </motion.div>
                  ))
                )}
              </TabsContent>

              <TabsContent value="past" className="mt-4 space-y-3">
                {calendar.pastEvents.length === 0 ? (
                  <div className="text-center py-12 text-[#8B7355]">
                    <Clock className="h-12 w-12 mx-auto mb-3 opacity-30" />
                    <p>지난 일정이 없습니다</p>
                  </div>
                ) : (
                  calendar.pastEvents.map((event, idx) => (
                    <motion.div
                      key={event.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 * idx }}
                    >
                      <EventCard event={event} isPast />
                    </motion.div>
                  ))
                )}
              </TabsContent>
            </Tabs>
          </motion.div>

          <div className="h-16" />
        </div>
      </main>
    </>
  );
}
