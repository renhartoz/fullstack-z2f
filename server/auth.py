import os
import jwt, bcrypt
from dotenv import load_dotenv
from datetime import datetime, timedelta, timezone

load_dotenv()

def hash_password(password:str):
    return bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')

def verify_password(plain:str, hashed:str):
    return bcrypt.checkpw(plain.encode('utf-8'), hashed.encode('utf-8'))

SECRET_KEY = os.getenv(
    "SECRET_JWT",
    os.getenv("SECRET_KEY", "008865dfba4ecf26bdd9c50674b771d472505e85db7ed2fab29dbe887195e8aa")
)

def create_access_token(data:dict):
    to_encode = data.copy()
    exp = datetime.now(timezone.utc) + timedelta(days=1)
    to_encode.update({"exp": exp})
    return jwt.encode(to_encode, SECRET_KEY, algorithm="HS256")
