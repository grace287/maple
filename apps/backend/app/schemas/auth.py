from pydantic import BaseModel


class TokenVerifyRequest(BaseModel):
    access_token: str


class TokenVerifyResponse(BaseModel):
    id: str
    email: str
    nickname: str
    avatarUrl: str | None = None
    birthday: str | None = None


class MessageResponse(BaseModel):
    message: str


class ErrorResponse(BaseModel):
    detail: str
