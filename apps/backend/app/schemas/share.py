"""
Maple Calendar Sharing - Schemas
캘린더 공유 링크, 초대 코드 관련 스키마
"""

from pydantic import BaseModel, Field
from datetime import datetime
from typing import Optional, Literal
from enum import Enum


class SharePermission(str, Enum):
    """공유 권한 레벨"""
    VIEW = "view"           # 보기만
    EDIT = "edit"           # 수정 가능
    ADMIN = "admin"         # 관리자 (멤버 초대 가능)


class ShareLinkStatus(str, Enum):
    """공유 링크 상태"""
    ACTIVE = "active"
    EXPIRED = "expired"
    REVOKED = "revoked"


# ==================== Request Schemas ====================

class CreateShareLinkRequest(BaseModel):
    """공유 링크 생성 요청"""
    calendar_id: str
    permission: SharePermission = SharePermission.VIEW
    expires_in_days: Optional[int] = Field(None, ge=1, le=365, description="만료일 (일 단위)")
    max_uses: Optional[int] = Field(None, ge=1, le=1000, description="최대 사용 횟수")
    password: Optional[str] = Field(None, min_length=4, max_length=20, description="접근 비밀번호")


class CreateInviteCodeRequest(BaseModel):
    """초대 코드 생성 요청"""
    calendar_id: str
    permission: SharePermission = SharePermission.VIEW
    expires_in_hours: int = Field(24, ge=1, le=168, description="만료 시간 (시간 단위)")


class JoinByLinkRequest(BaseModel):
    """공유 링크로 참여 요청"""
    link_id: str
    password: Optional[str] = None


class JoinByCodeRequest(BaseModel):
    """초대 코드로 참여 요청"""
    code: str = Field(..., min_length=6, max_length=8)


# ==================== Response Schemas ====================

class ShareLinkResponse(BaseModel):
    """공유 링크 응답"""
    id: str
    calendar_id: str
    calendar_name: str
    share_url: str
    short_code: str
    permission: SharePermission
    created_by: str
    created_at: datetime
    expires_at: Optional[datetime] = None
    max_uses: Optional[int] = None
    use_count: int = 0
    has_password: bool = False
    status: ShareLinkStatus = ShareLinkStatus.ACTIVE


class InviteCodeResponse(BaseModel):
    """초대 코드 응답"""
    code: str
    calendar_id: str
    calendar_name: str
    permission: SharePermission
    created_by: str
    created_at: datetime
    expires_at: datetime
    is_expired: bool = False


class ShareJoinResult(BaseModel):
    """공유 참여 결과"""
    success: bool
    message: str
    calendar_id: Optional[str] = None
    calendar_name: Optional[str] = None
    permission: Optional[SharePermission] = None


class CalendarShareInfo(BaseModel):
    """캘린더 공유 정보 요약"""
    calendar_id: str
    calendar_name: str
    owner_name: str
    member_count: int
    active_links: int
    share_url: Optional[str] = None
