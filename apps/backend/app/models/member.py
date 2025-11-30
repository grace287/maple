from sqlalchemy import Column, String, DateTime, ForeignKey, Enum as SQLEnum
from sqlalchemy.orm import relationship
from datetime import datetime
import enum
from app.core.database import Base


class CalendarRole(enum.Enum):
    OWNER = "OWNER"
    EDITOR = "EDITOR"


class CalendarMember(Base):
    __tablename__ = "calendar_members"

    id = Column(String, primary_key=True)
    userId = Column(String, ForeignKey("users.id"), nullable=False)
    calendarId = Column(String, ForeignKey("calendars.id"), nullable=False)
    role = Column(SQLEnum(CalendarRole), default=CalendarRole.EDITOR)
    createdAt = Column(DateTime, default=datetime.utcnow)

    # Relationships
    user = relationship("User", back_populates="memberships")
    calendar = relationship("Calendar", back_populates="members")
