# app/crud/crud_calendar.py
from fastapi import HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
import uuid

from app.models.calendar import Calendar
from app.models.subscription import Subscription
from app.models.member import CalendarMember, CalendarRole
from app.crud.base import CRUDBase
from app.schemas.calendar import CalendarCreate, CalendarUpdate


class CRUDCalendar(CRUDBase[Calendar, CalendarCreate, CalendarUpdate]):
    async def create_with_owner(self, db: AsyncSession, data: CalendarCreate, owner_id: str):
        obj = Calendar(
            id=str(uuid.uuid4()),
            **data.model_dump(),
            ownerId=owner_id
        )
        db.add(obj)
        await db.commit()
        await db.refresh(obj)

        # owner를 관리자 멤버로 자동 등록
        member = CalendarMember(
            id=str(uuid.uuid4()),
            userId=owner_id,
            calendarId=obj.id,
            role=CalendarRole.OWNER
        )
        db.add(member)
        await db.commit()

        return obj

    async def get_by_owner(self, db: AsyncSession, owner_id: str):
        query = await db.execute(
            select(Calendar).where(Calendar.ownerId == owner_id)
        )
        return query.scalars().all()

    async def get_subscribed(self, db: AsyncSession, user_id: str):
        query = await db.execute(
            select(Calendar)
            .join(Subscription, Subscription.calendarId == Calendar.id)
            .where(Subscription.userId == user_id)
        )
        return query.scalars().all()

    async def validate_owner(self, db: AsyncSession, calendar_id: str, user_id: str):
        calendar = await self.get(db, calendar_id)
        if not calendar:
            raise HTTPException(404, "Calendar not found")
        if calendar.ownerId != user_id:
            raise HTTPException(403, "Owner permission required")
        return calendar

    async def validate_owner_or_editor(self, db: AsyncSession, calendar_id: str, user_id: str):
        q = await db.execute(
            select(CalendarMember)
            .where(
                CalendarMember.calendarId == calendar_id,
                CalendarMember.userId == user_id
            )
        )
        member = q.scalar_one_or_none()
        if not member:
            raise HTTPException(403, "No permission")
        return member

    async def has_edit_permission(self, db: AsyncSession, calendar_id: str, user_id: str) -> bool:
        """사용자가 캘린더 편집 권한이 있는지 확인"""
        calendar = await self.get(db, calendar_id)
        if calendar and calendar.ownerId == user_id:
            return True

        q = await db.execute(
            select(CalendarMember).where(
                CalendarMember.calendarId == calendar_id,
                CalendarMember.userId == user_id
            )
        )
        return q.scalar_one_or_none() is not None


calendar_crud = CRUDCalendar(Calendar)
