from datetime import date, timedelta
from typing import Optional
from fastapi import Depends, Header, HTTPException, Query, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.security import decode_access_token
from app.models.models import LearnerProfile, User

bearer_scheme = HTTPBearer(auto_error=False)


def get_current_user(
    credentials: Optional[HTTPAuthorizationCredentials] = Depends(bearer_scheme),
    db: Session = Depends(get_db),
) -> User:
    if not credentials or not credentials.credentials:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication required",
        )
    payload = decode_access_token(credentials.credentials)
    if not payload or "sub" not in payload:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired token",
        )
    user = db.query(User).filter(User.id == int(payload["sub"]), User.is_active == True).first()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User not found or inactive",
        )
    return user


def get_active_profile(
    x_profile_id: Optional[int] = Header(default=None, alias="X-Profile-Id"),
    profile_id: Optional[int] = Query(default=None),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> LearnerProfile:
    target_id = x_profile_id or profile_id
    query = db.query(LearnerProfile).filter(LearnerProfile.user_id == current_user.id)
    if target_id is not None:
        profile = query.filter(LearnerProfile.id == target_id).first()
        if not profile:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Learner profile not found for this account",
            )
        return profile

    profile = query.order_by(LearnerProfile.id.asc()).first()
    if not profile:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="No learner profile found",
        )
    return profile


def touch_profile_activity(db: Session, profile: LearnerProfile) -> None:
    """Update learner daily streak accurately from real practice activity."""
    today = date.today()
    if profile.last_active_date is None:
        profile.streak_days = 1
        profile.last_active_date = today
    elif profile.last_active_date == today:
        if profile.streak_days == 0:
            profile.streak_days = 1
    elif profile.last_active_date == today - timedelta(days=1):
        profile.streak_days += 1
        profile.last_active_date = today
    else:
        profile.streak_days = 1
        profile.last_active_date = today
    db.add(profile)
