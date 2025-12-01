// ============================================================================
// Maple Calendar - Enhanced Search Page
// 통합 검색 페이지 (아이돌/캘린더/일정)
// ============================================================================

"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Users,
  Star,
  TrendingUp,
  Calendar,
  Music,
  Film,
  Gamepad2,
  Mic2,
  X,
  SlidersHorizontal,
  Heart,
  Clock,
  Sparkles,
} from "lucide-react";
import { Input, Button, Card, CardContent } from "@/components/ui/shadcn";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/shadcn";
import { Header } from "@/components/layout/HeaderNew";
import { cn } from "@/lib/utils";

// ============================================================================
// Mock Data
// ============================================================================

const categories = [
  { id: "all", name: "전체", icon: Sparkles },
  { id: "idol", name: "아이돌", icon: Music },
  { id: "actor", name: "배우", icon: Film },
  { id: "musician", name: "뮤지션", icon: Mic2 },
  { id: "sports", name: "스포츠", icon: null },
  { id: "streamer", name: "스트리머", icon: Gamepad2 },
];

const popularCalendars = [
  {
    id: "1",
    name: "LE SSERAFIM",
    category: "idol",
    subscribers: 15420,
    color: "#A855F7",
    avatar: null,
    isVerified: true,
    upcomingEvents: 3,
    recentEvent: "팬사인회",
    tags: ["HYBE", "걸그룹"],
  },
  {
    id: "2",
    name: "NewJeans",
    category: "idol",
    subscribers: 12300,
    color: "#EC4899",
    avatar: null,
    isVerified: true,
    upcomingEvents: 2,
    recentEvent: "컴백 쇼케이스",
    tags: ["ADOR", "걸그룹"],
  },
  {
    id: "3",
    name: "aespa",
    category: "idol",
    subscribers: 11800,
    color: "#06B6D4",
    avatar: null,
    isVerified: true,
    upcomingEvents: 5,
    recentEvent: "월드투어",
    tags: ["SM", "걸그룹"],
  },
  {
    id: "4",
    name: "BTS",
    category: "idol",
    subscribers: 25000,
    color: "#8B5CF6",
    avatar: null,
    isVerified: true,
    upcomingEvents: 1,
    recentEvent: "멤버 솔로 활동",
    tags: ["HYBE", "보이그룹"],
  },
  {
    id: "5",
    name: "IVE",
    category: "idol",
    subscribers: 9500,
    color: "#F43F5E",
    avatar: null,
    isVerified: true,
    upcomingEvents: 4,
    recentEvent: "팬미팅",
    tags: ["스타쉽", "걸그룹"],
  },
  {
    id: "6",
    name: "(G)I-DLE",
    category: "idol",
    subscribers: 8900,
    color: "#EAB308",
    avatar: null,
    isVerified: true,
    upcomingEvents: 2,
    recentEvent: "콘서트",
    tags: ["큐브", "걸그룹"],
  },
  {
    id: "7",
    name: "SEVENTEEN",
    category: "idol",
    subscribers: 18200,
    color: "#10B981",
    avatar: null,
    isVerified: true,
    upcomingEvents: 6,
    recentEvent: "팬미팅",
    tags: ["플레디스", "보이그룹"],
  },
  {
    id: "8",
    name: "Stray Kids",
    category: "idol",
    subscribers: 16500,
    color: "#EF4444",
    avatar: null,
    isVerified: true,
    upcomingEvents: 3,
    recentEvent: "월드투어",
    tags: ["JYP", "보이그룹"],
  },
];

const recentSearches = ["르세라핌", "뉴진스 팬미팅", "BTS", "에스파 콘서트"];

const trendingKeywords = [
  { keyword: "컴백", count: 1234 },
  { keyword: "팬사인회", count: 856 },
  { keyword: "콘서트", count: 2341 },
  { keyword: "팬미팅", count: 1023 },
];

