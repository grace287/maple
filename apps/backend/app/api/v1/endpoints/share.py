"""
Maple Calendar Sharing - API Endpoints
캘린더 공유 링크, 초대 코드 API
"""

import secrets
import string
from datetime import datetime, timedelta
from typing import Optional

from fastapi import APIRouter, HTTPException, Depends
from app.schemas.share import (
    CreateShareLinkRequest,
    CreateInviteCodeRequest,
    JoinByLinkRequest,
    JoinByCodeRequest,
    ShareLinkResponse,
    InviteCodeResponse,
    ShareJoinResult,
    CalendarShareInfo,
    SharePermission,
    ShareLinkStatus,
)
from app.core.dependencies import get_current_user
from app.models.user import User

router = APIRouter()

# In-memory storage (실제로는 DB 사용)
share_links_db: dict[str, dict] = {}
invite_codes_db: dict[str, dict] = {}


def generate_short_code(length: int = 8) -> str:
    """짧은 공유 코드 생성"""
    chars = string.ascii_uppercase + string.digits
    return ''.join(secrets.choice(chars) for _ in range(length))


def generate_invite_code() -> str:
    """6자리 초대 코드 생성 (읽기 쉬운 형식)"""
    # 혼동되기 쉬운 문자 제외 (0, O, I, 1, L)
    chars = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"
    return ''.join(secrets.choice(chars) for _ in range(6))


# ==================== Share Links ====================

@router.post(
    "/links",
    response_model=ShareLinkResponse,
    summary="공유 링크 생성",
    description="캘린더 공유 링크를 생성합니다."
)
async def create_share_link(
    req: CreateShareLinkRequest,
    current_user: User = Depends(get_current_user)
):
    """
    공유 링크 생성
    
    - expires_in_days: 만료일 (없으면 무제한)
    - max_uses: 최대 사용 횟수 (없으면 무제한)
    - password: 접근 비밀번호 (선택)
    """
    link_id = secrets.token_urlsafe(16)
    short_code = generate_short_code()
    
    # 만료일 계산
    expires_at = None
    if req.expires_in_days:
        expires_at = datetime.utcnow() + timedelta(days=req.expires_in_days)
    
    # Base URL (실제로는 환경변수에서)
    base_url = "https://maple.app"
    share_url = f"{base_url}/join/{short_code}"
    
    link_data = {
        "id": link_id,
        "calendar_id": req.calendar_id,
        "calendar_name": "내 캘린더",  # 실제로는 DB에서 조회
        "share_url": share_url,
        "short_code": short_code,
        "permission": req.permission,
        "created_by": str(current_user.id),
        "created_at": datetime.utcnow(),
        "expires_at": expires_at,
        "max_uses": req.max_uses,
        "use_count": 0,
        "password": req.password,  # 실제로는 해시 저장
        "status": ShareLinkStatus.ACTIVE,
    }
    
    share_links_db[link_id] = link_data
    
    return ShareLinkResponse(
        id=link_id,
        calendar_id=req.calendar_id,
        calendar_name="내 캘린더",
        share_url=share_url,
        short_code=short_code,
        permission=req.permission,
        created_by=str(current_user.id),
        created_at=link_data["created_at"],
        expires_at=expires_at,
        max_uses=req.max_uses,
        use_count=0,
        has_password=bool(req.password),
        status=ShareLinkStatus.ACTIVE,
    )


@router.get(
    "/links/{calendar_id}",
    response_model=list[ShareLinkResponse],
    summary="캘린더 공유 링크 목록",
)
async def list_share_links(
    calendar_id: str,
    current_user: User = Depends(get_current_user)
):
    """캘린더의 모든 공유 링크 조회"""
    links = [
        ShareLinkResponse(
            id=data["id"],
            calendar_id=data["calendar_id"],
            calendar_name=data["calendar_name"],
            share_url=data["share_url"],
            short_code=data["short_code"],
            permission=data["permission"],
            created_by=data["created_by"],
            created_at=data["created_at"],
            expires_at=data.get("expires_at"),
            max_uses=data.get("max_uses"),
            use_count=data["use_count"],
            has_password=bool(data.get("password")),
            status=data["status"],
        )
        for data in share_links_db.values()
        if data["calendar_id"] == calendar_id
    ]
    return links


@router.delete(
    "/links/{link_id}",
    summary="공유 링크 삭제",
)
async def revoke_share_link(
    link_id: str,
    current_user: User = Depends(get_current_user)
):
    """공유 링크 비활성화"""
    if link_id not in share_links_db:
        raise HTTPException(status_code=404, detail="링크를 찾을 수 없습니다")
    
    share_links_db[link_id]["status"] = ShareLinkStatus.REVOKED
    return {"message": "공유 링크가 비활성화되었습니다"}


