from database import Base
from sqlalchemy import Column, Integer, String, ForeignKey

class Users(Base):
  __tablename__ = 'users'

  id = Column(Integer, primary_key=True, index=True)
  username = Column(String, unique=True)
  hashed_password = Column(String)

class Wishes(Base):
  __tablename__ = 'wishes'

  id = Column(Integer, primary_key=True, index=True)
  content = Column(String)
  owner_id = Column(Integer, ForeignKey('users.id'))