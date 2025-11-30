from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from jose import JWTError, jwt

from app.core.database import get_db
from app.core.config import settings
from app.crud.crud_user import user_crud
from app.schemas.auth import TokenVerifyRequest, TokenVerifyResponse

router = APIRouter()


@router.post("/verify", response_model=TokenVerifyResponse)
async def verify_token(
    request: TokenVerifyRequest,
    db: AsyncSession = Depends(get_db)
):
    """
    Supabase 액세스 토큰(JWT)을 검증하고 유저 정보를 반환
    """
    try:
        # Supabase JWT 검증
        payload = jwt.decode(
            request.access_token,
            settings.SUPABASE_JWT_SECRET,
            algorithms=["HS256"],
            audience="authenticated"
        )
        
        user_id: str = payload.get("sub")
        email: str = payload.get("email")
        
        if not user_id or not email:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid token payload"
            )
        
        # DB에서 사용자 조회
        user = await user_crud.get(db, user_id)
        
        if not user:
            # 사용자가 없으면 새로 생성 (첫 로그인)
            nickname = email.split("@")[0]  # 기본 닉네임
            user = await user_crud.create_from_supabase(
                db, user_id=user_id, email=email, nickname=nickname
            )
        
        return TokenVerifyResponse(
            id=user.id,
            email=user.email,
            nickname=user.nickname,
            avatarUrl=user.avatarUrl,
            birthday=user.birthday.isoformat() if user.birthday else None
        )
        
    except JWTError as e:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=f"Invalid token: {str(e)}"
        )
