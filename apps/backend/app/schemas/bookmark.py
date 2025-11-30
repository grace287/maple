# app/schemas/bookmark.py
from pydantic import BaseModel
from datetime import datetime
from typing import Optional


class BookmarkResponse(BaseModel):
    id: str
    userId: str
    eventId: str
    createdAt: datetime

    model_config = {"from_attributes": True}


class BookmarkWithEvent(BookmarkResponse):
    """이벤트 정보 포함 (D-day 목록용)"""
    eventTitle: str
    eventStartAt: datetime
    eventEndAt: datetime
    calendarName: str
    calendarColor: str
    daysUntil: int  # D-day 계산값


class BookmarkStatus(BaseModel):
    status: str  # "bookmarked" | "removed"