@router.post(
    "/links/join",
    response_model=ShareJoinResult,
    summary="공유 링크로 참여",
)
async def join_by_link(
    req: JoinByLinkRequest,
    current_user: User = Depends(get_current_user)
):
    """공유 링크를 통해 캘린더 참여"""
    link = share_links_db.get(req.link_id)
    
    if not link:
        return ShareJoinResult(success=False, message="유효하지 않은 링크입니다")
    
    if link["status"] != ShareLinkStatus.ACTIVE:
        return ShareJoinResult(success=False, message="비활성화된 링크입니다")
    
    if link.get("expires_at") and link["expires_at"] < datetime.utcnow():
        return ShareJoinResult(success=False, message="만료된 링크입니다")
    
    if link.get("max_uses") and link["use_count"] >= link["max_uses"]:
        return ShareJoinResult(success=False, message="사용 횟수를 초과했습니다")
    
    if link.get("password") and link["password"] != req.password:
        return ShareJoinResult(success=False, message="비밀번호가 일치하지 않습니다")
    
    # 사용 횟수 증가
    share_links_db[req.link_id]["use_count"] += 1
    
    # TODO: 실제 멤버 추가 로직
    
    return ShareJoinResult(
        success=True,
        message="캘린더에 참여했습니다!",
        calendar_id=link["calendar_id"],
        calendar_name=link["calendar_name"],
        permission=link["permission"],
    )


# ==================== Invite Codes ====================

@router.post(
    "/codes",
    response_model=InviteCodeResponse,
    summary="초대 코드 생성",
)
async def create_invite_code(
    req: CreateInviteCodeRequest,
    current_user: User = Depends(get_current_user)
):
    """
    6자리 초대 코드 생성
    
    - 기본 24시간 유효
    - 최대 7일 (168시간)
    """
    code = generate_invite_code()
    expires_at = datetime.utcnow() + timedelta(hours=req.expires_in_hours)
    
    code_data = {
        "code": code,
        "calendar_id": req.calendar_id,
        "calendar_name": "내 캘린더",
        "permission": req.permission,
        "created_by": str(current_user.id),
        "created_at": datetime.utcnow(),
        "expires_at": expires_at,
    }
    
    invite_codes_db[code] = code_data
    
    return InviteCodeResponse(
        code=code,
        calendar_id=req.calendar_id,
        calendar_name="내 캘린더",
        permission=req.permission,
        created_by=str(current_user.id),
        created_at=code_data["created_at"],
        expires_at=expires_at,
        is_expired=False,
    )


@router.post(
    "/codes/join",
    response_model=ShareJoinResult,
    summary="초대 코드로 참여",
)
async def join_by_code(
    req: JoinByCodeRequest,
    current_user: User = Depends(get_current_user)
):
    """초대 코드를 통해 캘린더 참여"""
    code_data = invite_codes_db.get(req.code.upper())
    
    if not code_data:
        return ShareJoinResult(success=False, message="유효하지 않은 초대 코드입니다")
    
    if code_data["expires_at"] < datetime.utcnow():
        return ShareJoinResult(success=False, message="만료된 초대 코드입니다")
    
    # TODO: 실제 멤버 추가 로직
    
    return ShareJoinResult(
        success=True,
        message="캘린더에 참여했습니다!",
        calendar_id=code_data["calendar_id"],
        calendar_name=code_data["calendar_name"],
        permission=code_data["permission"],
    )


@router.get(
    "/codes/{code}",
    response_model=InviteCodeResponse,
    summary="초대 코드 정보 조회",
)
async def get_invite_code_info(code: str):
    """초대 코드 정보 조회 (참여 전 미리보기)"""
    code_data = invite_codes_db.get(code.upper())
    
    if not code_data:
        raise HTTPException(status_code=404, detail="유효하지 않은 초대 코드입니다")
    
    is_expired = code_data["expires_at"] < datetime.utcnow()
    
    return InviteCodeResponse(
        code=code_data["code"],
        calendar_id=code_data["calendar_id"],
        calendar_name=code_data["calendar_name"],
        permission=code_data["permission"],
        created_by=code_data["created_by"],
        created_at=code_data["created_at"],
        expires_at=code_data["expires_at"],
        is_expired=is_expired,
    )


# ==================== Calendar Share Info ====================

@router.get(
    "/info/{calendar_id}",
    response_model=CalendarShareInfo,
    summary="캘린더 공유 정보",
)
async def get_calendar_share_info(
    calendar_id: str,
    current_user: User = Depends(get_current_user)
):
    """캘린더의 공유 상태 요약 정보"""
    active_links = sum(
        1 for data in share_links_db.values()
        if data["calendar_id"] == calendar_id and data["status"] == ShareLinkStatus.ACTIVE
    )
    
    return CalendarShareInfo(
        calendar_id=calendar_id,
        calendar_name="내 캘린더",
        owner_name="Grace",
        member_count=5,
        active_links=active_links,
        share_url=f"https://maple.app/c/{calendar_id[:8]}",
    )
