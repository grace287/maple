/**
 * useMapleAI - Mobile AI Hook
 * 자연어 일정 파싱, 분류, 중요도 분석을 위한 React Hook
 */

import { useState, useCallback } from "react";
import { aiApi } from "../api/ai";
import type {
  ParsedEvent,
  ClassifyResult,
  ImportanceResult,
  FakeDetectionResult,
  AIPipelineResult,
  AiAssistantResponse,
  CategoryMeta,
} from "../types/ai";

export function useMapleAI() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 자연어 일정 파싱
  const parseEvent = useCallback(
    async (text: string, artistHint?: string): Promise<ParsedEvent | null> => {
      setIsLoading(true);
      setError(null);

      try {
        const result = await aiApi.parseEvent(text, artistHint);
        return result;
      } catch (err) {
        const message = err instanceof Error ? err.message : "파싱 실패";
        setError(message);
        return null;
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  // 전체 AI 파이프라인
  const processEvent = useCallback(
    async (text: string, artistHint?: string): Promise<AIPipelineResult | null> => {
      setIsLoading(true);
      setError(null);

      try {
        const result = await aiApi.processEvent(text, artistHint);
        return result;
      } catch (err) {
        const message = err instanceof Error ? err.message : "처리 실패";
        setError(message);
        return null;
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  // AI 어시스턴트
  const askAssistant = useCallback(
    async (text: string, artistHint?: string): Promise<AiAssistantResponse | null> => {
      setIsLoading(true);
      setError(null);

      try {
        const result = await aiApi.askAssistant(text, artistHint);
        return result;
      } catch (err) {
        const message = err instanceof Error ? err.message : "어시스턴트 오류";
        setError(message);
        return null;
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  // 일정 분류
  const classifyEvent = useCallback(
    async (title: string, description?: string): Promise<ClassifyResult | null> => {
      setIsLoading(true);
      setError(null);

      try {
        const result = await aiApi.classifyEvent(title, description);
        return result;
      } catch (err) {
        const message = err instanceof Error ? err.message : "분류 실패";
        setError(message);
        return null;
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  // 중요도 분석
  const computeImportance = useCallback(
    async (
      title: string,
      category: string,
      artist?: string,
      description?: string
    ): Promise<ImportanceResult | null> => {
      setIsLoading(true);
      setError(null);

      try {
        const result = await aiApi.computeImportance(title, category, artist, description);
        return result;
      } catch (err) {
        const message = err instanceof Error ? err.message : "중요도 분석 실패";
        setError(message);
        return null;
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  // 가짜 일정 감지
  const detectFake = useCallback(
    async (
      title: string,
      description?: string,
      source?: string
    ): Promise<FakeDetectionResult | null> => {
      setIsLoading(true);
      setError(null);

      try {
        const result = await aiApi.detectFake(title, description, source);
        return result;
      } catch (err) {
        const message = err instanceof Error ? err.message : "감지 실패";
        setError(message);
        return null;
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  // 카테고리 목록
  const getCategories = useCallback(async (): Promise<CategoryMeta[]> => {
    try {
      return await aiApi.getCategories();
    } catch {
      return [];
    }
  }, []);

  // 에러 초기화
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    isLoading,
    error,
    parseEvent,
    processEvent,
    askAssistant,
    classifyEvent,
    computeImportance,
    detectFake,
    getCategories,
    clearError,
  };
}

// ==================== Utility ====================

export const CATEGORY_EMOJI: Record<string, string> = {
  "컴백": "💿",
  "공방": "🎤",
  "팬싸": "✍️",
  "팬미팅": "💜",
  "방송": "📺",
  "라디오": "📻",
  "콘서트": "🎵",
  "쇼케이스": "🎪",
  "화보": "📷",
  "인터뷰": "🎙️",
  "브이라이브": "📱",
  "기타": "📌",
};

export const IMPORTANCE_COLOR: Record<number, string> = {
  1: "#9CA3AF",
  2: "#60A5FA",
  3: "#34D399",
  4: "#FBBF24",
  5: "#F87171",
};

export default useMapleAI;
