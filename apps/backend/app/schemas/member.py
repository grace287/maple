# app/schemas/member.py
from pydantic import BaseModel
from datetime import datetime
from typing import Optional
from enum import Enum


class CalendarRole(str, Enum):
    OWNER = "OWNER"
    EDITOR = "EDITOR"


class MemberAddRequest(BaseModel):
    userId: str
    role: CalendarRole = CalendarRole.EDITOR


class MemberResponse(BaseModel):
    id: str
    userId: str
    calendarId: str
    role: CalendarRole
    createdAt: datetime

    model_config = {"from_attributes": True}


class MemberWithUser(MemberResponse):
    """사용자 정보 포함"""
    userNickname: str
    userAvatarUrl: Optional[str] = None
