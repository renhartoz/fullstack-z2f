from sqlalchemy import Column, Integer, String, Float, Boolean
from database import Base, engine

class ProductDB(Base):
    __tablename__ = "Product"
    ID = Column(Integer, primary_key=True)
    name = Column(String)
    price = Column(Float)
    stock = Column(Integer)
    category = Column(String)
    available = Column(Boolean)

class UserDB(Base):
    __tablename__ = "User"
    ID = Column(Integer, primary_key=True)
    username = Column(String, unique=True)
    password = Column(String)
    is_active = Column(Boolean)

Base.metadata.create_all(engine)