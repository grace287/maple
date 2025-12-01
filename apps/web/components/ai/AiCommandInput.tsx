"use client";

/**
 * AiCommandInput - 자연어 일정 입력 컴포넌트
 * Maple AI를 통해 자연어로 일정을 생성합니다.
 */

import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, 
  Send, 
  Loader2, 
  Mic, 
  X, 
  Wand2,
  Calendar,
  Clock,
  MapPin,
  Tag,
  Star,
  AlertTriangle,
  Check,
  ChevronRight
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useMapleAI, CATEGORY_EMOJI, IMPORTANCE_COLOR, IMPORTANCE_LABEL } from "@/hooks/useMapleAI";
import type { AIPipelineResult, ParsedEvent } from "@/types/ai";

interface AiCommandInputProps {
  onEventCreated?: (event: ParsedEvent) => void;
  placeholder?: string;
  className?: string;
}

// 예시 프롬프트
const EXAMPLE_PROMPTS = [
  "내일 오후 3시 아이브 컴백 쇼케이스",
  "12월 15일 에스파 뮤직뱅크 출연",
  "다음주 토요일 르세라핌 팬싸 코엑스",
  "이번 주말 뉴진스 콘서트 잠실",
];

export function AiCommandInput({
  onEventCreated,
  placeholder = "자연어로 일정을 입력하세요... (예: 내일 3시 아이브 팬싸)",
  className,
}: AiCommandInputProps) {
  const [text, setText] = useState("");
  const [result, setResult] = useState<AIPipelineResult | null>(null);
  const [showExamples, setShowExamples] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  
  const { processEvent, isLoading, error, clearError } = useMapleAI();

  const handleSubmit = useCallback(async () => {
    if (!text.trim() || isLoading) return;
    
    clearError();
    const response = await processEvent(text.trim());
    
    if (response) {
      setResult(response);
    }
  }, [text, isLoading, processEvent, clearError]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleExampleClick = (example: string) => {
    setText(example);
    setShowExamples(false);
    inputRef.current?.focus();
  };

  const handleConfirm = () => {
    if (result?.final_event) {
      onEventCreated?.(result.final_event);
      setText("");
      setResult(null);
    }
  };

  const handleCancel = () => {
    setResult(null);
  };

  return (
    <div className={cn("relative", className)}>
      {/* Main Input Container */}
      <div className="relative">
        <div className={cn(
          "flex items-center gap-3 px-4 py-3 bg-white rounded-2xl border-2 transition-all",
          "shadow-sm hover:shadow-md focus-within:shadow-lg",
          error 
            ? "border-red-300 focus-within:border-red-400" 
            : "border-neutral-200 focus-within:border-[#A78BFA]"
        )}>
          {/* AI Icon */}
          <div className="shrink-0">
            <div className={cn(
              "w-10 h-10 rounded-xl flex items-center justify-center transition-all",
              isLoading 
                ? "bg-gradient-to-br from-[#A78BFA] to-[#60A5FA] animate-pulse"
                : "bg-gradient-to-br from-[#FF8FAB] to-[#A78BFA]"
            )}>
              {isLoading ? (
                <Loader2 className="h-5 w-5 text-white animate-spin" />
              ) : (
                <Sparkles className="h-5 w-5 text-white" />
              )}
            </div>
          </div>

          {/* Input Field */}
          <input
            ref={inputRef}
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            onFocus={() => !text && setShowExamples(true)}
            onBlur={() => setTimeout(() => setShowExamples(false), 200)}
            placeholder={placeholder}
            disabled={isLoading}
            className={cn(
              "flex-1 bg-transparent text-neutral-900 placeholder:text-neutral-400",
              "focus:outline-none text-base"
            )}
          />

          {/* Action Buttons */}
          <div className="flex items-center gap-2 shrink-0">
            {text && (
              <button
                onClick={() => setText("")}
                className="p-2 text-neutral-400 hover:text-neutral-600 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            )}
            
            <button
              className="p-2 text-neutral-400 hover:text-[#A78BFA] transition-colors"
              title="음성 입력 (준비중)"
            >
              <Mic className="h-5 w-5" />
            </button>
            
            <button
              onClick={handleSubmit}
              disabled={!text.trim() || isLoading}
              className={cn(
                "px-4 py-2 rounded-xl font-semibold text-sm transition-all flex items-center gap-2",
                text.trim() && !isLoading
                  ? "bg-gradient-to-r from-[#FF8FAB] to-[#A78BFA] text-white hover:shadow-lg hover:scale-105"
                  : "bg-neutral-100 text-neutral-400 cursor-not-allowed"
              )}
            >
              <Wand2 className="h-4 w-4" />
              AI 생성
            </button>
          </div>
        </div>

        {/* Example Prompts */}
        <AnimatePresence>
          {showExamples && !text && !result && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute top-full left-0 right-0 mt-2 p-3 bg-white rounded-xl border border-neutral-200 shadow-lg z-10"
            >
              <p className="text-xs text-neutral-500 mb-2 font-medium">💡 예시로 시작하기</p>
              <div className="flex flex-wrap gap-2">
                {EXAMPLE_PROMPTS.map((example, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleExampleClick(example)}
                    className={cn(
                      "px-3 py-1.5 text-sm rounded-full transition-all",
                      "bg-neutral-100 text-neutral-700 hover:bg-[#FFF0F3] hover:text-[#FF8FAB]"
                    )}
                  >
                    {example}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Error Message */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute top-full left-0 right-0 mt-2 p-3 bg-red-50 rounded-xl border border-red-200"
            >
              <div className="flex items-center gap-2 text-red-600">
                <AlertTriangle className="h-4 w-4" />
                <span className="text-sm">{error}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Result Preview */}
      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="mt-4"
          >
            <AiResultCard 
              result={result} 
              onConfirm={handleConfirm}
              onCancel={handleCancel}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ==================== Result Card ====================

interface AiResultCardProps {
  result: AIPipelineResult;
  onConfirm: () => void;
  onCancel: () => void;
}

function AiResultCard({ result, onConfirm, onCancel }: AiResultCardProps) {
  const { final_event, classification, importance, fake_detection } = result;
  
  return (
    <div className="bg-white rounded-2xl border border-neutral-200 shadow-lg overflow-hidden">
      {/* Header */}
      <div className="px-5 py-4 bg-gradient-to-r from-[#FFF0F3] to-[#F5F3FF] border-b border-neutral-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#FF8FAB] to-[#A78BFA] flex items-center justify-center">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <span className="font-semibold text-neutral-900">AI 파싱 결과</span>
          </div>
          
          {/* Confidence Badge */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-neutral-500">신뢰도</span>
            <div className={cn(
              "px-2 py-0.5 rounded-full text-xs font-bold",
              classification.confidence >= 0.8 
                ? "bg-green-100 text-green-700"
                : classification.confidence >= 0.5
                ? "bg-yellow-100 text-yellow-700"
                : "bg-red-100 text-red-700"
            )}>
              {Math.round(classification.confidence * 100)}%
            </div>
          </div>
        </div>
      </div>

      {/* Event Info */}
      <div className="p-5 space-y-4">
        {/* Title */}
        <div>
          <h3 className="text-lg font-bold text-neutral-900">
            {final_event.title}
          </h3>
          {final_event.artist && (
            <span className="text-sm text-[#A78BFA] font-medium">
              {final_event.artist}
            </span>
          )}
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-2 gap-3">
          {/* Date */}
          <div className="flex items-center gap-2 text-sm">
            <Calendar className="h-4 w-4 text-neutral-400" />
            <span className="text-neutral-700">{final_event.date}</span>
          </div>
          
          {/* Time */}
          {final_event.start_time && (
            <div className="flex items-center gap-2 text-sm">
              <Clock className="h-4 w-4 text-neutral-400" />
              <span className="text-neutral-700">
                {final_event.start_time}
                {final_event.end_time && ` - ${final_event.end_time}`}
              </span>
            </div>
          )}
          
          {/* Location */}
          {final_event.location && (
            <div className="flex items-center gap-2 text-sm">
              <MapPin className="h-4 w-4 text-neutral-400" />
              <span className="text-neutral-700">{final_event.location}</span>
            </div>
          )}
          
          {/* Category */}
          <div className="flex items-center gap-2 text-sm">
            <Tag className="h-4 w-4 text-neutral-400" />
            <span className="text-neutral-700">
              {CATEGORY_EMOJI[final_event.category] || "📌"} {final_event.category}
            </span>
          </div>
        </div>

        {/* Importance & Warnings */}
        <div className="flex items-center gap-3 pt-3 border-t border-neutral-100">
          {/* Importance */}
          <div className="flex items-center gap-1.5">
            <Star 
              className="h-4 w-4" 
              style={{ color: IMPORTANCE_COLOR[importance.adjusted_score] }}
              fill={IMPORTANCE_COLOR[importance.adjusted_score]}
            />
            <span className="text-sm font-medium text-neutral-700">
              중요도: {IMPORTANCE_LABEL[importance.adjusted_score]}
            </span>
          </div>
          
          {/* D-DAY Badge */}
          {importance.is_dday_worthy && (
            <span className="px-2 py-0.5 bg-gradient-to-r from-[#FF8FAB] to-[#A78BFA] text-white text-xs font-bold rounded-full">
              D-DAY 추천
            </span>
          )}
          
          {/* Spam Warning */}
          {fake_detection.is_suspicious && (
            <span className="px-2 py-0.5 bg-yellow-100 text-yellow-700 text-xs font-medium rounded-full flex items-center gap-1">
              <AlertTriangle className="h-3 w-3" />
              검토 필요
            </span>
          )}
        </div>

        {/* AI Reason */}
        {importance.reason && (
          <p className="text-xs text-neutral-500 bg-neutral-50 px-3 py-2 rounded-lg">
            💡 {importance.reason}
          </p>
        )}
      </div>

      {/* Actions */}
      <div className="px-5 py-4 bg-neutral-50 border-t border-neutral-100 flex items-center justify-end gap-3">
        <button
          onClick={onCancel}
          className="px-4 py-2 text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors"
        >
          취소
        </button>
        <button
          onClick={onConfirm}
          className={cn(
            "px-5 py-2 rounded-xl font-semibold text-sm transition-all",
            "bg-gradient-to-r from-[#FF8FAB] to-[#A78BFA] text-white",
            "hover:shadow-lg hover:scale-105 flex items-center gap-2"
          )}
        >
          <Check className="h-4 w-4" />
          일정 추가
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

export default AiCommandInput;
