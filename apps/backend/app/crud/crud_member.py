# app/crud/crud_member.py
from fastapi import HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
import uuid

from app.models.member import CalendarMember, CalendarRole
from app.models.calendar import Calendar
from app.schemas.calendar import CalendarMemberCreate


class CRUDMember:
    async def add_member(
        self, db: AsyncSession, calendar_id: str, data: CalendarMemberCreate, owner_id: str
    ):
        calendar = await db.get(Calendar, calendar_id)
        if not calendar:
            raise HTTPException(404, "Calendar not found")
        if calendar.ownerId != owner_id:
            raise HTTPException(403, "Owner only")

        # 이미 멤버인지 확인
        q = await db.execute(
            select(CalendarMember).where(
                CalendarMember.calendarId == calendar_id,
                CalendarMember.userId == data.userId
            )
        )
        if q.scalar_one_or_none():
            raise HTTPException(400, "User is already a member")

        member = CalendarMember(
            id=str(uuid.uuid4()),
            userId=data.userId,
            calendarId=calendar_id,
            role=CalendarRole[data.role.value]
        )
        db.add(member)
        await db.commit()
        await db.refresh(member)
        return member

    async def get_members(self, db: AsyncSession, calendar_id: str):
        query = await db.execute(
            select(CalendarMember).where(CalendarMember.calendarId == calendar_id)
        )
        return query.scalars().all()

    async def remove_member(
        self, db: AsyncSession, calendar_id: str, user_id: str, owner_id: str
    ):
        calendar = await db.get(Calendar, calendar_id)
        if not calendar:
            raise HTTPException(404, "Calendar not found")
        if calendar.ownerId != owner_id:
            raise HTTPException(403, "Owner only")

        # 소유자는 제거 불가
        if user_id == calendar.ownerId:
            raise HTTPException(400, "Cannot remove owner")

        q = await db.execute(
            select(CalendarMember).where(
                CalendarMember.calendarId == calendar_id,
                CalendarMember.userId == user_id
            )
        )
        member = q.scalar_one_or_none()
        if not member:
            raise HTTPException(404, "Member not found")

        await db.delete(member)
        await db.commit()
        return {"status": "removed"}

    async def is_member(self, db: AsyncSession, calendar_id: str, user_id: str) -> bool:
        q = await db.execute(
            select(CalendarMember).where(
                CalendarMember.calendarId == calendar_id,
                CalendarMember.userId == user_id
            )
        )
        return q.scalar_one_or_none() is not None


member_crud = CRUDMember()
