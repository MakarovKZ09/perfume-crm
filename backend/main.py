from fastapi import FastAPI
from sqlalchemy import create_engine, Column, Integer, String, Float
from sqlalchemy.orm import declarative_base, sessionmaker

DATABASE_URL = "postgresql://crm_admin:crm_password123@postgres_db:5432/perfume_crm_db"
engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

class Product(Base):
    __tablename__ = "products"
    id = Column(Integer, primary_key=True, index=True)
    brand = Column(String)
    name = Column(String)
    stock_ml = Column(Float)
    min_stock_ml = Column(Float, default=10.0)

app = FastAPI()

@app.get("/")
def read_root():
    return {"status": "Backend is running"}
