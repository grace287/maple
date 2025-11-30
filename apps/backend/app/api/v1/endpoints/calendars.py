from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from typing import List

from app.core.database import get_db
from app.core.dependencies import get_current_user
from app.crud.crud_calendar import calendar_crud
from app.crud.crud_member import member_crud
from app.crud.crud_subscription import subscription_crud
from app.models.user import User
from app.models.event import Event
from app.schemas.calendar import (
    CalendarCreate, CalendarUpdate, CalendarResponse, 
    CalendarWithEvents, CalendarMemberCreate, CalendarMemberResponse
)
from app.schemas.event import EventSummary

router = APIRouter()


@router.post("", response_model=CalendarResponse)
async def create_calendar(
    calendar_in: CalendarCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """캘린더 생성"""
    calendar = await calendar_crud.create_with_owner(
        db, data=calendar_in, owner_id=current_user.id
    )
    return calendar


@router.get("/mine", response_model=List[CalendarResponse])
async def get_my_calendars(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """내가 만든 캘린더 목록"""
    return await calendar_crud.get_by_owner(db, owner_id=current_user.id)


@router.get("/subscribed", response_model=List[CalendarResponse])
async def get_subscribed_calendars(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """내가 구독한 캘린더 목록"""
    return await calendar_crud.get_subscribed(db, user_id=current_user.id)


@router.get("/{calendar_id}", response_model=CalendarWithEvents)
async def get_calendar(
    calendar_id: str,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """캘린더 상세 조회 (일정 포함)"""
    calendar = await calendar_crud.get(db, calendar_id)
    
    if not calendar:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Calendar not found"
        )
    
    # 비공개 캘린더 접근 권한 체크
    if not calendar.isPublic:
        has_access = (
            calendar.ownerId == current_user.id or
            await member_crud.is_member(db, calendar_id=calendar_id, user_id=current_user.id) or
            await subscription_crud.is_subscribed(db, user_id=current_user.id, calendar_id=calendar_id)
        )
        if not has_access:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Access denied"
            )
    
    # 이벤트 목록 조회
    events_query = await db.execute(
        select(Event).where(Event.calendarId == calendar_id)
    )
    events = events_query.scalars().all()
    
    event_summaries = [
        EventSummary(
            id=e.id,
            title=e.title,
            startAt=e.startAt,
            endAt=e.endAt
        )
        for e in events
        if e.isPublic or calendar.ownerId == current_user.id
    ]
    
    return CalendarWithEvents(
        id=calendar.id,
        name=calendar.name,
        color=calendar.color,
        isPublic=calendar.isPublic,
        ownerId=calendar.ownerId,
        createdAt=calendar.createdAt,
        updatedAt=calendar.updatedAt,
        events=event_summaries
    )


@router.put("/{calendar_id}", response_model=CalendarResponse)
async def update_calendar(
    calendar_id: str,
    calendar_update: CalendarUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """캘린더 수정 (owner, editor 권한 필요)"""
    await calendar_crud.validate_owner_or_editor(db, calendar_id, current_user.id)
    return await calendar_crud.update(db, calendar_id, calendar_update)


@router.delete("/{calendar_id}")
async def delete_calendar(
    calendar_id: str,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """캘린더 삭제 (owner만)"""
    await calendar_crud.validate_owner(db, calendar_id, current_user.id)
    await calendar_crud.delete(db, calendar_id)
    return {"message": "Calendar deleted"}


# ===================================
# Calendar Members (관리 권한)
# ===================================

@router.post("/{calendar_id}/members", response_model=CalendarMemberResponse)
async def add_calendar_member(
    calendar_id: str,
    member_in: CalendarMemberCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """관리자 멤버 초대"""
    member = await member_crud.add_member(
        db, calendar_id=calendar_id, data=member_in, owner_id=current_user.id
    )
    return member


@router.get("/{calendar_id}/members", response_model=List[CalendarMemberResponse])
async def get_calendar_members(
    calendar_id: str,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """관리자 목록 조회"""
    calendar = await calendar_crud.get(db, calendar_id)
    
    if not calendar:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Calendar not found"
        )
    
    return await member_crud.get_members(db, calendar_id=calendar_id)


@router.delete("/{calendar_id}/members/{user_id}")
async def remove_calendar_member(
    calendar_id: str,
    user_id: str,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """관리 멤버 제거"""
    return await member_crud.remove_member(
        db, calendar_id=calendar_id, user_id=user_id, owner_id=current_user.id
    )
