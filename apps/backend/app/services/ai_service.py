"""
Maple AI Service
자연어 일정 파싱, 분류, 중요도 분석, 가짜 일정 감지
"""

import json
import re
from datetime import date, datetime, timedelta
from typing import Optional
import logging

from openai import AsyncOpenAI
from app.core.config import settings
from app.schemas.ai import (
    ParsedEvent, ClassifyResult, ImportanceResult, 
    FakeDetectionResult, AIPipelineResult, EventCategory
)

logger = logging.getLogger(__name__)


class MapleAIService:
    """Maple AI 서비스 - 자연어 일정 처리"""
    
    def __init__(self):
        self.client = AsyncOpenAI(api_key=settings.OPENAI_API_KEY)
        self.model = "gpt-4o-mini"
        
        # 카테고리별 기본 중요도 매핑
        self.category_importance = {
            "컴백": 5,
            "쇼케이스": 5,
            "팬미팅": 5,
            "콘서트": 5,
            "공방": 4,
            "팬싸": 4,
            "방송": 3,
            "라디오": 3,
            "화보": 3,
            "인터뷰": 3,
            "브이라이브": 2,
            "기타": 2,
        }
        
        # D-DAY 표시 대상 카테고리
        self.dday_categories = {"컴백", "쇼케이스", "팬미팅", "콘서트"}
        
        # 음악 방송 키워드
        self.music_show_keywords = [
            "뮤뱅", "뮤직뱅크", "음중", "음악중심", "인가", "인기가요",
            "쇼챔", "쇼챔피언", "엠카", "엠카운트다운", "더쇼"
        ]
        
    async def parse_event(
        self, 
        text: str, 
        artist_hint: Optional[str] = None
    ) -> ParsedEvent:
        """자연어 텍스트를 일정 정보로 파싱"""
        
        today = date.today()
        
        prompt = f"""당신은 K-POP 아이돌 일정 파싱 전문가입니다.
다음 자연어 텍스트를 구조화된 일정 정보로 변환해주세요.

입력 텍스트: "{text}"
{f'아티스트 힌트: {artist_hint}' if artist_hint else ''}
오늘 날짜: {today.isoformat()}

다음 JSON 형식으로만 응답해주세요:
{{
    "title": "일정 제목 (아티스트명 포함)",
    "date": "YYYY-MM-DD",
    "start_time": "HH:MM" 또는 null,
    "end_time": "HH:MM" 또는 null,
    "location": "장소" 또는 null,
    "artist": "아티스트/그룹명" 또는 null,
    "category": "컴백|공방|팬싸|팬미팅|방송|라디오|콘서트|쇼케이스|화보|인터뷰|브이라이브|기타"
}}

날짜 해석 규칙:
- "내일" → {(today + timedelta(days=1)).isoformat()}
- "모레" → {(today + timedelta(days=2)).isoformat()}
- "다음주" → 다음 주의 해당 요일
- "이번 주말" → 가장 가까운 토요일/일요일
- 연도 없으면 {today.year}년으로 가정
- 날짜 명시 없으면 오늘 날짜 사용

카테고리 판단 규칙:
- 뮤뱅/음중/인가/쇼챔/엠카/더쇼 → "공방"
- 컴백/발매 → "컴백"
- 팬싸/팬사인회 → "팬싸"
- 방송/예능/출연 → "방송"

JSON만 반환하세요."""

        try:
            response = await self.client.chat.completions.create(
                model=self.model,
                messages=[{"role": "user", "content": prompt}],
                temperature=0.1,
                response_format={"type": "json_object"}
            )
            
            result = json.loads(response.choices[0].message.content)
            
            # 카테고리 유효성 검증
            category_str = result.get("category", "기타")
            try:
                category = EventCategory(category_str)
            except ValueError:
                category = EventCategory.OTHER
            
            # 중요도 계산
            importance = self.category_importance.get(category_str, 2)
            
            return ParsedEvent(
                title=result.get("title", text[:50]),
                date=date.fromisoformat(result.get("date", today.isoformat())),
                start_time=result.get("start_time"),
                end_time=result.get("end_time"),
                location=result.get("location"),
                artist=result.get("artist") or artist_hint,
                category=category,
                importance=importance
            )
            
        except Exception as e:
            logger.error(f"Event parsing failed: {e}")
            # 폴백: 기본값 반환
            return ParsedEvent(
                title=text[:100],
                date=today,
                category=EventCategory.OTHER,
                importance=2
            )
    
    async def classify_event(
        self, 
        title: str, 
        description: Optional[str] = None
    ) -> ClassifyResult:
        """일정 카테고리 자동 분류"""
        
        # 1단계: 규칙 기반 빠른 분류
        title_lower = title.lower()
        
        # 음악 방송 체크
        for keyword in self.music_show_keywords:
            if keyword in title_lower or keyword in title:
                return ClassifyResult(
                    category=EventCategory.MUSIC_SHOW,
                    confidence=0.95,
                    sub_tags=["음악방송", self._extract_show_name(title)]
                )
        
        # 키워드 기반 분류
        keyword_map = {
            EventCategory.COMEBACK: ["컴백", "발매", "앨범", "신곡", "타이틀"],
            EventCategory.FAN_SIGN: ["팬싸", "팬사인회", "영통팬싸", "대면팬싸"],
            EventCategory.FAN_MEETING: ["팬미팅", "팬미", "미니팬미팅"],
            EventCategory.CONCERT: ["콘서트", "단콘", "투어", "공연"],
            EventCategory.SHOWCASE: ["쇼케이스", "미디어쇼케이스"],
            EventCategory.RADIO: ["라디오", "볼륨을", "정오의", "배성재"],
            EventCategory.VLIVE: ["브이라이브", "vlive", "위버스라이브", "weverse"],
        }
        
        for category, keywords in keyword_map.items():
            if any(kw in title for kw in keywords):
                return ClassifyResult(
                    category=category,
                    confidence=0.9,
                    sub_tags=[]
                )
        
        # 2단계: AI 분류 (불확실한 경우)
        prompt = f"""K-POP 일정을 분류해주세요.

제목: {title}
{f'설명: {description}' if description else ''}

카테고리 중 하나를 선택:
- 컴백 (앨범/싱글 발매)
- 공방 (음악방송 출연)
- 팬싸 (팬사인회)
- 팬미팅
- 방송 (예능/토크쇼)
- 라디오
- 콘서트
- 쇼케이스
- 화보 (매거진/화보촬영)
- 인터뷰
- 브이라이브
- 기타

JSON 형식으로 응답:
{{"category": "카테고리명", "confidence": 0.0~1.0, "sub_tags": ["태그1", "태그2"]}}"""

        try:
            response = await self.client.chat.completions.create(
                model=self.model,
                messages=[{"role": "user", "content": prompt}],
                temperature=0.1,
                response_format={"type": "json_object"}
            )
            
            result = json.loads(response.choices[0].message.content)
            
            try:
                category = EventCategory(result.get("category", "기타"))
            except ValueError:
                category = EventCategory.OTHER
                
            return ClassifyResult(
                category=category,
                confidence=result.get("confidence", 0.7),
                sub_tags=result.get("sub_tags", [])
            )
            
        except Exception as e:
            logger.error(f"Classification failed: {e}")
            return ClassifyResult(
                category=EventCategory.OTHER,
                confidence=0.5,
                sub_tags=[]
            )
    
    async def compute_importance(
        self,
        title: str,
        category: str,
        artist: Optional[str] = None,
        description: Optional[str] = None
    ) -> ImportanceResult:
        """일정 중요도 계산 (규칙 + AI 하이브리드)"""
        
        # 기본 점수
        base_score = self.category_importance.get(category, 2)
        
        # D-DAY 표시 여부
        is_dday_worthy = category in self.dday_categories
        
        # AI 미세 조정
        prompt = f"""K-POP 팬 관점에서 이 일정의 중요도를 평가해주세요.

일정: {title}
카테고리: {category}
{f'아티스트: {artist}' if artist else ''}
{f'설명: {description}' if description else ''}

기본 점수: {base_score}/5

평가 기준:
- 팬들의 참여 가능성
- 콘텐츠의 희소성
- 아티스트 활동 중요도
- 시청/참석 가치

JSON 형식으로 응답:
{{"adjusted_score": 1~5, "reason": "한 줄 이유", "is_special": true/false}}"""

        try:
            response = await self.client.chat.completions.create(
                model=self.model,
                messages=[{"role": "user", "content": prompt}],
                temperature=0.2,
                response_format={"type": "json_object"}
            )
            
            result = json.loads(response.choices[0].message.content)
            adjusted = min(5, max(1, result.get("adjusted_score", base_score)))
            
            # AI가 special로 판단하면 D-DAY 대상
            if result.get("is_special", False):
                is_dday_worthy = True
            
            return ImportanceResult(
                base_score=base_score,
                adjusted_score=adjusted,
                reason=result.get("reason", ""),
                is_dday_worthy=is_dday_worthy
            )
            
        except Exception as e:
            logger.error(f"Importance computation failed: {e}")
            return ImportanceResult(
                base_score=base_score,
                adjusted_score=base_score,
                reason="기본 점수 적용",
                is_dday_worthy=is_dday_worthy
            )
    
    async def detect_fake_event(
        self,
        title: str,
        description: Optional[str] = None,
        source: Optional[str] = None
    ) -> FakeDetectionResult:
        """가짜/스팸 일정 감지"""
        
        reasons = []
        spam_score = 0.0
        
        # 규칙 기반 체크
        suspicious_patterns = [
            (r"100%\s*당첨", 0.8, "의심스러운 당첨 문구"),
            (r"무료\s*증정", 0.6, "무료 증정 문구"),
            (r"긴급\s*공지", 0.4, "긴급 공지 문구"),
            (r"확인되지\s*않은", 0.7, "미확인 정보"),
            (r"루머|소문", 0.5, "루머/소문 표시"),
        ]
        
        for pattern, score, reason in suspicious_patterns:
            if re.search(pattern, title) or (description and re.search(pattern, description)):
                spam_score = max(spam_score, score)
                reasons.append(reason)
        
        # 출처 없음 체크
        if not source:
            spam_score = max(spam_score, 0.3)
            reasons.append("출처 정보 없음")
        
        # AI 추가 분석 (의심스러운 경우만)
        if spam_score > 0.3 or len(title) > 100:
            prompt = f"""이 K-POP 일정이 가짜/스팸일 가능성을 분석해주세요.

제목: {title}
{f'설명: {description}' if description else ''}
{f'출처: {source}' if source else '출처 없음'}

분석 기준:
- 현실적으로 가능한 일정인가?
- 공식 일정 형식과 유사한가?
- 스팸/광고성 문구가 포함되어 있는가?

JSON 형식으로 응답:
{{"spam_score": 0.0~1.0, "reasons": ["이유1", "이유2"], "is_suspicious": true/false}}"""

            try:
                response = await self.client.chat.completions.create(
                    model=self.model,
                    messages=[{"role": "user", "content": prompt}],
                    temperature=0.1,
                    response_format={"type": "json_object"}
                )
                
                result = json.loads(response.choices[0].message.content)
                ai_score = result.get("spam_score", 0)
                spam_score = max(spam_score, ai_score)
                reasons.extend(result.get("reasons", []))
                
            except Exception as e:
                logger.error(f"Fake detection AI failed: {e}")
        
        # 최종 판정
        is_suspicious = spam_score >= 0.5
        
        if spam_score >= 0.7:
            recommendation = "reject"
        elif spam_score >= 0.4:
            recommendation = "review"
        else:
            recommendation = "approve"
        
        return FakeDetectionResult(
            spam_score=round(spam_score, 2),
            is_suspicious=is_suspicious,
            reasons=list(set(reasons)),  # 중복 제거
            recommendation=recommendation
        )
    
    async def process_full_pipeline(
        self,
        text: str,
        artist_hint: Optional[str] = None
    ) -> AIPipelineResult:
        """전체 AI 파이프라인 실행"""
        
        # 1. 자연어 파싱
        parsed = await self.parse_event(text, artist_hint)
        
        # 2. 카테고리 분류 (파싱 결과 보완)
        classification = await self.classify_event(parsed.title)
        
        # 파싱된 카테고리와 분류 결과가 다르면 높은 신뢰도 것 사용
        if classification.confidence > 0.8:
            parsed.category = classification.category
        
        # 3. 중요도 계산
        importance = await self.compute_importance(
            title=parsed.title,
            category=parsed.category.value,
            artist=parsed.artist,
            description=None
        )
        
        # 중요도 업데이트
        parsed.importance = importance.adjusted_score
        
        # 4. 가짜 일정 감지
        fake_detection = await self.detect_fake_event(
            title=parsed.title,
            description=None,
            source=None
        )
        
        return AIPipelineResult(
            parsed_event=parsed,
            classification=classification,
            importance=importance,
            fake_detection=fake_detection,
            final_event=parsed  # 최종 정제된 결과
        )
    
    def _extract_show_name(self, title: str) -> str:
        """음악 방송 이름 추출"""
        show_names = {
            "뮤뱅": "뮤직뱅크",
            "뮤직뱅크": "뮤직뱅크",
            "음중": "음악중심",
            "음악중심": "음악중심",
            "인가": "인기가요",
            "인기가요": "인기가요",
            "쇼챔": "쇼챔피언",
            "쇼챔피언": "쇼챔피언",
            "엠카": "엠카운트다운",
            "엠카운트다운": "엠카운트다운",
            "더쇼": "더쇼",
        }
        
        for short, full in show_names.items():
            if short in title:
                return full
        return "음악방송"


# 싱글톤 인스턴스
maple_ai = MapleAIService()
