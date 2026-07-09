from pydantic import BaseModel

class Product(BaseModel):
    name: str
    price: float = 0.00
    stock: int = 0
    category: str
    available: bool = False

class UserRegis(BaseModel):
    username: str
    password: str
    is_active: bool = True

class UserLogin(BaseModel):
    username: str
    password: str
