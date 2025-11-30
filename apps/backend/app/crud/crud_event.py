# app/crud/crud_event.py
from fastapi import HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
import uuid

from app.models.event import Event
from app.models.member import CalendarMember
from app.models.comment import EventComment
from app.crud.base import CRUDBase
from app.schemas.event import EventCreate, EventUpdate, CommentCreate


class CRUDEvent(CRUDBase[Event, EventCreate, EventUpdate]):
    async def create_event(self, db: AsyncSession, data: EventCreate, user_id: str):
        q = await db.execute(
            select(CalendarMember).where(
                CalendarMember.calendarId == data.calendarId,
                CalendarMember.userId == user_id
            )
        )
        if not q.scalar_one_or_none():
            raise HTTPException(403, "Permission denied")

        obj = Event(
            id=str(uuid.uuid4()),
            **data.model_dump()
        )
        db.add(obj)
        await db.commit()
        await db.refresh(obj)
        return obj

    async def update_event(self, db: AsyncSession, event_id: str, data: EventUpdate, user_id: str):
        event = await self.get(db, event_id)
        if not event:
            raise HTTPException(404, "Event not found")

        q = await db.execute(
            select(CalendarMember).where(
                CalendarMember.calendarId == event.calendarId,
                CalendarMember.userId == user_id
            )
        )
        if not q.scalar_one_or_none():
            raise HTTPException(403, "Permission denied")

        return await super().update(db, event_id, data)

    async def delete_event(self, db: AsyncSession, event_id: str, user_id: str):
        event = await self.get(db, event_id)
        if not event:
            raise HTTPException(404, "Event not found")

        q = await db.execute(
            select(CalendarMember).where(
                CalendarMember.calendarId == event.calendarId,
                CalendarMember.userId == user_id
            )
        )
        if not q.scalar_one_or_none():
            raise HTTPException(403, "Permission denied")

        await super().delete(db, event_id)
        return {"status": "deleted"}


class CRUDComment:
    async def create(self, db: AsyncSession, event_id: str, user_id: str, data: CommentCreate):
        event = await db.get(Event, event_id)
        if not event:
            raise HTTPException(404, "Event not found")

        comment = EventComment(
            id=str(uuid.uuid4()),
            content=data.content,
            userId=user_id,
            eventId=event_id
        )
        db.add(comment)
        await db.commit()
        await db.refresh(comment)
        return comment

    async def list(self, db: AsyncSession, event_id: str):
        q = await db.execute(
            select(EventComment).where(EventComment.eventId == event_id)
        )
        return q.scalars().all()

    async def delete(self, db: AsyncSession, comment_id: str, user_id: str):
        comment = await db.get(EventComment, comment_id)
        if not comment:
            raise HTTPException(404, "Comment not found")
        if comment.userId != user_id:
            raise HTTPException(403, "Only comment owner can delete")

        await db.delete(comment)
        await db.commit()
        return {"status": "deleted"}


event_crud = CRUDEvent(Event)
comment_crud = CRUDComment()
