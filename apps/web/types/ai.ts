/**
 * Maple AI Types
 * 자연어 일정 파싱, 분류, 중요도 분석을 위한 타입 정의
 */

// ==================== Enums ====================

export type EventCategory =
  | "컴백"
  | "공방"
  | "팬싸"
  | "팬미팅"
  | "방송"
  | "라디오"
  | "콘서트"
  | "쇼케이스"
  | "화보"
  | "인터뷰"
  | "브이라이브"
  | "기타";

export type ImportanceLevel = 1 | 2 | 3 | 4 | 5;

export type SpamRecommendation = "approve" | "review" | "reject";

export type CrawlSource = "fancafe" | "twitter" | "instagram" | "youtube" | "melon";

// ==================== Request Types ====================

export interface EventTextRequest {
  text: string;
  artist_hint?: string;
}

export interface ClassifyRequest {
  title: string;
  description?: string;
}

export interface ImportanceRequest {
  title: string;
  category: string;
  artist?: string;
  description?: string;
}

export interface FakeDetectionRequest {
  title: string;
  description?: string;
  source?: string;
}

export interface BatchParseRequest {
  texts: string[];
}

export interface CrawlRequest {
  artist_name: string;
  sources?: CrawlSource[];
}

// ==================== Response Types ====================

export interface ParsedEvent {
  title: string;
  date: string; // ISO date string
  start_time?: string;
  end_time?: string;
  location?: string;
  artist?: string;
  category: EventCategory;
  importance: ImportanceLevel;
}

export interface ClassifyResult {
  category: EventCategory;
  confidence: number;
  sub_tags: string[];
}

export interface ImportanceResult {
  base_score: ImportanceLevel;
  adjusted_score: ImportanceLevel;
  reason: string;
  is_dday_worthy: boolean;
}

export interface FakeDetectionResult {
  spam_score: number;
  is_suspicious: boolean;
  reasons: string[];
  recommendation: SpamRecommendation;
}

export interface AIPipelineResult {
  parsed_event: ParsedEvent;
  classification: ClassifyResult;
  importance: ImportanceResult;
  fake_detection: FakeDetectionResult;
  final_event: ParsedEvent;
}

export interface CrawledEvent {
  title: string;
  date?: string;
  time?: string;
  location?: string;
  source: string;
  source_url?: string;
  raw_text: string;
}

export interface CrawlResult {
  artist: string;
  events: CrawledEvent[];
  total_count: number;
  sources_crawled: string[];
  errors: string[];
}

// ==================== AI Assistant ====================

export interface AiSuggestion {
  type: "correction" | "addition" | "warning";
  message: string;
  confidence: number;
}

export interface AiAssistantResponse {
  success: boolean;
  message: string;
  data?: AIPipelineResult | CrawlResult | ParsedEvent;
  suggestions: AiSuggestion[];
  processing_time_ms: number;
}

// ==================== Category Metadata ====================

export interface CategoryMeta {
  value: EventCategory;
  label: string;
  emoji: string;
  importance: ImportanceLevel;
}

export interface MusicShow {
  name: string;
  day: string;
  time: string;
  channel: string;
}

// ==================== UI State ====================

export interface AiInputState {
  text: string;
  isLoading: boolean;
  result: AIPipelineResult | null;
  error: string | null;
}

export interface AiHistoryItem {
  id: string;
  input: string;
  result: ParsedEvent;
  timestamp: Date;
  saved: boolean;
}
