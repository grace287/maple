# app/crud/crud_user.py
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from fastapi import HTTPException

from app.models.user import User
from app.models.calendar import Calendar
from app.crud.base import CRUDBase
from app.schemas.user import UserCreate, UserUpdate


class CRUDUser(CRUDBase[User, UserCreate, UserUpdate]):
    async def get_by_email(self, db: AsyncSession, email: str):
        query = await db.execute(select(User).where(User.email == email))
        return query.scalar_one_or_none()

    async def get_by_nickname(self, db: AsyncSession, nickname: str):
        query = await db.execute(select(User).where(User.nickname == nickname))
        return query.scalar_one_or_none()

    async def search_calendars_by_nickname(self, db: AsyncSession, nickname: str, current_user_id: str = None):
        from app.models.subscription import Subscription

        query = await db.execute(
            select(Calendar)
            .join(User, Calendar.ownerId == User.id)
            .where(User.nickname.ilike(f"%{nickname}%"))
            .where(Calendar.isPublic == True)
        )
        calendars = query.scalars().all()

        results = []
        for c in calendars:
            # 구독 여부 확인
            is_subscribed = False
            if current_user_id:
                sub_query = await db.execute(
                    select(Subscription).where(
                        Subscription.calendarId == c.id,
                        Subscription.userId == current_user_id
                    )
                )
                is_subscribed = sub_query.scalar_one_or_none() is not None

            # owner 정보 로드
            owner_query = await db.execute(select(User).where(User.id == c.ownerId))
            owner = owner_query.scalar_one_or_none()

            results.append({
                "calendarId": c.id,
                "calendarName": c.name,
                "ownerNickname": owner.nickname if owner else "Unknown",
                "isSubscribed": is_subscribed
            })

        return results

    async def create_from_supabase(
        self, db: AsyncSession, user_id: str, email: str, nickname: str
    ) -> User:
        """Supabase auth에서 받은 정보로 사용자 생성"""
        user = User(
            id=user_id,
            email=email,
            nickname=nickname
        )
        db.add(user)
        await db.commit()
        await db.refresh(user)
        return user


user_crud = CRUDUser(User)
