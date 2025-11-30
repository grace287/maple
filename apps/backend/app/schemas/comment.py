# app/schemas/comment.py
from pydantic import BaseModel
from datetime import datetime
from typing import Optional


class CommentCreate(BaseModel):
    content: str


class CommentResponse(BaseModel):
    id: str
    content: str
    eventId: str
    userId: str
    createdAt: datetime

    model_config = {"from_attributes": True}


class CommentWithUser(CommentResponse):
    """작성자 정보 포함"""
    userNickname: str
    userAvatarUrl: Optional[str] = None
