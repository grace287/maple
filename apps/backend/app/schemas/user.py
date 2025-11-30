# app/schemas/user.py
from pydantic import BaseModel, EmailStr
from datetime import datetime, date
from typing import Optional


# ===================================
# User Schemas
# ===================================

class UserBase(BaseModel):
    nickname: Optional[str] = None
    name: Optional[str] = None
    birthday: Optional[date] = None
    avatarUrl: Optional[str] = None


class UserCreate(UserBase):
    id: str  # Supabase auth uid
    email: EmailStr
    nickname: str


class UserUpdate(UserBase):
    pass


class UserResponse(UserBase):
    id: str
    email: EmailStr
    createdAt: datetime
    updatedAt: datetime

    model_config = {"from_attributes": True}


class UserPublic(BaseModel):
    """공개 프로필 (검색 결과용)"""
    id: str
    nickname: str
    avatarUrl: Optional[str] = None

    model_config = {"from_attributes": True}
