# app/schemas/calendar.py
from pydantic import BaseModel
from datetime import datetime
from typing import Optional, List

from .member import CalendarRole, MemberResponse


# ===================================
# Calendar Schemas
# ===================================

class CalendarBase(BaseModel):
    name: str
    color: str
    isPublic: bool = False


class CalendarCreate(CalendarBase):
    pass


class CalendarUpdate(BaseModel):
    name: Optional[str] = None
    color: Optional[str] = None
    isPublic: Optional[bool] = None


class CalendarResponse(CalendarBase):
    id: str
    ownerId: str
    createdAt: datetime
    updatedAt: datetime

    model_config = {"from_attributes": True}


class CalendarWithEvents(CalendarResponse):
    """일정 포함 캘린더 상세"""
    events: List["EventSummary"] = []
    members: Optional[List[MemberResponse]] = None


class CalendarSearchResult(BaseModel):
    """검색 결과용"""
    calendarId: str
    calendarName: str
    ownerNickname: str
    isSubscribed: bool = False


# ===================================
# Calendar Member Schemas (re-export for backwards compat)
# ===================================

class CalendarMemberCreate(BaseModel):
    userId: str
    role: CalendarRole = CalendarRole.EDITOR


class CalendarMemberResponse(BaseModel):
    id: str
    userId: str
    calendarId: str
    role: CalendarRole
    createdAt: datetime

    model_config = {"from_attributes": True}


class CalendarMemberWithUser(CalendarMemberResponse):
    """사용자 정보 포함"""
    userNickname: str
    userAvatarUrl: Optional[str] = None


# Forward reference 해결
from .event import EventSummary
CalendarWithEvents.model_rebuild()
