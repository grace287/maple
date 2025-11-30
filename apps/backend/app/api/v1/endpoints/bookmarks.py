from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List

from app.core.database import get_db
from app.core.dependencies import get_current_user
from app.crud.crud_event import event_crud
from app.crud.crud_subscription import bookmark_crud
from app.models.user import User
from app.schemas.subscription import BookmarkStatus, BookmarkWithEvent

router = APIRouter()


@router.post("/{event_id}", response_model=BookmarkStatus)
async def add_bookmark(
    event_id: str,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """이벤트 북마크 추가"""
    event = await event_crud.get(db, event_id)
    
    if not event:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Event not found"
        )
    
    await bookmark_crud.add(
        db, user_id=current_user.id, event_id=event_id
    )
    
    return BookmarkStatus(status="bookmarked")


@router.delete("/{event_id}", response_model=BookmarkStatus)
async def remove_bookmark(
    event_id: str,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """북마크 제거"""
    await bookmark_crud.remove(
        db, user_id=current_user.id, event_id=event_id
    )
    
    return BookmarkStatus(status="removed")


@router.get("", response_model=List[BookmarkWithEvent])
async def get_my_bookmarks(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """
    내 북마크 목록 조회 (D-Day 목록)
    사이드바에서 빠르게 조회
    """
    return await bookmark_crud.get_with_dday(db, user_id=current_user.id)
