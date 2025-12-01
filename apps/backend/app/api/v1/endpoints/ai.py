"""
Maple AI API Endpoints
자연어 일정 생성, 분류, 중요도 분석, 크롤링 API
"""

import time
from fastapi import APIRouter, HTTPException, Depends
from app.schemas.ai import (
    EventTextRequest,
    ClassifyRequest,
    ImportanceRequest,
    FakeDetectionRequest,
    BatchParseRequest,
    CrawlRequest,
    ParsedEvent,
    ClassifyResult,
    ImportanceResult,
    FakeDetectionResult,
    AIPipelineResult,
    CrawlResult,
    AiAssistantResponse,
)
from app.services.ai_service import maple_ai
from app.core.crawler import idol_crawler
from app.core.dependencies import get_current_user
from app.models.user import User

router = APIRouter()


# ==================== 자연어 파싱 ====================

@router.post(
    "/parse-event",
    response_model=ParsedEvent,
    summary="자연어 → 일정 파싱",
    description="자연어 텍스트를 구조화된 일정 정보로 변환합니다."
)
async def parse_event(
    req: EventTextRequest,
    current_user: User = Depends(get_current_user)
):
    """
    자연어로 일정 생성
    
    예시:
    - "내일 오후 3시 아이브 컴백 쇼케이스"
    - "12월 15일 에스파 뮤직뱅크"
    - "다음주 토요일 르세라핌 팬싸 코엑스"
    """
    try:
        result = await maple_ai.parse_event(req.text, req.artist_hint)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"파싱 실패: {str(e)}")


@router.post(
    "/parse-batch",
    response_model=list[ParsedEvent],
    summary="배치 일정 파싱",
    description="여러 자연어 텍스트를 한번에 파싱합니다."
)
async def parse_batch(
    req: BatchParseRequest,
    current_user: User = Depends(get_current_user)
):
    """여러 일정 동시 파싱"""
    results = []
    for text in req.texts:
        try:
            parsed = await maple_ai.parse_event(text)
            results.append(parsed)
        except Exception:
            continue
    return results


# ==================== 분류 ====================

@router.post(
    "/classify",
    response_model=ClassifyResult,
    summary="일정 카테고리 분류",
    description="일정 제목/설명을 분석하여 카테고리를 자동 분류합니다."
)
async def classify_event(
    req: ClassifyRequest,
    current_user: User = Depends(get_current_user)
):
    """
    AI 일정 분류
    
    카테고리:
    - 컴백, 공방, 팬싸, 팬미팅, 방송, 라디오, 콘서트, 쇼케이스 등
    """
    try:
        result = await maple_ai.classify_event(req.title, req.description)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"분류 실패: {str(e)}")


# ==================== 중요도 ====================

@router.post(
    "/importance",
    response_model=ImportanceResult,
    summary="일정 중요도 분석",
    description="일정의 중요도를 1-5 점수로 분석합니다."
)
async def compute_importance(
    req: ImportanceRequest,
    current_user: User = Depends(get_current_user)
):
    """
    중요도 분석 (Hybrid: 규칙 + AI)
    
    - 컴백/콘서트: 5점
    - 공방/팬싸: 4점
    - 방송/라디오: 3점
    - 기타: 2점
    """
    try:
        result = await maple_ai.compute_importance(
            req.title, req.category, req.artist, req.description
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"중요도 분석 실패: {str(e)}")


# ==================== 가짜 일정 감지 ====================

@router.post(
    "/detect-fake",
    response_model=FakeDetectionResult,
    summary="가짜/스팸 일정 감지",
    description="일정이 스팸 또는 가짜일 가능성을 분석합니다."
)
async def detect_fake(
    req: FakeDetectionRequest,
    current_user: User = Depends(get_current_user)
):
    """
    가짜 일정 필터링
    
    - spam_score: 0 (정상) ~ 1 (가짜)
    - recommendation: approve / review / reject
    """
    try:
        result = await maple_ai.detect_fake_event(
            req.title, req.description, req.source
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"감지 실패: {str(e)}")


# ==================== 전체 파이프라인 ====================

@router.post(
    "/process",
    response_model=AIPipelineResult,
    summary="전체 AI 파이프라인",
    description="파싱 → 분류 → 중요도 → 검증을 한번에 처리합니다."
)
async def process_full_pipeline(
    req: EventTextRequest,
    current_user: User = Depends(get_current_user)
):
    """
    전체 AI 파이프라인 실행
    
    1. 자연어 파싱
    2. 카테고리 분류
    3. 중요도 계산
    4. 가짜 일정 검증
    """
    try:
        result = await maple_ai.process_full_pipeline(req.text, req.artist_hint)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"처리 실패: {str(e)}")