// ============================================================================
// Component
// ============================================================================

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [subscribedIds, setSubscribedIds] = useState<string[]>(["1", "4"]);
  const [showFilters, setShowFilters] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);

  const filteredCalendars = useMemo(() => {
    return popularCalendars.filter((cal) => {
      const matchesSearch = cal.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        cal.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesCategory = selectedCategory === "all" || cal.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const trendingCalendars = popularCalendars.slice(0, 3);

  const formatSubscribers = (count: number) => {
    if (count >= 10000) {
      return `${(count / 10000).toFixed(1)}만`;
    }
    return count.toLocaleString();
  };

  const handleSubscribe = (id: string) => {
    setSubscribedIds(prev =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const clearSearch = () => {
    setSearchQuery("");
  };

  return (
    <>
      <Header />
      <main className="min-h-screen" style={{ background: "linear-gradient(180deg, #FEF7F3 0%, #FFFFFF 100%)" }}>
        <div className="max-w-4xl mx-auto p-6 space-y-6">
          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative"
          >
            <div className={cn(
              "relative rounded-2xl transition-all duration-300",
              searchFocused && "ring-2 ring-[#D97757]/30"
            )}>
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-[#D97757]" />
              <Input
                type="text"
                placeholder="아티스트, 캘린더, 일정 검색..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
                className="pl-14 pr-20 h-14 text-base rounded-2xl border-[#D97757]/20 bg-white shadow-sm focus:border-[#D97757]/40"
              />
              {searchQuery && (
                <button
                  onClick={clearSearch}
                  className="absolute right-14 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-[#D97757]/10"
                >
                  <X className="h-4 w-4 text-[#8B7355]" />
                </button>
              )}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={cn(
                  "absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-xl transition-colors",
                  showFilters ? "bg-[#D97757] text-white" : "bg-[#D97757]/10 text-[#D97757]"
                )}
              >
                <SlidersHorizontal className="h-4 w-4" />
              </button>
            </div>
          </motion.div>

          {/* Categories */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="flex flex-wrap gap-2"
          >
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <Button
                  key={cat.id}
                  variant={isSelected ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={cn(
                    "rounded-full gap-2 transition-all",
                    isSelected
                      ? "bg-[#D97757] hover:bg-[#C86347] text-white border-transparent"
                      : "border-[#D97757]/20 text-[#6B5C4C] hover:border-[#D97757]/40 hover:text-[#D97757]"
                  )}
                >
                  {cat.icon && <cat.icon className="h-4 w-4" />}
                  {cat.name}
                </Button>
              );
            })}
          </motion.div>

          {/* Recent Searches & Trending (when not searching) */}
          <AnimatePresence>
            {!searchQuery && selectedCategory === "all" && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                {/* Recent Searches */}
                <Card className="border-[#D97757]/10">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-3 text-sm font-semibold text-[#2D1B14]">
                      <Clock className="h-4 w-4 text-[#D97757]" />
                      최근 검색
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {recentSearches.map((term) => (
                        <button
                          key={term}
                          onClick={() => setSearchQuery(term)}
                          className="px-3 py-1.5 rounded-full bg-[#F5F0EB] text-sm text-[#6B5C4C] hover:bg-[#D97757]/10 hover:text-[#D97757] transition-colors"
                        >
                          {term}
                        </button>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Trending Keywords */}
                <Card className="border-[#D97757]/10">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-3 text-sm font-semibold text-[#2D1B14]">
                      <TrendingUp className="h-4 w-4 text-[#D97757]" />
                      실시간 인기
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {trendingKeywords.map((item, index) => (
                        <button
                          key={item.keyword}
                          onClick={() => setSearchQuery(item.keyword)}
                          className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FEF7F3] text-sm hover:bg-[#D97757]/10 transition-colors"
                        >
                          <span className="w-5 h-5 rounded-full bg-[#D97757] text-white text-xs flex items-center justify-center font-bold">
                            {index + 1}
                          </span>
                          <span className="text-[#2D1B14]">{item.keyword}</span>
                        </button>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Trending Section */}
          {!searchQuery && selectedCategory === "all" && (
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-[#D97757]/10">
                  <TrendingUp className="h-4 w-4 text-[#D97757]" />
                  <span className="text-sm font-semibold text-[#D97757]">인기 급상승</span>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {trendingCalendars.map((cal, index) => (
                  <motion.div
                    key={cal.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * index }}
                  >
                    <Card className="overflow-hidden border-[#D97757]/10 hover:shadow-lg transition-shadow cursor-pointer group">
                      <div className="h-2" style={{ backgroundColor: cal.color }} />
                      <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="relative">
                            <Avatar className="h-14 w-14 ring-2 ring-white shadow-md">
                              <AvatarImage src={cal.avatar || undefined} />
                              <AvatarFallback
                                style={{ backgroundColor: cal.color }}
                                className="text-white font-bold text-lg"
                              >
                                {cal.name[0]}
                              </AvatarFallback>
                            </Avatar>
                            <span className="absolute -top-1 -left-1 w-6 h-6 bg-gradient-to-br from-[#D97757] to-[#C86347] text-white text-xs font-bold rounded-full flex items-center justify-center shadow-md">
                              {index + 1}
                            </span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span className="font-bold text-[#2D1B14] truncate">
                                {cal.name}
                              </span>
                              {cal.isVerified && (
                                <Star className="h-4 w-4 text-[#D97757] fill-[#D97757] shrink-0" />
                              )}
                            </div>
                            <span className="text-sm text-[#8B7355]">
                              {formatSubscribers(cal.subscribers)}명 구독
                            </span>
                            <div className="flex items-center gap-1 mt-1">
                              <Calendar className="h-3 w-3 text-[#D97757]" />
                              <span className="text-xs text-[#D97757]">
                                예정 {cal.upcomingEvents}개
                              </span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.section>
          )}

          {/* Search Results / All Calendars */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-[#2D1B14]">
                {searchQuery ? `"${searchQuery}" 검색 결과` : "모든 캘린더"}
              </h2>
              <span className="text-sm text-[#8B7355]">
                {filteredCalendars.length}개
              </span>
            </div>

            <div className="space-y-3">
              {filteredCalendars.map((cal, index) => {
                const isSubscribed = subscribedIds.includes(cal.id);
                return (
                  <motion.div
                    key={cal.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * index }}
                  >
                    <Card className="border-[#D97757]/10 hover:border-[#D97757]/30 transition-all hover:shadow-md">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-4">
                          <Avatar className="h-14 w-14 ring-2 ring-white shadow-sm">
                            <AvatarImage src={cal.avatar || undefined} />
                            <AvatarFallback
                              style={{ backgroundColor: cal.color }}
                              className="text-white font-bold text-lg"
                            >
                              {cal.name[0]}
                            </AvatarFallback>
                          </Avatar>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-bold text-[#2D1B14]">{cal.name}</span>
                              {cal.isVerified && (
                                <Star className="h-4 w-4 text-[#D97757] fill-[#D97757]" />
                              )}
                            </div>
                            <div className="flex items-center gap-3 text-sm text-[#8B7355]">
                              <span className="flex items-center gap-1">
                                <Users className="h-3.5 w-3.5" />
                                {formatSubscribers(cal.subscribers)}
                              </span>
                              <span className="flex items-center gap-1 text-[#D97757]">
                                <Calendar className="h-3.5 w-3.5" />
                                예정 {cal.upcomingEvents}개
                              </span>
                            </div>
                            <div className="flex gap-1.5 mt-2">
                              {cal.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="px-2 py-0.5 rounded-md bg-[#F5F0EB] text-xs text-[#6B5C4C]"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>

                          <Button
                            variant={isSubscribed ? "outline" : "default"}
                            size="sm"
                            onClick={() => handleSubscribe(cal.id)}
                            className={cn(
                              "rounded-full px-5 transition-all",
                              isSubscribed
                                ? "border-[#D97757] text-[#D97757] hover:bg-[#D97757]/10"
                                : "bg-[#D97757] hover:bg-[#C86347] text-white"
                            )}
                          >
                            {isSubscribed ? (
                              <>
                                <Heart className="h-4 w-4 mr-1 fill-[#D97757]" />
                                구독중
                              </>
                            ) : (
                              "구독"
                            )}
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}

              {filteredCalendars.length === 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-16"
                >
                  <div className="w-20 h-20 rounded-full bg-[#FEF7F3] flex items-center justify-center mx-auto mb-4">
                    <Search className="h-10 w-10 text-[#D97757]/40" />
                  </div>
                  <p className="text-lg font-medium text-[#2D1B14] mb-1">검색 결과가 없습니다</p>
                  <p className="text-sm text-[#8B7355]">다른 키워드로 검색해보세요</p>
                </motion.div>
              )}
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
