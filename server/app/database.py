Text file: database.py
Latest content with line numbers:
1	from sqlalchemy import create_engine
2	from sqlalchemy.ext.declarative import declarative_base
3	from sqlalchemy.orm import sessionmaker
4	import os
5	
6	DATABASE_URL = os.getenv("DATABASE_URL", "mysql+pymysql://eduskile_user:eduskile_pass@db/eduskile_db")
7	
8	engine = create_engine(DATABASE_URL, pool_pre_ping=True, pool_recycle=3600)
9	SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
10	Base = declarative_base()
11	