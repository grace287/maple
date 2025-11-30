# app/crud/crud_subscription.py
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from fastapi import HTTPException
from datetime import datetime
import uuid

from app.models.subscription import Subscription
from app.models.bookmark import Bookmark
from app.models.event import Event
from app.models.calendar import Calendar


class CRUDSubscription:
    async def subscribe(self, db: AsyncSession, calendar_id: str, user_id: str):
        q = await db.execute(
            select(Subscription).where(
                Subscription.calendarId == calendar_id,
                Subscription.userId == user_id
            )
        )
        if q.scalar_one_or_none():
            raise HTTPException(400, "Already subscribed")

        obj = Subscription(
            id=str(uuid.uuid4()),
            calendarId=calendar_id,
            userId=user_id
        )
        db.add(obj)
        await db.commit()
        return {"status": "subscribed"}

    async def unsubscribe(self, db: AsyncSession, calendar_id: str, user_id: str):
        q = await db.execute(
            select(Subscription).where(
                Subscription.calendarId == calendar_id,
                Subscription.userId == user_id
            )
        )
        sub = q.scalar_one_or_none()
        if not sub:
            raise HTTPException(404, "Not subscribed")

        await db.delete(sub)
        await db.commit()
        return {"status": "unsubscribed"}

    async def get_user_subscriptions(self, db: AsyncSession, user_id: str):
        q = await db.execute(
            select(Subscription).where(Subscription.userId == user_id)
        )
        return q.scalars().all()

    async def is_subscribed(self, db: AsyncSession, user_id: str, calendar_id: str) -> bool:
        q = await db.execute(
            select(Subscription).where(
                Subscription.userId == user_id,
                Subscription.calendarId == calendar_id
            )
        )
        return q.scalar_one_or_none() is not None


class CRUDBookmark:
    async def add(self, db: AsyncSession, event_id: str, user_id: str):
        event = await db.get(Event, event_id)
        if not event:
            raise HTTPException(404, "Event not found")

        q = await db.execute(
            select(Bookmark).where(
                Bookmark.userId == user_id,
                Bookmark.eventId == event_id
            )
        )
        if q.scalar_one_or_none():
            raise HTTPException(400, "Already bookmarked")

        obj = Bookmark(
            id=str(uuid.uuid4()),
            eventId=event_id,
            userId=user_id
        )
        db.add(obj)
        await db.commit()
        return {"status": "bookmarked"}

    async def remove(self, db: AsyncSession, event_id: str, user_id: str):
        q = await db.execute(
            select(Bookmark).where(
                Bookmark.userId == user_id,
                Bookmark.eventId == event_id
            )
        )
        bookmark = q.scalar_one_or_none()
        if not bookmark:
            raise HTTPException(404, "Bookmark not found")

        await db.delete(bookmark)
        await db.commit()
        return {"status": "removed"}

    async def list(self, db: AsyncSession, user_id: str):
        q = await db.execute(
            select(Bookmark).where(Bookmark.userId == user_id)
        )
        return q.scalars().all()

    async def get_bookmarks_with_dday(self, db: AsyncSession, user_id: str):
        """D-day 계산 포함 북마크 목록"""
        q = await db.execute(
            select(Bookmark).where(Bookmark.userId == user_id)
        )
        bookmarks = q.scalars().all()
        
        result = []
        for bookmark in bookmarks:
            event = await db.get(Event, bookmark.eventId)
            if not event:
                continue
            
            calendar = await db.get(Calendar, event.calendarId)
            days_until = (event.startAt.date() - datetime.utcnow().date()).days

            result.append({
                "id": bookmark.id,
                "userId": user_id,
                "eventId": event.id,
                "eventTitle": event.title,
                "eventStartAt": event.startAt,
                "eventEndAt": event.endAt,
                "calendarName": calendar.name if calendar else "Unknown",
                "calendarColor": calendar.color if calendar else "#000000",
                "daysUntil": days_until,
                "createdAt": bookmark.createdAt
            })

        # D-day 기준 정렬
        result.sort(key=lambda x: x["eventStartAt"])
        return result


subscription_crud = CRUDSubscription()
bookmark_crud = CRUDBookmark()
