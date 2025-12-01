"use client";

import { use } from "react";
import { useState } from "react";
import dayjs from "dayjs";
import {
  ArrowLeft,
  Heart,
  Share2,
  Clock,
  MapPin,
  Calendar,
  Send,
  MoreHorizontal,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { Button, Input, Card, CardContent } from "@/components/ui/shadcn";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/shadcn";

// Mock event data
const mockEvent = {
  id: "1",
  title: "LE SSERAFIM 팬사인회",
  description:
    "LE SSERAFIM의 새 앨범 발매 기념 팬사인회입니다. 팬들과 함께하는 특별한 시간이 될 예정입니다. 다양한 이벤트와 특전이 준비되어 있으니 많은 관심 부탁드립니다.",
  date: "2025-12-15",
  startTime: "14:00",
  endTime: "17:00",
  location: "서울 강남구 삼성동 코엑스",
  color: "#A855F7",
  calendar: {
    id: "1",
    name: "LE SSERAFIM",
    color: "#A855F7",
    isVerified: true,
  },
  isAllDay: false,
  likes: 234,
};

const mockComments = [
  {
    id: "1",
    user: { id: "u1", name: "팬A", avatar: null },
    content: "너무 기대돼요! 꼭 가고 싶어요 ㅠㅠ",
    createdAt: "2025-12-01T10:30:00Z",
    likes: 12,
  },
  {
    id: "2",
    user: { id: "u2", name: "팬B", avatar: null },
    content: "예매 언제 시작하나요?",
    createdAt: "2025-12-01T11:00:00Z",
    likes: 5,
  },
  {
    id: "3",
    user: { id: "u3", name: "팬C", avatar: null },
    content: "지방에서 올라가는데 숙소부터 알아봐야겠어요!",
    createdAt: "2025-12-01T12:15:00Z",
    likes: 8,
  },
];

export default function EventDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const [isLiked, setIsLiked] = useState(false);
  const [commentText, setCommentText] = useState("");

  // 실제로는 id로 API 호출
  const event = mockEvent;
  const comments = mockComments;

  const formatDate = (date: string) => {
    return dayjs(date).format("YYYY년 M월 D일 (ddd)");
  };

  const formatCommentTime = (dateStr: string) => {
    return dayjs(dateStr).format("M월 D일 HH:mm");
  };

  const handleSubmitComment = () => {
    if (!commentText.trim()) return;
    console.log("Submit comment:", commentText);
    setCommentText("");
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-white border-b border-neutral-200">
        <div className="max-w-3xl mx-auto px-4 h-14 flex items-center justify-between">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft className="h-5 w-5" />
          </Button>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsLiked(!isLiked)}
            >
              <Heart
                className={`h-5 w-5 ${isLiked ? "fill-[#E85D4C] text-[#E85D4C]" : ""}`}
              />
            </Button>
            <Button variant="ghost" size="icon">
              <Share2 className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon">
              <MoreHorizontal className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto p-4 space-y-6">
        {/* Event Header */}
        <div className="space-y-4">
          {/* Calendar badge */}
          <div
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium"
            style={{
              backgroundColor: event.calendar.color + "20",
              color: event.calendar.color,
            }}
          >
            <Calendar className="h-4 w-4" />
            {event.calendar.name}
          </div>

          <h1 className="text-2xl font-bold text-neutral-900">{event.title}</h1>

          {/* Likes */}
          <div className="flex items-center gap-1 text-sm text-neutral-500">
            <Heart className="h-4 w-4" />
            {event.likes + (isLiked ? 1 : 0)}명이 관심있어요
          </div>
        </div>

        {/* Event Info Card */}
        <Card>
          <CardContent className="p-4 space-y-4">
            {/* Date & Time */}
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-neutral-100 flex items-center justify-center shrink-0">
                <Clock className="h-5 w-5 text-neutral-600" />
              </div>
              <div>
                <p className="font-medium">{formatDate(event.date)}</p>
                {!event.isAllDay && (
                  <p className="text-sm text-neutral-500">
                    {event.startTime} - {event.endTime}
                  </p>
                )}
              </div>
            </div>

            {/* Location */}
            {event.location && (
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-neutral-100 flex items-center justify-center shrink-0">
                  <MapPin className="h-5 w-5 text-neutral-600" />
                </div>
                <div>
                  <p className="font-medium">장소</p>
                  <p className="text-sm text-neutral-500">{event.location}</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Description */}
        {event.description && (
          <Card>
            <CardContent className="p-4">
              <h2 className="font-semibold mb-2">상세 내용</h2>
              <p className="text-neutral-600 whitespace-pre-wrap leading-relaxed">
                {event.description}
              </p>
            </CardContent>
          </Card>
        )}

        {/* Comments Section */}
        <Card>
          <CardContent className="p-4">
            <h2 className="font-semibold mb-4">댓글 {comments.length}개</h2>

            {/* Comment Input */}
            <div className="flex gap-3 mb-6">
              <Avatar className="h-9 w-9">
                <AvatarFallback className="bg-gradient-to-br from-purple-500 to-pink-500 text-white text-xs">
                  G
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 flex gap-2">
                <Input
                  placeholder="댓글을 입력하세요..."
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSubmitComment()}
                />
                <Button
                  size="icon"
                  onClick={handleSubmitComment}
                  disabled={!commentText.trim()}
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Comments List */}
            <div className="space-y-4">
              {comments.map((comment) => (
                <div key={comment.id} className="flex gap-3">
                  <Avatar className="h-9 w-9">
                    <AvatarImage src={comment.user.avatar || undefined} />
                    <AvatarFallback className="bg-neutral-200 text-neutral-600 text-xs">
                      {comment.user.name[0]}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-sm">
                        {comment.user.name}
                      </span>
                      <span className="text-xs text-neutral-400">
                        {formatCommentTime(comment.createdAt)}
                      </span>
                    </div>
                    <p className="text-sm text-neutral-700 mt-1">
                      {comment.content}
                    </p>
                    <button className="flex items-center gap-1 text-xs text-neutral-500 mt-2 hover:text-[#E85D4C]">
                      <Heart className="h-3 w-3" />
                      {comment.likes}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
