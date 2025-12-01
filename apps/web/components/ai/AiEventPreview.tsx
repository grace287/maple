"use client";

/**
 * AiEventPreview - AI 파싱 결과 상세 미리보기 모달
 * 파싱된 일정을 확인하고 수정할 수 있습니다.
 */

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Calendar,
  Clock,
  MapPin,
  Tag,
  Star,
  Sparkles,
  AlertTriangle,
  Check,
  Edit2,
  RotateCcw,
  Shield,
  TrendingUp,
  User,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { CATEGORY_EMOJI, IMPORTANCE_COLOR, IMPORTANCE_LABEL } from "@/hooks/useMapleAI";
import type { AIPipelineResult, ParsedEvent, EventCategory } from "@/types/ai";

interface AiEventPreviewProps {
  result: AIPipelineResult;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (event: ParsedEvent) => void;
  onEdit?: (event: ParsedEvent) => void;
}

const CATEGORIES: EventCategory[] = [
  "컴백", "공방", "팬싸", "팬미팅", "방송", "라디오",
  "콘서트", "쇼케이스", "화보", "인터뷰", "브이라이브", "기타"
];

export function AiEventPreview({
  result,
  isOpen,
  onClose,
  onConfirm,
  onEdit,
}: AiEventPreviewProps) {
  const [editedEvent, setEditedEvent] = useState<ParsedEvent>(result.final_event);
  const [isEditing, setIsEditing] = useState(false);

  const { classification, importance, fake_detection } = result;

  const handleConfirm = useCallback(() => {
    onConfirm(editedEvent);
  }, [editedEvent, onConfirm]);

  const handleReset = useCallback(() => {
    setEditedEvent(result.final_event);
    setIsEditing(false);
  }, [result.final_event]);

  const updateField = <K extends keyof ParsedEvent>(
    field: K,
    value: ParsedEvent[K]
  ) => {
    setEditedEvent((prev) => ({ ...prev, [field]: value }));
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          onClick={(e: React.MouseEvent) => e.stopPropagation()}
          className="w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="px-6 py-4 bg-gradient-to-r from-[#FFF0F3] via-[#F5F3FF] to-[#EFF6FF] border-b border-neutral-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FF8FAB] to-[#A78BFA] flex items-center justify-center shadow-lg">
                  <Sparkles className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h2 className="font-bold text-neutral-900">AI 일정 미리보기</h2>
                  <p className="text-xs text-neutral-500">
                    일정을 확인하고 수정하세요
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 text-neutral-400 hover:text-neutral-600 transition-colors rounded-lg hover:bg-neutral-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 space-y-5 max-h-[60vh] overflow-y-auto">
            {/* Title */}
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-neutral-700 mb-2">
                <Tag className="h-4 w-4" />
                일정 제목
              </label>
              {isEditing ? (
                <input
                  type="text"
                  value={editedEvent.title}
                  onChange={(e) => updateField("title", e.target.value)}
                  className="w-full px-4 py-2.5 border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#A78BFA] focus:border-transparent"
                />
              ) : (
                <p className="text-lg font-bold text-neutral-900">
                  {editedEvent.title}
                </p>
              )}
            </div>

            {/* Artist */}
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-neutral-700 mb-2">
                <User className="h-4 w-4" />
                아티스트
              </label>
              {isEditing ? (
                <input
                  type="text"
                  value={editedEvent.artist || ""}
                  onChange={(e) => updateField("artist", e.target.value)}
                  className="w-full px-4 py-2.5 border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#A78BFA] focus:border-transparent"
                  placeholder="아티스트명"
                />
              ) : (
                <p className="text-[#A78BFA] font-medium">
                  {editedEvent.artist || "-"}
                </p>
              )}
            </div>

            {/* Date & Time Row */}
            <div className="grid grid-cols-2 gap-4">
              {/* Date */}
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-neutral-700 mb-2">
                  <Calendar className="h-4 w-4" />
                  날짜
                </label>
                {isEditing ? (
                  <input
                    type="date"
                    value={editedEvent.date}
                    onChange={(e) => updateField("date", e.target.value)}
                    className="w-full px-4 py-2.5 border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#A78BFA] focus:border-transparent"
                  />
                ) : (
                  <p className="text-neutral-900">{editedEvent.date}</p>
                )}
              </div>

              {/* Time */}
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-neutral-700 mb-2">
                  <Clock className="h-4 w-4" />
                  시간
                </label>
                {isEditing ? (
                  <div className="flex items-center gap-2">
                    <input
                      type="time"
                      value={editedEvent.start_time || ""}
                      onChange={(e) => updateField("start_time", e.target.value)}
                      className="flex-1 px-3 py-2.5 border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#A78BFA] focus:border-transparent text-sm"
                    />
                    <span className="text-neutral-400">~</span>
                    <input
                      type="time"
                      value={editedEvent.end_time || ""}
                      onChange={(e) => updateField("end_time", e.target.value)}
                      className="flex-1 px-3 py-2.5 border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#A78BFA] focus:border-transparent text-sm"
                    />
                  </div>
                ) : (
                  <p className="text-neutral-900">
                    {editedEvent.start_time || "-"}
                    {editedEvent.end_time && ` ~ ${editedEvent.end_time}`}
                  </p>
                )}
              </div>
            </div>

            {/* Location */}
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-neutral-700 mb-2">
                <MapPin className="h-4 w-4" />
                장소
              </label>
              {isEditing ? (
                <input
                  type="text"
                  value={editedEvent.location || ""}
                  onChange={(e) => updateField("location", e.target.value)}
                  className="w-full px-4 py-2.5 border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#A78BFA] focus:border-transparent"
                  placeholder="장소를 입력하세요"
                />
              ) : (
                <p className="text-neutral-900">{editedEvent.location || "-"}</p>
              )}
            </div>

            {/* Category */}
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-neutral-700 mb-2">
                카테고리
              </label>
              {isEditing ? (
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => updateField("category", cat)}
                      className={cn(
                        "px-3 py-1.5 text-sm rounded-full transition-all",
                        editedEvent.category === cat
                          ? "bg-gradient-to-r from-[#FF8FAB] to-[#A78BFA] text-white"
                          : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
                      )}
                    >
                      {CATEGORY_EMOJI[cat]} {cat}
                    </button>
                  ))}
                </div>
              ) : (
                <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-neutral-100 text-neutral-700 rounded-full text-sm font-medium">
                  {CATEGORY_EMOJI[editedEvent.category]} {editedEvent.category}
                </span>
              )}
            </div>

            {/* AI Analysis Section */}
            <div className="pt-4 border-t border-neutral-100 space-y-3">
              <h3 className="text-sm font-bold text-neutral-900 flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-[#A78BFA]" />
                AI 분석 결과
              </h3>

              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-3">
                {/* Confidence */}
                <div className="bg-neutral-50 rounded-xl p-3 text-center">
                  <p className="text-xs text-neutral-500 mb-1">신뢰도</p>
                  <p className={cn(
                    "text-lg font-bold",
                    classification.confidence >= 0.8 ? "text-green-600" :
                    classification.confidence >= 0.5 ? "text-yellow-600" : "text-red-600"
                  )}>
                    {Math.round(classification.confidence * 100)}%
                  </p>
                </div>

                {/* Importance */}
                <div className="bg-neutral-50 rounded-xl p-3 text-center">
                  <p className="text-xs text-neutral-500 mb-1">중요도</p>
                  <div className="flex items-center justify-center gap-1">
                    <Star 
                      className="h-4 w-4"
                      style={{ color: IMPORTANCE_COLOR[importance.adjusted_score] }}
                      fill={IMPORTANCE_COLOR[importance.adjusted_score]}
                    />
                    <span className="font-bold text-neutral-900">
                      {importance.adjusted_score}
                    </span>
                  </div>
                </div>

                {/* Spam Score */}
                <div className="bg-neutral-50 rounded-xl p-3 text-center">
                  <p className="text-xs text-neutral-500 mb-1">신뢰성</p>
                  <div className="flex items-center justify-center gap-1">
                    <Shield className={cn(
                      "h-4 w-4",
                      fake_detection.spam_score < 0.3 ? "text-green-500" :
                      fake_detection.spam_score < 0.6 ? "text-yellow-500" : "text-red-500"
                    )} />
                    <span className="font-bold text-neutral-900">
                      {Math.round((1 - fake_detection.spam_score) * 100)}%
                    </span>
                  </div>
                </div>
              </div>

              {/* Badges */}
              <div className="flex flex-wrap gap-2">
                {importance.is_dday_worthy && (
                  <span className="px-2.5 py-1 bg-gradient-to-r from-[#FF8FAB] to-[#A78BFA] text-white text-xs font-bold rounded-full">
                    ⭐ D-DAY 추천
                  </span>
                )}
                
                {classification.sub_tags.map((tag, idx) => (
                  <span 
                    key={idx}
                    className="px-2.5 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full"
                  >
                    #{tag}
                  </span>
                ))}
                
                {fake_detection.is_suspicious && (
                  <span className="px-2.5 py-1 bg-yellow-100 text-yellow-700 text-xs font-medium rounded-full flex items-center gap-1">
                    <AlertTriangle className="h-3 w-3" />
                    검토 필요
                  </span>
                )}
              </div>

              {/* AI Reason */}
              {importance.reason && (
                <div className="bg-[#FFF0F3] rounded-xl px-4 py-3">
                  <p className="text-sm text-neutral-700">
                    <span className="font-medium text-[#FF8FAB]">💡 AI 의견: </span>
                    {importance.reason}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Footer */}
          <div className="px-6 py-4 bg-neutral-50 border-t border-neutral-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {isEditing ? (
                <button
                  onClick={handleReset}
                  className="px-3 py-2 text-sm text-neutral-600 hover:text-neutral-900 transition-colors flex items-center gap-1"
                >
                  <RotateCcw className="h-4 w-4" />
                  초기화
                </button>
              ) : (
                <button
                  onClick={() => setIsEditing(true)}
                  className="px-3 py-2 text-sm text-neutral-600 hover:text-[#A78BFA] transition-colors flex items-center gap-1"
                >
                  <Edit2 className="h-4 w-4" />
                  수정하기
                </button>
              )}
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors"
              >
                취소
              </button>
              <button
                onClick={handleConfirm}
                className={cn(
                  "px-5 py-2.5 rounded-xl font-semibold text-sm transition-all",
                  "bg-gradient-to-r from-[#FF8FAB] to-[#A78BFA] text-white",
                  "hover:shadow-lg hover:scale-105 flex items-center gap-2"
                )}
              >
                <Check className="h-4 w-4" />
                일정 추가하기
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default AiEventPreview;
