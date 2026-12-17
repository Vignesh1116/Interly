from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.api.deps import get_current_user
from app.core.database import get_db
from app.core.security import create_access_token, hash_password, verify_password
from app.models.models import LearnerProfile, User
from app.schemas.schemas import (
    ProfileCreate,
    ProfileOut,
    ProfileUpdate,
    TokenResponse,
    UserLogin,
    UserOut,
    UserRegister,
)
from app.seed.seeder import initialize_profile_defaults

router = APIRouter(prefix="/api", tags=["Auth & Profiles"])


@router.post("/auth/register", response_model=TokenResponse, status_code=status.HTTP_201_CREATED)
def register(payload: UserRegister, db: Session = Depends(get_db)):
    existing = db.query(User).filter(User.email == payload.email.lower()).first()
    if existing:
        raise HTTPException(status_code=409, detail="An account with this email already exists")

    user = User(
        email=payload.email.lower(),
        full_name=payload.full_name.strip(),
        hashed_password=hash_password(payload.password),
        is_active=True,
    )
    db.add(user)
    db.flush()

    me_prof = LearnerProfile(
        user_id=user.id,
        name=f"{payload.full_name.split()[0]} (Me)",
        role_label="Me",
        avatar_color="#1D4ED8",
        target_roles=["Voice Process", "Customer Support", "AR Caller"],
    )
    friend_prof = LearnerProfile(
        user_id=user.id,
        name="Santhosh",
        role_label="My Friend",
        avatar_color="#0EA5A4",
        target_roles=["Non-Voice Process", "Email & Chat Support", "Technical Support"],
    )
    db.add(me_prof)
    db.add(friend_prof)
    db.flush()
    initialize_profile_defaults(db, me_prof)
    initialize_profile_defaults(db, friend_prof)
    db.commit()

    token = create_access_token(subject=str(user.id))
    return TokenResponse(access_token=token)


@router.post("/auth/login", response_model=TokenResponse)
def login(payload: UserLogin, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == payload.email.lower()).first()
    if not user or not verify_password(payload.password, user.hashed_password):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    token = create_access_token(subject=str(user.id))
    return TokenResponse(access_token=token)


@router.post("/auth/demo-login", response_model=TokenResponse)
def demo_login(db: Session = Depends(get_db)):
    """Sign into the pre-seeded dual-learner workspace (Me & My Friend)."""
    user = db.query(User).filter(User.email == "learners@jobready.pro").first()
    if not user:
        raise HTTPException(status_code=404, detail="Demo workspace not seeded")
    token = create_access_token(subject=str(user.id))
    return TokenResponse(access_token=token)


@router.get("/auth/me", response_model=UserOut)
def get_me(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    profiles = (
        db.query(LearnerProfile)
        .filter(LearnerProfile.user_id == current_user.id)
        .order_by(LearnerProfile.id.asc())
        .all()
    )
    return UserOut(
        id=current_user.id,
        email=current_user.email,
        full_name=current_user.full_name,
        profiles=[ProfileOut.model_validate(p) for p in profiles],
    )


@router.get("/profiles", response_model=List[ProfileOut])
def list_profiles(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    return (
        db.query(LearnerProfile)
        .filter(LearnerProfile.user_id == current_user.id)
        .order_by(LearnerProfile.id.asc())
        .all()
    )


@router.post("/profiles", response_model=ProfileOut, status_code=status.HTTP_201_CREATED)
def create_profile(
    payload: ProfileCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    profile = LearnerProfile(
        user_id=current_user.id,
        name=payload.name.strip(),
        role_label=payload.role_label.strip(),
        avatar_color=payload.avatar_color,
        bio=payload.bio,
        personal_intro=payload.personal_intro,
        education=payload.education,
        hometown=payload.hometown,
        target_roles=payload.target_roles,
        weekly_walkin_slots=payload.weekly_walkin_slots,
        daily_goal_minutes=payload.daily_goal_minutes,
    )
    db.add(profile)
    db.flush()
    initialize_profile_defaults(db, profile)
    db.commit()
    db.refresh(profile)
    return profile


@router.put("/profiles/{profile_id}", response_model=ProfileOut)
def update_profile(
    profile_id: int,
    payload: ProfileUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    profile = (
        db.query(LearnerProfile)
        .filter(LearnerProfile.id == profile_id, LearnerProfile.user_id == current_user.id)
        .first()
    )
    if not profile:
        raise HTTPException(status_code=404, detail="Learner profile not found")

    for field, value in payload.model_dump(exclude_unset=True).items():
        setattr(profile, field, value)
    db.add(profile)
    db.commit()
    db.refresh(profile)
    return profile
