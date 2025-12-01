/**
 * useMapleAI - Maple AI Hook
 * 자연어 일정 파싱, 분류, 중요도 분석을 위한 React Hook
 */

import { useState, useCallback } from "react";
import type {
  EventTextRequest,
  ParsedEvent,
  ClassifyResult,
  ImportanceResult,
  FakeDetectionResult,
  AIPipelineResult,
  AiAssistantResponse,
  CrawlRequest,
  CrawlResult,
  CategoryMeta,
  MusicShow,
} from "@/types/ai";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

// ==================== API Functions ====================

async function apiRequest<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const token = localStorage.getItem("access_token");
  
  const response = await fetch(`${API_BASE}/api/v1/ai${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options?.headers,
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: "API Error" }));
    throw new Error(error.detail || `HTTP ${response.status}`);
  }

  return response.json();
}

// ==================== Hook ====================

export function useMapleAI() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * 자연어 텍스트를 일정으로 파싱
   */
  const parseEvent = useCallback(
    async (text: string, artistHint?: string): Promise<ParsedEvent | null> => {
      setIsLoading(true);
      setError(null);

      try {
        const result = await apiRequest<ParsedEvent>("/parse-event", {
          method: "POST",
          body: JSON.stringify({ text, artist_hint: artistHint }),
        });
        return result;
      } catch (err) {
        setError(err instanceof Error ? err.message : "파싱 실패");
        return null;
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  /**
   * 여러 일정 배치 파싱
   */
  const parseBatch = useCallback(
    async (texts: string[]): Promise<ParsedEvent[]> => {
      setIsLoading(true);
      setError(null);

      try {
        const result = await apiRequest<ParsedEvent[]>("/parse-batch", {
          method: "POST",
          body: JSON.stringify({ texts }),
        });
        return result;
      } catch (err) {
        setError(err instanceof Error ? err.message : "배치 파싱 실패");
        return [];
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  /**
   * 일정 카테고리 분류
   */
  const classifyEvent = useCallback(
    async (
      title: string,
      description?: string
    ): Promise<ClassifyResult | null> => {
      setIsLoading(true);
      setError(null);

      try {
        const result = await apiRequest<ClassifyResult>("/classify", {
          method: "POST",
          body: JSON.stringify({ title, description }),
        });
        return result;
      } catch (err) {
        setError(err instanceof Error ? err.message : "분류 실패");
        return null;
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  /**
   * 일정 중요도 분석
   */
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
        const result = await apiRequest<ImportanceResult>("/importance", {
          method: "POST",
          body: JSON.stringify({ title, category, artist, description }),
        });
        return result;
      } catch (err) {
        setError(err instanceof Error ? err.message : "중요도 분석 실패");
        return null;
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  /**
   * 가짜 일정 감지
   */
  const detectFake = useCallback(
    async (
      title: string,
      description?: string,
      source?: string
    ): Promise<FakeDetectionResult | null> => {
      setIsLoading(true);
      setError(null);

      try {
        const result = await apiRequest<FakeDetectionResult>("/detect-fake", {
          method: "POST",
          body: JSON.stringify({ title, description, source }),
        });
        return result;
      } catch (err) {
        setError(err instanceof Error ? err.message : "감지 실패");
        return null;
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  /**
   * 전체 AI 파이프라인 실행
   */
  const processEvent = useCallback(
    async (
      text: string,
      artistHint?: string
    ): Promise<AIPipelineResult | null> => {
      setIsLoading(true);
      setError(null);

      try {
        const result = await apiRequest<AIPipelineResult>("/process", {
          method: "POST",
          body: JSON.stringify({ text, artist_hint: artistHint }),
        });
        return result;
      } catch (err) {
        setError(err instanceof Error ? err.message : "처리 실패");
        return null;
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  /**
   * AI 어시스턴트 호출
   */
  const askAssistant = useCallback(
    async (
      text: string,
      artistHint?: string
    ): Promise<AiAssistantResponse | null> => {
      setIsLoading(true);
      setError(null);

      try {
        const result = await apiRequest<AiAssistantResponse>("/assistant", {
          method: "POST",
          body: JSON.stringify({ text, artist_hint: artistHint }),
        });
        return result;
      } catch (err) {
        setError(err instanceof Error ? err.message : "어시스턴트 오류");
        return null;
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  /**
   * 아이돌 일정 크롤링
   */
  const crawlSchedules = useCallback(
    async (request: CrawlRequest): Promise<CrawlResult | null> => {
      setIsLoading(true);
      setError(null);

      try {
        const result = await apiRequest<CrawlResult>("/crawl", {
          method: "POST",
          body: JSON.stringify(request),
        });
        return result;
      } catch (err) {
        setError(err instanceof Error ? err.message : "크롤링 실패");
        return null;
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  /**
   * 카테고리 목록 조회
   */
  const getCategories = useCallback(async (): Promise<CategoryMeta[]> => {
    try {
      const result = await apiRequest<{ categories: CategoryMeta[] }>(
        "/categories"
      );
      return result.categories;
    } catch {
      return [];
    }
  }, []);

  /**
   * 음악방송 일정 조회
   */
  const getMusicShows = useCallback(async (): Promise<MusicShow[]> => {
    try {
      const result = await apiRequest<{ shows: MusicShow[] }>("/music-shows");
      return result.shows;
    } catch {
      return [];
    }
  }, []);

  /**
   * 에러 초기화
   */
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    // State
    isLoading,
    error,
    
    // Actions
    parseEvent,
    parseBatch,
    classifyEvent,
    computeImportance,
    detectFake,
    processEvent,
    askAssistant,
    crawlSchedules,
    getCategories,
    getMusicShows,
    clearError,
  };
}

// ==================== Utility Functions ====================

/**
 * 카테고리 이모지 매핑
 */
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

/**
 * 중요도 색상 매핑
 */
export const IMPORTANCE_COLOR: Record<number, string> = {
  1: "#9CA3AF", // gray
  2: "#60A5FA", // blue
  3: "#34D399", // green
  4: "#FBBF24", // yellow
  5: "#F87171", // red
};

/**
 * 중요도 라벨 매핑
 */
export const IMPORTANCE_LABEL: Record<number, string> = {
  1: "낮음",
  2: "보통",
  3: "중간",
  4: "높음",
  5: "매우 높음",
};

/**
 * 카테고리를 EventType으로 변환
 */
export function categoryToEventType(category: string): string {
  const mapping: Record<string, string> = {
    "컴백": "COMEBACK",
    "공방": "NORMAL",
    "팬싸": "FANSIGN",
    "팬미팅": "CONCERT",
    "콘서트": "CONCERT",
    "쇼케이스": "COMEBACK",
    "기타": "NORMAL",
  };
  return mapping[category] || "NORMAL";
}
