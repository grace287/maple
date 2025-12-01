# app/crud/base.py
from typing import Any, Generic, TypeVar, Type
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, update, delete
from pydantic import BaseModel

ModelType = TypeVar("ModelType")
CreateSchema = TypeVar("CreateSchema", bound=BaseModel)
UpdateSchema = TypeVar("UpdateSchema", bound=BaseModel)

class CRUDBase(Generic[ModelType, CreateSchema, UpdateSchema]):
    def __init__(self, model: Type[ModelType]):
        self.model = model

    async def get(self, db: AsyncSession, id: str) -> ModelType:
        result = await db.execute(select(self.model).where(self.model.id == id))
        return result.scalar_one_or_none()

    async def create(self, db: AsyncSession, data: CreateSchema) -> ModelType:
        obj = self.model(**data.model_dump())
        db.add(obj)
        await db.commit()
        await db.refresh(obj)
        return obj

    async def update(self, db: AsyncSession, id: str, data: UpdateSchema) -> ModelType:
        await db.execute(
            update(self.model)
            .where(self.model.id == id)
            .values(**data.model_dump(exclude_unset=True))
        )
        await db.commit()
        return await self.get(db, id)

    async def delete(self, db: AsyncSession, id: str) -> None:
        await db.execute(delete(self.model).where(self.model.id == id))
        await db.commit()
