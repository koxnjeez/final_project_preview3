from typing import Annotated
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session
from fastapi import APIRouter, Depends, Path, HTTPException
from database import SessionLocal
from starlette import status
from models import Wishes
from .auth import get_current_user

router = APIRouter()

def get_db():
  db = SessionLocal()
  try:
    yield db
  finally:
    db.close()

db_dependency = Annotated[Session, Depends(get_db)]
user_dependency = Annotated[dict, Depends(get_current_user)]

class WishRequest(BaseModel):
  content: str = Field(min_length=1, max_length=200)

@router.get('/', status_code=status.HTTP_200_OK)
async def read_all(db: db_dependency, user: user_dependency):
  if user is None:
    raise HTTPException(status_code=401, detail='Authentication failed')

  return db.query(Wishes).filter(Wishes.owner_id == user.get('id')).all()

# @router.get('/wish/{wish_id}', status_code=status.HTTP_200_OK)
# async def read_wish_content(db: db_dependency, wish_id: int = Path(ge=0)):
#   wish_model = db.query(Wishes).filter(Wishes.id == wish_id).first()
#   if wish_model is None:
#     raise HTTPException(status_code=404, detail='Wish is not found.')

#   return wish_model.content

@router.post('/wish', status_code=status.HTTP_201_CREATED)
async def create_wish(db: db_dependency,
                      user: user_dependency,
                      wish_request: WishRequest):
  if user is None:
    raise HTTPException(status_code=401, detail='Authentication failed')

  wish_model = Wishes(**wish_request.model_dump(), owner_id=user.get('id'))

  db.add(wish_model)
  db.commit()
  db.refresh(wish_model)

  return wish_model

@router.put('/wish/{wish_id}', status_code=status.HTTP_204_NO_CONTENT)
async def update_wish(db: db_dependency,
                      user: user_dependency,
                      wish_request: WishRequest,
                      wish_id: int = Path(ge=0)):
  if user is None:
    raise HTTPException(status_code=401, detail='Authentication failed')

  wish_model = db.query(Wishes).filter(Wishes.owner_id == user.get('id'))\
    .filter(Wishes.id == wish_id).first()
  if wish_model is None:
    raise HTTPException(status_code=404, detail='Wish is not found.')

  wish_model.content = wish_request.content

  db.add(wish_model)
  db.commit()

@router.delete('/wish/{wish_id}', status_code=status.HTTP_204_NO_CONTENT)
async def delete_wish(db: db_dependency,
                      user: user_dependency,
                      wish_id: int = Path(ge=0)):
  if user is None:
    raise HTTPException(status_code=401, detail='Authentication failed')

  wish_model = db.query(Wishes).filter(Wishes.owner_id == user.get('id'))\
    .filter(Wishes.id == wish_id).first()
  if wish_model is None:
    raise HTTPException(status_code=404, detail='Wish is not found.')

  db.delete(wish_model)
  db.commit()

  return wish_model