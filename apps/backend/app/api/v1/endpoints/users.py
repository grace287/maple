from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List

from app.core.database import get_db
from app.core.dependencies import get_current_user
from app.crud.crud_user import user_crud
from app.models.user import User
from app.schemas.user import UserResponse, UserUpdate
from app.schemas.calendar import CalendarSearchResult

router = APIRouter()


@router.get("/me", response_model=UserResponse)
async def get_current_user_profile(
    current_user: User = Depends(get_current_user)
):
    """내 프로필 조회"""
    return current_user


@router.put("/me", response_model=UserResponse)
async def update_current_user_profile(
    user_update: UserUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """내 프로필 업데이트"""
    # 닉네임 중복 체크
    if user_update.nickname:
        existing = await user_crud.get_by_nickname(db, user_update.nickname)
        if existing and existing.id != current_user.id:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Nickname already taken"
            )
    
    updated_user = await user_crud.update(db, current_user.id, user_update)
    return updated_user


@router.get("/search", response_model=List[CalendarSearchResult])
async def search_users_and_calendars(
    nickname: str = Query(..., min_length=1),
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """
    닉네임으로 사용자의 공개 캘린더 검색
    """
    results = await user_crud.search_calendars_by_nickname(
        db, nickname=nickname, current_user_id=current_user.id
    )
    
    return [CalendarSearchResult(**r) for r in results]
