from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_db
from app.core.dependencies import get_current_user
from app.crud.crud_calendar import calendar_crud
from app.crud.crud_subscription import subscription_crud
from app.models.user import User
from app.schemas.subscription import SubscriptionStatus

router = APIRouter()


@router.post("/{calendar_id}", response_model=SubscriptionStatus)
async def subscribe_calendar(
    calendar_id: str,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """캘린더 구독"""
    await subscription_crud.subscribe(
        db, user_id=current_user.id, calendar_id=calendar_id
    )
    
    return SubscriptionStatus(status="subscribed")


@router.delete("/{calendar_id}", response_model=SubscriptionStatus)
async def unsubscribe_calendar(
    calendar_id: str,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """구독 취소"""
    await subscription_crud.unsubscribe(
        db, user_id=current_user.id, calendar_id=calendar_id
    )
    
    return SubscriptionStatus(status="unsubscribed")
