# app/schemas/event.py
from pydantic import BaseModel
from datetime import datetime
from typing import Optional, List

from .comment import CommentResponse


# ===================================
# Event Schemas
# ===================================

class EventBase(BaseModel):
    title: str
    description: Optional[str] = None
    startAt: datetime
    endAt: datetime
    isPublic: bool = True


class EventCreate(EventBase):
    calendarId: str


class EventUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    startAt: Optional[datetime] = None
    endAt: Optional[datetime] = None
    isPublic: Optional[bool] = None


class EventResponse(EventBase):
    id: str
    calendarId: str
    createdAt: datetime
    updatedAt: datetime
    comments: Optional[List[CommentResponse]] = None

    model_config = {"from_attributes": True}


class EventSummary(BaseModel):
    """캘린더 목록용 요약"""
    id: str
    title: str
    startAt: datetime
    endAt: datetime

    model_config = {"from_attributes": True}


class EventWithCalendar(EventResponse):
    """캘린더 정보 포함"""
    calendarName: str
    calendarColor: str


# Re-export comment schemas for backwards compat
from .comment import CommentCreate, CommentResponse, CommentWithUser

__all__ = [
    "EventBase",
    "EventCreate",
    "EventUpdate",
    "EventResponse",
    "EventSummary",
    "EventWithCalendar",
    "CommentCreate",
    "CommentResponse",
    "CommentWithUser",
]
