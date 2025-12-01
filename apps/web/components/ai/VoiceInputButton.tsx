"use client";

/**
 * VoiceInputButton - 음성 입력 버튼 컴포넌트
 * 마이크 버튼 + 음성 인식 + AI 파싱 연동
 */

import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Mic, 
  MicOff, 
  Loader2, 
  X, 
  Sparkles,
  Volume2,
  Check,
  AlertCircle
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useSpeechRecognition } from "@/hooks/useSpeechRecognition";
import { useMapleAI } from "@/hooks/useMapleAI";
import type { AIPipelineResult, ParsedEvent } from "@/types/ai";

interface VoiceInputButtonProps {
  onResult?: (result: AIPipelineResult) => void;
  onEventCreated?: (event: ParsedEvent) => void;
  className?: string;
  size?: "sm" | "md" | "lg";
  variant?: "default" | "floating" | "minimal";
}

export function VoiceInputButton({
  onResult,
  onEventCreated,
  className,
  size = "md",
  variant = "default",
}: VoiceInputButtonProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [aiResult, setAiResult] = useState<AIPipelineResult | null>(null);

  const { processEvent, isLoading: isAiLoading } = useMapleAI();

  const handleSpeechEnd = useCallback(async (finalTranscript: string) => {
    if (!finalTranscript.trim()) return;

    setIsProcessing(true);
    try {
      const result = await processEvent(finalTranscript);
      if (result) {
        setAiResult(result);
        setShowResult(true);
        onResult?.(result);
      }
    } finally {
      setIsProcessing(false);
    }
  }, [processEvent, onResult]);

  const {
    isListening,
    isSupported,
    transcript,
    interimTranscript,
    confidence,
    error,
    startListening,
    stopListening,
    resetTranscript,
  } = useSpeechRecognition({
    language: "ko-KR",
    continuous: false,
    interimResults: true,
    onEnd: handleSpeechEnd,
  });

  const handleMicClick = useCallback(() => {
    if (isListening) {
      stopListening();
    } else {
      resetTranscript();
      setAiResult(null);
      setShowResult(false);
      startListening();
    }
  }, [isListening, startListening, stopListening, resetTranscript]);

  const handleConfirm = useCallback(() => {
    if (aiResult?.final_event) {
      onEventCreated?.(aiResult.final_event);
      setShowResult(false);
      setAiResult(null);
      resetTranscript();
    }
  }, [aiResult, onEventCreated, resetTranscript]);

  const handleCancel = useCallback(() => {
    setShowResult(false);
    setAiResult(null);
    resetTranscript();
  }, [resetTranscript]);

  // 사이즈별 스타일
  const sizeStyles = {
    sm: "w-10 h-10",
    md: "w-14 h-14",
    lg: "w-20 h-20",
  };

  const iconSizes = {
    sm: "h-5 w-5",
    md: "h-6 w-6",
    lg: "h-8 w-8",
  };

  if (!isSupported) {
    return (
      <button
        disabled
        className={cn(
          "rounded-full bg-neutral-100 text-neutral-400 cursor-not-allowed",
          "flex items-center justify-center",
          sizeStyles[size],
          className
        )}
        title="이 브라우저는 음성 인식을 지원하지 않습니다"
      >
        <MicOff className={iconSizes[size]} />
      </button>
    );
  }

  return (
    <>
      {/* Main Button */}
      <div className={cn("relative", className)}>
        <motion.button
          onClick={handleMicClick}
          disabled={isProcessing || isAiLoading}
          whileTap={{ scale: 0.95 }}
          className={cn(
            "relative rounded-full flex items-center justify-center transition-all",
            sizeStyles[size],
            isListening
              ? "bg-gradient-to-br from-[#FF6B8A] to-[#FF8FAB] text-white shadow-lg shadow-pink-200"
              : isProcessing || isAiLoading
              ? "bg-gradient-to-br from-[#A78BFA] to-[#60A5FA] text-white"
              : variant === "floating"
              ? "bg-gradient-to-br from-[#FF8FAB] to-[#A78BFA] text-white shadow-lg hover:shadow-xl hover:scale-105"
              : "bg-white border-2 border-neutral-200 text-neutral-600 hover:border-[#FF8FAB] hover:text-[#FF8FAB]"
          )}
        >
          {/* Listening Animation */}
          {isListening && (
            <>
              <motion.div
                className="absolute inset-0 rounded-full bg-[#FF8FAB]"
                animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
              <motion.div
                className="absolute inset-0 rounded-full bg-[#FF8FAB]"
                animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0, 0.3] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: 0.3 }}
              />
            </>
          )}

          {/* Icon */}
          <span className="relative z-10">
            {isProcessing || isAiLoading ? (
              <Loader2 className={cn(iconSizes[size], "animate-spin")} />
            ) : isListening ? (
              <Volume2 className={cn(iconSizes[size], "animate-pulse")} />
            ) : (
              <Mic className={iconSizes[size]} />
            )}
          </span>
        </motion.button>

        {/* Error Indicator */}
        {error && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center"
          >
            <AlertCircle className="h-3 w-3 text-white" />
          </motion.div>
        )}
      </div>

      {/* Listening Overlay */}
      <AnimatePresence>
        {(isListening || isProcessing || showResult) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
            onClick={() => !isProcessing && !showResult && stopListening()}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md mx-4 bg-white rounded-3xl shadow-2xl overflow-hidden"
            >
              {/* Listening State */}
              {isListening && !showResult && (
                <div className="p-8 text-center">
                  {/* Mic Animation */}
                  <div className="relative w-24 h-24 mx-auto mb-6">
                    <motion.div
                      className="absolute inset-0 rounded-full bg-gradient-to-br from-[#FF8FAB] to-[#A78BFA]"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    />
                    <motion.div
                      className="absolute inset-2 rounded-full bg-white flex items-center justify-center"
                    >
                      <Volume2 className="h-10 w-10 text-[#FF8FAB] animate-pulse" />
                    </motion.div>
                    
                    {/* Sound Bars */}
                    <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
                      {[0, 1, 2, 3, 4].map((i) => (
                        <motion.div
                          key={i}
                          className="w-1 bg-[#A78BFA] rounded-full"
                          animate={{ height: [8, 20, 8] }}
                          transition={{
                            duration: 0.5,
                            repeat: Infinity,
                            delay: i * 0.1,
                          }}
                        />
                      ))}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-neutral-900 mb-2">
                    듣고 있어요...
                  </h3>
                  <p className="text-neutral-500 text-sm mb-4">
                    일정을 말씀해주세요
                  </p>

                  {/* Transcript Preview */}
                  <div className="min-h-[60px] p-4 bg-neutral-50 rounded-xl mb-4">
                    <p className="text-neutral-900">
                      {transcript}
                      <span className="text-neutral-400">{interimTranscript}</span>
                    </p>
                    {!transcript && !interimTranscript && (
                      <p className="text-neutral-400 text-sm">
                        예: "내일 오후 3시 아이브 팬싸"
                      </p>
                    )}
                  </div>

                  {/* Confidence */}
                  {confidence > 0 && (
                    <p className="text-xs text-neutral-400">
                      인식 정확도: {Math.round(confidence * 100)}%
                    </p>
                  )}

                  {/* Cancel Button */}
                  <button
                    onClick={stopListening}
                    className="mt-4 px-6 py-2 text-neutral-600 hover:text-neutral-900 transition-colors"
                  >
                    취소
                  </button>
                </div>
              )}

              {/* Processing State */}
              {isProcessing && !showResult && (
                <div className="p-8 text-center">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#A78BFA] to-[#60A5FA] flex items-center justify-center">
                    <Loader2 className="h-10 w-10 text-white animate-spin" />
                  </div>
                  <h3 className="text-xl font-bold text-neutral-900 mb-2">
                    AI가 분석 중...
                  </h3>
                  <p className="text-neutral-500 text-sm">
                    "{transcript}"
                  </p>
                </div>
              )}

              {/* Result State */}
              {showResult && aiResult && (
                <div>
                  {/* Header */}
                  <div className="px-6 py-4 bg-gradient-to-r from-[#FFF0F3] to-[#F5F3FF] border-b border-neutral-100">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FF8FAB] to-[#A78BFA] flex items-center justify-center">
                        <Sparkles className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h3 className="font-bold text-neutral-900">음성 인식 완료!</h3>
                        <p className="text-xs text-neutral-500">"{transcript}"</p>
                      </div>
                    </div>
                  </div>

                  {/* Event Preview */}
                  <div className="p-6">
                    <div className="space-y-3">
                      <div>
                        <span className="text-xs text-neutral-500">일정</span>
                        <p className="font-bold text-neutral-900">
                          {aiResult.final_event.title}
                        </p>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <span className="text-xs text-neutral-500">날짜</span>
                          <p className="text-neutral-900">{aiResult.final_event.date}</p>
                        </div>
                        {aiResult.final_event.start_time && (
                          <div>
                            <span className="text-xs text-neutral-500">시간</span>
                            <p className="text-neutral-900">{aiResult.final_event.start_time}</p>
                          </div>
                        )}
                      </div>
                      {aiResult.final_event.location && (
                        <div>
                          <span className="text-xs text-neutral-500">장소</span>
                          <p className="text-neutral-900">{aiResult.final_event.location}</p>
                        </div>
                      )}
                      <div>
                        <span className="text-xs text-neutral-500">카테고리</span>
                        <p className="text-neutral-900">{aiResult.final_event.category}</p>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="px-6 py-4 bg-neutral-50 border-t border-neutral-100 flex gap-3">
                    <button
                      onClick={handleCancel}
                      className="flex-1 px-4 py-2.5 text-neutral-600 hover:text-neutral-900 transition-colors rounded-xl border border-neutral-200 hover:border-neutral-300"
                    >
                      취소
                    </button>
                    <button
                      onClick={handleConfirm}
                      className="flex-1 px-4 py-2.5 bg-gradient-to-r from-[#FF8FAB] to-[#A78BFA] text-white font-semibold rounded-xl hover:shadow-lg transition-all flex items-center justify-center gap-2"
                    >
                      <Check className="h-4 w-4" />
                      일정 추가
                    </button>
                  </div>
                </div>
              )}

              {/* Error State */}
              {error && !isListening && !showResult && (
                <div className="p-8 text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-100 flex items-center justify-center">
                    <AlertCircle className="h-8 w-8 text-red-500" />
                  </div>
                  <h3 className="text-lg font-bold text-neutral-900 mb-2">
                    오류가 발생했어요
                  </h3>
                  <p className="text-neutral-500 text-sm mb-4">{error}</p>
                  <button
                    onClick={() => {
                      resetTranscript();
                      startListening();
                    }}
                    className="px-6 py-2 bg-neutral-100 text-neutral-700 rounded-lg hover:bg-neutral-200 transition-colors"
                  >
                    다시 시도
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default VoiceInputButton;
