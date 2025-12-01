"""
Maple AI - Schemas
자연어 일정 파싱, 분류, 중요도 분석을 위한 스키마
"""

from pydantic import BaseModel, Field
from datetime import date, time
from typing import Optional, Literal
from enum import Enum


# ==================== Enums ====================

class EventCategory(str, Enum):
    """아이돌 일정 카테고리"""
    COMEBACK = "컴백"
    MUSIC_SHOW = "공방"          # 음악방송
    FAN_SIGN = "팬싸"            # 팬사인회
    FAN_MEETING = "팬미팅"
    BROADCAST = "방송"           # TV/예능
    RADIO = "라디오"
    CONCERT = "콘서트"
    SHOWCASE = "쇼케이스"
    PHOTO_SHOOT = "화보"
    INTERVIEW = "인터뷰"
    VLIVE = "브이라이브"
    OTHER = "기타"


class ImportanceLevel(int, Enum):
    """일정 중요도 레벨"""
    VERY_LOW = 1
    LOW = 2
    MEDIUM = 3
    HIGH = 4
    VERY_HIGH = 5


# ==================== Request Schemas ====================

class EventTextRequest(BaseModel):
    """자연어 일정 입력 요청"""
    text: str = Field(..., min_length=2, max_length=500, description="자연어 일정 텍스트")
    artist_hint: Optional[str] = Field(None, description="아티스트 힌트 (선택)")
    
    model_config = {
        "json_schema_extra": {
            "examples": [
                {"text": "내일 오후 3시 아이브 컴백 쇼케이스 일지아트홀에서"},
                {"text": "12월 15일 에스파 뮤직뱅크 본방송", "artist_hint": "에스파"},
                {"text": "다음주 토요일 르세라핌 팬싸 코엑스"}
            ]
        }
    }


class ClassifyRequest(BaseModel):
    """일정 분류 요청"""
    title: str = Field(..., description="일정 제목")
    description: Optional[str] = Field(None, description="일정 설명")


class ImportanceRequest(BaseModel):
    """중요도 분석 요청"""
    title: str
    category: str
    artist: Optional[str] = None
    description: Optional[str] = None


class FakeDetectionRequest(BaseModel):
    """가짜 일정 감지 요청"""
    title: str
    description: Optional[str] = None
    source: Optional[str] = None  # 출처
    

class BatchParseRequest(BaseModel):
    """배치 일정 파싱 요청"""
    texts: list[str] = Field(..., min_length=1, max_length=20)


class CrawlRequest(BaseModel):
    """크롤링 요청"""
    artist_name: str
    sources: list[Literal["fancafe", "twitter", "instagram", "youtube", "melon"]] = ["fancafe"]


# ==================== Response Schemas ====================

class ParsedEvent(BaseModel):
    """파싱된 일정 정보"""
    title: str = Field(..., description="일정 제목")
    date: date = Field(..., description="일정 날짜")
    start_time: Optional[str] = Field(None, description="시작 시간 (HH:MM)")
    end_time: Optional[str] = Field(None, description="종료 시간 (HH:MM)")
    location: Optional[str] = Field(None, description="장소")
    artist: Optional[str] = Field(None, description="아티스트명")
    category: EventCategory = Field(EventCategory.OTHER, description="카테고리")
    importance: int = Field(3, ge=1, le=5, description="중요도 (1-5)")
    
    model_config = {
        "json_schema_extra": {
            "example": {
                "title": "아이브 컴백 쇼케이스",
                "date": "2025-12-15",
                "start_time": "15:00",
                "end_time": "17:00",
                "location": "일지아트홀",
                "artist": "IVE",
                "category": "쇼케이스",
                "importance": 5
            }
        }
    }


class ClassifyResult(BaseModel):
    """분류 결과"""
    category: EventCategory
    confidence: float = Field(..., ge=0, le=1, description="신뢰도 (0-1)")
    sub_tags: list[str] = Field(default_factory=list, description="추가 태그")


class ImportanceResult(BaseModel):
    """중요도 분석 결과"""
    base_score: int = Field(..., ge=1, le=5)
    adjusted_score: int = Field(..., ge=1, le=5)
    reason: str
    is_dday_worthy: bool = Field(False, description="D-DAY 표시 권장 여부")


class FakeDetectionResult(BaseModel):
    """가짜 일정 감지 결과"""
    spam_score: float = Field(..., ge=0, le=1, description="스팸 점수 (0=정상, 1=가짜)")
    is_suspicious: bool
    reasons: list[str] = Field(default_factory=list)
    recommendation: Literal["approve", "review", "reject"]


class AIPipelineResult(BaseModel):
    """전체 AI 파이프라인 결과"""
    parsed_event: ParsedEvent
    classification: ClassifyResult
    importance: ImportanceResult
    fake_detection: FakeDetectionResult
    final_event: ParsedEvent  # 최종 정제된 이벤트


class CrawledEvent(BaseModel):
    """크롤링된 일정"""
    title: str
    date: Optional[date] = None
    time: Optional[str] = None
    location: Optional[str] = None
    source: str
    source_url: Optional[str] = None
    raw_text: str


class CrawlResult(BaseModel):
    """크롤링 결과"""
    artist: str
    events: list[CrawledEvent]
    total_count: int
    sources_crawled: list[str]
    errors: list[str] = Field(default_factory=list)


# ==================== AI Assistant ====================

class AiSuggestion(BaseModel):
    """AI 제안"""
    type: Literal["correction", "addition", "warning"]
    message: str
    confidence: float


class AiAssistantResponse(BaseModel):
    """AI 어시스턴트 응답"""
    success: bool
    message: str
    data: Optional[ParsedEvent | AIPipelineResult | CrawlResult] = None
    suggestions: list[AiSuggestion] = Field(default_factory=list)
    processing_time_ms: int = 0
