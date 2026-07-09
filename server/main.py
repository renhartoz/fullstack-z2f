import os
from fastapi import FastAPI, APIRouter, Depends, HTTPException, Response
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import select
from sqlalchemy.orm import Session
from models import ProductDB, UserDB
from schemas import Product, UserRegis, UserLogin
from database import get_db
from auth import hash_password, verify_password, create_access_token

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

api_router = APIRouter(prefix="/api")

@api_router.get("/product")
def get_product(db:Session = Depends(get_db)):
    query = select(ProductDB)
    result = db.execute(query).scalars().all()
    return result

@api_router.post("/product")
def add_product(product:Product, db:Session = Depends(get_db)):
    new_product = ProductDB(
        name = product.name, 
        price = product.price,
        stock = product.stock,
        category = product.category,
        available = product.available
    )
    
    db.add(new_product)
    db.commit()
    db.refresh(new_product)
    return new_product

@api_router.post("/register")
def register(user:UserRegis, db:Session = Depends(get_db)):
    hashed = hash_password(user.password)
    new_user = UserDB(
        username = user.username,
        password = hashed,
        is_active = user.is_active
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user

@api_router.post("/login")
def login(user:UserLogin, response: Response, db:Session = Depends(get_db)):
    db_user = db.query(UserDB).filter(
        UserDB.username == user.username
    ).first()
    
    if not db_user or not verify_password(user.password, db_user.password):
        raise HTTPException(401, "Salah")
    
    token = create_access_token({"sub": db_user.username})
    response.set_cookie(
        key="access_token",
        value=f"Bearer {token}",
        httponly=True,
        max_age=86400,
        samesite="lax",
        path="/"
    )
    response.set_cookie(
        key="token",
        value=token,
        httponly=True,
        max_age=86400,
        samesite="lax",
        path="/"
    )
    return {"access_token": token, "token_type": "bearer"}

app.include_router(api_router)

CLIENT_DIST = os.path.join(os.path.dirname(__file__), "../client/dist")
if os.path.exists(CLIENT_DIST):
    assets_dir = os.path.join(CLIENT_DIST, "assets")
    if os.path.exists(assets_dir):
        app.mount("/assets", StaticFiles(directory=assets_dir), name="assets")

    @app.get("/{full_path:path}")
    async def serve_spa(full_path: str):
        file_path = os.path.join(CLIENT_DIST, full_path)
        if full_path and os.path.isfile(file_path):
            return FileResponse(file_path)
        return FileResponse(os.path.join(CLIENT_DIST, "index.html"))
