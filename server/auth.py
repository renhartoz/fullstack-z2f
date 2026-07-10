import os
import jwt, bcrypt
from dotenv import load_dotenv
from datetime import datetime, timedelta, timezone

load_dotenv()

def hash_password(password:str):
    return bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')

def verify_password(plain:str, hashed:str):
    return bcrypt.checkpw(plain.encode('utf-8'), hashed.encode('utf-8'))

SECRET_KEY = os.getenv("SECRET_JWT")

def create_access_token(data:dict):
    to_encode = data.copy()
    exp = datetime.now(timezone.utc) + timedelta(days=1)
    to_encode.update({"exp": exp})
    return jwt.encode(to_encode, SECRET_KEY, algorithm="HS256")
