# app/schemas/subscription.py
from pydantic import BaseModel
from datetime import datetime


# ===================================
# Subscription Schemas
# ===================================

class SubscriptionCreate(BaseModel):
    calendarId: str


class SubscriptionResponse(BaseModel):
    id: str
    userId: str
    calendarId: str
    createdAt: datetime

    model_config = {"from_attributes": True}


class SubscriptionStatus(BaseModel):
    status: str  # "subscribed" | "unsubscribed"


# Re-export bookmark schemas for backwards compat
from .bookmark import BookmarkResponse, BookmarkWithEvent, BookmarkStatus

__all__ = [
    "SubscriptionCreate",
    "SubscriptionResponse", 
    "SubscriptionStatus",
    "BookmarkResponse",
    "BookmarkWithEvent",
    "BookmarkStatus",
]
