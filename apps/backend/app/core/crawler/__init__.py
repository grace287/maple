"""
Maple Idol Schedule Crawler
아이돌 일정 자동 수집 모듈
"""

from abc import ABC, abstractmethod
from datetime import date, datetime
from typing import Optional
import logging
import re

from app.schemas.ai import CrawledEvent, CrawlResult

logger = logging.getLogger(__name__)


class BaseCrawler(ABC):
    """크롤러 기본 클래스"""
    
    source_name: str = "unknown"
    
    @abstractmethod
    async def crawl(self, artist_name: str) -> list[CrawledEvent]:
        """일정 크롤링 (구현 필수)"""
        pass
    
    def parse_date(self, date_str: str) -> Optional[date]:
        """날짜 문자열 파싱"""
        patterns = [
            (r"(\d{4})[-./](\d{1,2})[-./](\d{1,2})", lambda m: date(int(m[1]), int(m[2]), int(m[3]))),
            (r"(\d{1,2})월\s*(\d{1,2})일", lambda m: date(datetime.now().year, int(m[1]), int(m[2]))),
            (r"(\d{1,2})/(\d{1,2})", lambda m: date(datetime.now().year, int(m[1]), int(m[2]))),
        ]
        
        for pattern, parser in patterns:
            match = re.search(pattern, date_str)
            if match:
                try:
                    return parser(match)
                except ValueError:
                    continue
        return None
    
    def parse_time(self, time_str: str) -> Optional[str]:
        """시간 문자열 파싱 → HH:MM 형식"""
        patterns = [
            r"(\d{1,2}):(\d{2})",           # 15:00
            r"(\d{1,2})시\s*(\d{1,2})?분?",  # 3시 30분
            r"오후\s*(\d{1,2})시",           # 오후 3시
            r"오전\s*(\d{1,2})시",           # 오전 10시
        ]
        
        for pattern in patterns:
            match = re.search(pattern, time_str)
            if match:
                groups = match.groups()
                hour = int(groups[0])
                minute = int(groups[1]) if len(groups) > 1 and groups[1] else 0
                
                # 오후 처리
                if "오후" in time_str and hour < 12:
                    hour += 12
                
                return f"{hour:02d}:{minute:02d}"
        return None


class FanCafeCrawler(BaseCrawler):
    """팬카페 일정 크롤러 (Placeholder)"""
    
    source_name = "fancafe"
    
    async def crawl(self, artist_name: str) -> list[CrawledEvent]:
        """
        팬카페에서 일정 크롤링
        
        실제 구현시 Playwright/Selenium 사용:
        - 네이버 팬카페 로그인
        - 스케줄 게시판 접근
        - 일정 파싱
        """
        logger.info(f"[FanCafe] Crawling schedules for {artist_name}")
        
        # TODO: 실제 크롤링 로직 구현
        # 현재는 placeholder
        return []


class TwitterCrawler(BaseCrawler):
    """트위터/X 일정 크롤러 (Placeholder)"""
    
    source_name = "twitter"
    
    async def crawl(self, artist_name: str) -> list[CrawledEvent]:
        """
        트위터에서 일정 관련 트윗 수집
        
        실제 구현시:
        - Twitter API v2 사용
        - 공식 계정 모니터링
        - 일정 키워드 필터링
        """
        logger.info(f"[Twitter] Crawling schedules for {artist_name}")
        return []


class InstagramCrawler(BaseCrawler):
    """인스타그램 일정 크롤러 (Placeholder)"""
    
    source_name = "instagram"
    
    async def crawl(self, artist_name: str) -> list[CrawledEvent]:
        """
        인스타그램에서 일정 수집
        
        실제 구현시:
        - Instagram Basic Display API
        - 스토리/피드 모니터링
        """
        logger.info(f"[Instagram] Crawling schedules for {artist_name}")
        return []


class YouTubeCrawler(BaseCrawler):
    """유튜브 일정 크롤러"""
    
    source_name = "youtube"
    
    async def crawl(self, artist_name: str) -> list[CrawledEvent]:
        """
        유튜브 커뮤니티/예정 라이브 수집
        
        실제 구현시:
        - YouTube Data API v3
        - 채널 업로드/커뮤니티 탭 스캔
        - 프리미어/라이브 스케줄 추출
        """
        logger.info(f"[YouTube] Crawling schedules for {artist_name}")
        return []


class MelonCrawler(BaseCrawler):
    """멜론 아티스트 일정 크롤러"""
    
    source_name = "melon"
    
    async def crawl(self, artist_name: str) -> list[CrawledEvent]:
        """
        멜론에서 아티스트 일정 수집
        
        실제 구현시:
        - Melon 아티스트 페이지 스크래핑
        - 스케줄 탭 파싱
        """
        logger.info(f"[Melon] Crawling schedules for {artist_name}")
        return []


class BroadcastCrawler(BaseCrawler):
    """방송 편성표 크롤러"""
    
    source_name = "broadcast"
    
    # 음악 방송 일정 (고정)
    MUSIC_SHOWS = {
        "더쇼": {"day": "화", "time": "18:00", "channel": "SBS MTV"},
        "쇼챔피언": {"day": "수", "time": "18:00", "channel": "MBC M"},
        "엠카운트다운": {"day": "목", "time": "18:00", "channel": "Mnet"},
        "뮤직뱅크": {"day": "금", "time": "17:00", "channel": "KBS2"},
        "음악중심": {"day": "토", "time": "15:30", "channel": "MBC"},
        "인기가요": {"day": "일", "time": "15:40", "channel": "SBS"},
    }
    
    async def crawl(self, artist_name: str) -> list[CrawledEvent]:
        """
        방송 편성표에서 출연 일정 수집
        
        실제 구현시:
        - KBS/MBC/SBS 편성표 API/스크래핑
        - 음악 방송 사전녹화 정보 수집
        """
        logger.info(f"[Broadcast] Crawling schedules for {artist_name}")
        return []


class IdolCrawlerManager:
    """크롤러 통합 관리자"""
    
    def __init__(self):
        self.crawlers = {
            "fancafe": FanCafeCrawler(),
            "twitter": TwitterCrawler(),
            "instagram": InstagramCrawler(),
            "youtube": YouTubeCrawler(),
            "melon": MelonCrawler(),
            "broadcast": BroadcastCrawler(),
        }
    
    async def crawl_all(
        self, 
        artist_name: str,
        sources: list[str] | None = None
    ) -> CrawlResult:
        """모든 소스에서 일정 크롤링"""
        
        if sources is None:
            sources = list(self.crawlers.keys())
        
        all_events = []
        errors = []
        sources_crawled = []
        
        for source in sources:
            if source not in self.crawlers:
                errors.append(f"Unknown source: {source}")
                continue
                
            try:
                crawler = self.crawlers[source]
                events = await crawler.crawl(artist_name)
                all_events.extend(events)
                sources_crawled.append(source)
            except Exception as e:
                logger.error(f"Crawler {source} failed: {e}")
                errors.append(f"{source}: {str(e)}")
        
        return CrawlResult(
            artist=artist_name,
            events=all_events,
            total_count=len(all_events),
            sources_crawled=sources_crawled,
            errors=errors
        )
    
    async def crawl_source(
        self,
        artist_name: str,
        source: str
    ) -> list[CrawledEvent]:
        """특정 소스에서만 크롤링"""
        
        if source not in self.crawlers:
            raise ValueError(f"Unknown source: {source}")
        
        return await self.crawlers[source].crawl(artist_name)


# 싱글톤
idol_crawler = IdolCrawlerManager()
