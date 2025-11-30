from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List

from app.core.database import get_db
from app.core.dependencies import get_current_user
from app.crud.crud_calendar import calendar_crud
from app.crud.crud_event import event_crud, comment_crud
from app.models.user import User
from app.schemas.event import (
    EventCreate, EventUpdate, EventResponse,
    CommentCreate, CommentResponse, CommentWithUser
)

router = APIRouter()


@router.post("", response_model=EventResponse)
async def create_event(
    event_in: EventCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """일정 생성 (관리 권한 필요)"""
    # 편집 권한 확인
    await calendar_crud.validate_owner_or_editor(db, event_in.calendarId, current_user.id)
    
    event = await event_crud.create(db, event_in)
    return event


@router.get("/{event_id}", response_model=EventResponse)
async def get_event(
    event_id: str,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """일정 상세 조회"""
    event = await event_crud.get(db, event_id)
    
    if not event:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Event not found"
        )
    
    # 비공개 일정 접근 권한 체크
    if not event.isPublic:
        try:
            await calendar_crud.validate_owner_or_editor(db, event.calendarId, current_user.id)
        except HTTPException:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Access denied"
            )
    
    return event


@router.put("/{event_id}", response_model=EventResponse)
async def update_event(
    event_id: str,
    event_update: EventUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """일정 수정"""
    event = await event_crud.get(db, event_id)
    
    if not event:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Event not found"
        )
    
    # 편집 권한 확인
    await calendar_crud.validate_owner_or_editor(db, event.calendarId, current_user.id)
    
    return await event_crud.update(db, event_id, event_update)


@router.delete("/{event_id}")
async def delete_event(
    event_id: str,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """일정 삭제"""
    event = await event_crud.get(db, event_id)
    
    if not event:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Event not found"
        )
    
    # 편집 권한 확인
    await calendar_crud.validate_owner_or_editor(db, event.calendarId, current_user.id)
    
    await event_crud.delete(db, event_id)
    return {"message": "Event deleted"}


# ===================================
# Event Comments
# ===================================

@router.post("/{event_id}/comments", response_model=CommentResponse)
async def add_comment(
    event_id: str,
    comment_in: CommentCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """코멘트 추가"""
    event = await event_crud.get(db, event_id)
    
    if not event:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Event not found"
        )
    
    comment = await comment_crud.create(
        db, 
        event_id=event_id, 
        user_id=current_user.id, 
        content=comment_in.content
    )
    return comment


@router.get("/{event_id}/comments", response_model=List[CommentWithUser])
async def get_event_comments(
    event_id: str,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """해당 일정 코멘트 목록"""
    event = await event_crud.get(db, event_id)
    
    if not event:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Event not found"
        )
    
    comments = await comment_crud.get_by_event(db, event_id=event_id)
    
    return comments


@router.delete("/comments/{comment_id}")
async def delete_comment(
    comment_id: str,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """코멘트 삭제"""
    await comment_crud.delete(
        db, comment_id=comment_id, user_id=current_user.id
    )
    
    return {"message": "Comment deleted"}
