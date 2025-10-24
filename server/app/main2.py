Text file: main.py
Latest content with line numbers:
1	from fastapi import FastAPI, Depends, HTTPException, status, Request
2	from fastapi.middleware.cors import CORSMiddleware
3	from fastapi.security import OAuth2PasswordBearer
4	from sqlalchemy.orm import Session
5	from datetime import datetime, timedelta
6	from jose import JWTError, jwt
7	from passlib.context import CryptContext
8	import os
9	
10	from database import SessionLocal, engine
11	import models, schemas, crud
12	from typing import List, Optional
13	
14	SECRET_KEY = os.getenv("SECRET_KEY", "eduskile_secret_key")
15	ALGORITHM = "HS256"
16	ACCESS_TOKEN_EXPIRE_MINUTES = int(os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", "60"))
17	
18	models.Base.metadata.create_all(bind=engine)
19	
20	app = FastAPI(title="Eduskile API", description="Plateforme Éducative Innovante - Backend API", version="1.0.0")
21	
22	FRONTEND_ORIGIN = os.getenv("FRONTEND_ORIGIN", "*")
23	app.add_middleware(
24	    CORSMiddleware,
25	    allow_origins=[FRONTEND_ORIGIN] if FRONTEND_ORIGIN != "*" else ["*"],
26	    allow_credentials=True,
27	    allow_methods=["*"],
28	    allow_headers=["*"],
29	)
30	
31	pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
32	oauth2_scheme = OAuth2PasswordBearer(tokenUrl="token")
33	
34	def get_db():
35	    db = SessionLocal()
36	    try:
37	        yield db
38	    finally:
39	        db.close()
40	
41	def verify_password(plain_password, hashed_password):
42	    return pwd_context.verify(plain_password, hashed_password)
43	
44	def get_password_hash(password):
45	    return pwd_context.hash(password)
46	
47	def create_access_token(data: dict, expires_delta: timedelta | None = None):
48	    to_encode = data.copy()
49	    expire = datetime.utcnow() + (expires_delta or timedelta(minutes=15))
50	    to_encode.update({"exp": expire})
51	    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
52	    return encoded_jwt
53	
54	def get_current_user_email(token: str) -> str | None:
55	    try:
56	        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
57	        return payload.get("sub")
58	    except JWTError:
59	        return None
60	
61	@app.get("/")
62	async def root():
63	    return {"message": "Eduskile API - Plateforme Éducative Innovante"}
64	
65	@app.get("/api/health")
66	async def health_check():
67	    return {"status": "healthy", "timestamp": datetime.utcnow().isoformat()}
68	
69	@app.post("/api/auth/register", response_model=schemas.User)
70	def register(user: schemas.UserCreate, db: Session = Depends(get_db)):
71	    if crud.get_user_by_email(db, email=user.email):
72	        raise HTTPException(status_code=400, detail="Email déjà enregistré")
73	    return crud.create_user(db=db, user=user, password_hash=get_password_hash(user.password))
74	
75	@app.post("/api/auth/login")
76	def login(form_data: schemas.UserLogin, db: Session = Depends(get_db)):
77	    user = crud.authenticate_user(db, form_data.email, form_data.password, verify_password)
78	    if not user:
79	        raise HTTPException(
80	            status_code=status.HTTP_401_UNAUTHORIZED,
81	            detail="Email ou mot de passe incorrect",
82	            headers={"WWW-Authenticate": "Bearer"},
83	        )
84	    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
85	    access_token = create_access_token(data={"sub": user.email}, expires_delta=access_token_expires)
86	    return {"access_token": access_token, "token_type": "bearer"}
87	
88	def require_auth(request: Request, db: Session) -> models.User:
89	    auth = request.headers.get("Authorization", "")
90	    token = auth.replace("Bearer ", "")
91	    email = get_current_user_email(token)
92	    if not email:
93	        raise HTTPException(status_code=401, detail="Not authenticated")
94	    user = crud.get_user_by_email(db, email)
95	    if not user:
96	        raise HTTPException(status_code=401, detail="Invalid user")
97	    return user
98	
99	@app.get("/api/formations", response_model=list[schemas.Formation])
100	def get_formations(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
101	    formations = crud.get_formations(db, skip=skip, limit=limit)
102	    for formation in formations:
103	        formation.thumbnail_url = f"/images/formations/formation_{formation.id}.png"
104	    return formations
105	
106	@app.get("/api/formations/{formation_id}", response_model=schemas.Formation)
107	def get_formation(formation_id: int, db: Session = Depends(get_db)):
108	    db_formation = crud.get_formation(db, formation_id)
109	    if db_formation is None:
110	        raise HTTPException(status_code=404, detail="Formation not found")
111	    db_formation.thumbnail_url = f"/images/formations/formation_{db_formation.id}.png"
112	    return db_formation
113	
114	@app.post("/api/formations", response_model=schemas.Formation)
115	def create_formation(formation: schemas.FormationCreate, db: Session = Depends(get_db)):
116	    return crud.create_formation(db=db, formation=formation)
117	
118	@app.get("/api/user/profile")
119	def user_profile(request: Request, db: Session = Depends(get_db)):
120	    user = require_auth(request, db)
121	    return {"id": user.id, "email": user.email, "full_name": user.full_name, "role": user.role}
122	
123	@app.post("/api/enrollments", response_model=schemas.Enrollment)
124	def enroll(enrollment: schemas.EnrollmentCreate, request: Request, db: Session = Depends(get_db)):
125	    user = require_auth(request, db)
126	    enrollment.user_id = user.id
127	    return crud.create_enrollment(db, enrollment)
128	
129	from payment.paypal import create_paypal_payment, execute_paypal_payment
130	
131	@app.post("/api/payment/paypal/create")
132	async def create_payment(order_data: schemas.PaymentCreate):
133	    try:
134	        payment = create_paypal_payment(
135	            amount=order_data.amount,
136	            currency=order_data.currency,
137	            description=order_data.description
138	        )
139	        return {"payment_id": payment.id}
140	    except Exception as e:
141	        raise HTTPException(status_code=400, detail=str(e))
142	
143	@app.post("/api/payment/paypal/execute")
144	async def execute_payment(payment_id: str, payer_id: str):
145	    try:
146	        payment = execute_paypal_payment(payment_id, payer_id)
147	        return {"status": "success", "payment_id": payment.id}
148	    except Exception as e:
149	        raise HTTPException(status_code=400, detail=str(e))
150	
151	if __name__ == "__main__":
152	    import uvicorn
153	    uvicorn.run(app, host="0.0.0.0", port=8000)
154	