# ==================== AI 어시스턴트 ====================

@router.post(
    "/assistant",
    response_model=AiAssistantResponse,
    summary="AI 어시스턴트",
    description="자연어 명령을 처리하고 응답합니다."
)
async def ai_assistant(
    req: EventTextRequest,
    current_user: User = Depends(get_current_user)
):
    """
    Maple AI 어시스턴트
    
    자연어 명령 처리:
    - "내일 3시 아이브 팬싸 추가해줘"
    - "다음주 에스파 스케줄 알려줘"
    """
    start = time.time()
    
    try:
        result = await maple_ai.process_full_pipeline(req.text, req.artist_hint)
        elapsed = int((time.time() - start) * 1000)
        
        # 응답 메시지 생성
        event = result.final_event
        message = f"'{event.title}' 일정을 {event.date}에 추가할 준비가 되었어요!"
        
        if result.fake_detection.is_suspicious:
            message += " (⚠️ 이 일정은 검토가 필요해요)"
        
        suggestions = []
        if result.importance.is_dday_worthy:
            suggestions.append({
                "type": "addition",
                "message": "이 일정은 D-DAY로 표시하면 좋을 것 같아요!",
                "confidence": 0.9
            })
        
        return AiAssistantResponse(
            success=True,
            message=message,
            data=result,
            suggestions=suggestions,
            processing_time_ms=elapsed
        )
        
    except Exception as e:
        return AiAssistantResponse(
            success=False,
            message=f"처리 중 오류가 발생했어요: {str(e)}",
            data=None,
            processing_time_ms=int((time.time() - start) * 1000)
        )


# ==================== 크롤링 ====================

@router.post(
    "/crawl",
    response_model=CrawlResult,
    summary="아이돌 일정 크롤링",
    description="여러 소스에서 아이돌 일정을 자동 수집합니다."
)
async def crawl_schedules(
    req: CrawlRequest,
    current_user: User = Depends(get_current_user)
):
    """
    아이돌 일정 자동 수집
    
    소스:
    - fancafe: 팬카페
    - twitter: 트위터/X
    - instagram: 인스타그램
    - youtube: 유튜브
    - melon: 멜론
    """
    try:
        result = await idol_crawler.crawl_all(req.artist_name, req.sources)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"크롤링 실패: {str(e)}")


# ==================== 유틸리티 ====================

@router.get(
    "/categories",
    summary="카테고리 목록",
    description="사용 가능한 일정 카테고리 목록을 반환합니다."
)
async def get_categories():
    """카테고리 목록 조회"""
    return {
        "categories": [
            {"value": "컴백", "label": "컴백", "emoji": "💿", "importance": 5},
            {"value": "공방", "label": "음악방송", "emoji": "🎤", "importance": 4},
            {"value": "팬싸", "label": "팬사인회", "emoji": "✍️", "importance": 4},
            {"value": "팬미팅", "label": "팬미팅", "emoji": "💜", "importance": 5},
            {"value": "방송", "label": "방송/예능", "emoji": "📺", "importance": 3},
            {"value": "라디오", "label": "라디오", "emoji": "📻", "importance": 3},
            {"value": "콘서트", "label": "콘서트", "emoji": "🎵", "importance": 5},
            {"value": "쇼케이스", "label": "쇼케이스", "emoji": "🎪", "importance": 5},
            {"value": "화보", "label": "화보/매거진", "emoji": "📷", "importance": 3},
            {"value": "인터뷰", "label": "인터뷰", "emoji": "🎙️", "importance": 3},
            {"value": "브이라이브", "label": "라이브방송", "emoji": "📱", "importance": 2},
            {"value": "기타", "label": "기타", "emoji": "📌", "importance": 2},
        ]
    }


@router.get(
    "/music-shows",
    summary="음악방송 일정",
    description="정규 음악방송 편성표를 반환합니다."
)
async def get_music_shows():
    """음악방송 일정 조회"""
    return {
        "shows": [
            {"name": "더쇼", "day": "화요일", "time": "18:00", "channel": "SBS MTV"},
            {"name": "쇼챔피언", "day": "수요일", "time": "18:00", "channel": "MBC M"},
            {"name": "엠카운트다운", "day": "목요일", "time": "18:00", "channel": "Mnet"},
            {"name": "뮤직뱅크", "day": "금요일", "time": "17:00", "channel": "KBS2"},
            {"name": "음악중심", "day": "토요일", "time": "15:30", "channel": "MBC"},
            {"name": "인기가요", "day": "일요일", "time": "15:40", "channel": "SBS"},
        ]
    }
