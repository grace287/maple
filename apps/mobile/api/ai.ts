/**
 * Maple Mobile AI API
 * AI 일정 파싱, 분류, 중요도 분석 API
 */

import api from "./client";
import type {
  EventTextRequest,
  ParsedEvent,
  ClassifyResult,
  ImportanceResult,
  FakeDetectionResult,
  AIPipelineResult,
  AiAssistantResponse,
  CategoryMeta,
} from "../types/ai";

// 자연어 일정 파싱
export async function parseEvent(
  text: string,
  artistHint?: string
): Promise<ParsedEvent> {
  const response = await api.post<ParsedEvent>("/ai/parse-event", {
    text,
    artist_hint: artistHint,
  });
  return response.data;
}

// 배치 일정 파싱
export async function parseBatch(texts: string[]): Promise<ParsedEvent[]> {
  const response = await api.post<ParsedEvent[]>("/ai/parse-batch", { texts });
  return response.data;
}

// 일정 분류
export async function classifyEvent(
  title: string,
  description?: string
): Promise<ClassifyResult> {
  const response = await api.post<ClassifyResult>("/ai/classify", {
    title,
    description,
  });
  return response.data;
}

// 중요도 분석
export async function computeImportance(
  title: string,
  category: string,
  artist?: string,
  description?: string
): Promise<ImportanceResult> {
  const response = await api.post<ImportanceResult>("/ai/importance", {
    title,
    category,
    artist,
    description,
  });
  return response.data;
}

// 가짜 일정 감지
export async function detectFake(
  title: string,
  description?: string,
  source?: string
): Promise<FakeDetectionResult> {
  const response = await api.post<FakeDetectionResult>("/ai/detect-fake", {
    title,
    description,
    source,
  });
  return response.data;
}

// 전체 AI 파이프라인
export async function processEvent(
  text: string,
  artistHint?: string
): Promise<AIPipelineResult> {
  const response = await api.post<AIPipelineResult>("/ai/process", {
    text,
    artist_hint: artistHint,
  });
  return response.data;
}

// AI 어시스턴트
export async function askAssistant(
  text: string,
  artistHint?: string
): Promise<AiAssistantResponse> {
  const response = await api.post<AiAssistantResponse>("/ai/assistant", {
    text,
    artist_hint: artistHint,
  });
  return response.data;
}

// 카테고리 목록
export async function getCategories(): Promise<CategoryMeta[]> {
  const response = await api.get<{ categories: CategoryMeta[] }>("/ai/categories");
  return response.data.categories;
}

// 음악방송 일정
export async function getMusicShows() {
  const response = await api.get<{
    shows: { name: string; day: string; time: string; channel: string }[];
  }>("/ai/music-shows");
  return response.data.shows;
}

export const aiApi = {
  parseEvent,
  parseBatch,
  classifyEvent,
  computeImportance,
  detectFake,
  processEvent,
  askAssistant,
  getCategories,
  getMusicShows,
};

export default aiApi;
