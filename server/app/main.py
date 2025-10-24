from fastapi import FastAPI, Depends, HTTPException, status, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.orm import Session
from datetime import datetime, timedelta
from jose import JWTError, jwt
from passlib.context import CryptContext
import os
import logging

from database import SessionLocal, engine
import models, schemas, crud

# Configuration du logging
logging.basicConfig(
    level=os.getenv("LOG_LEVEL", "INFO"),
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Configuration JWT
SECRET_KEY = os.getenv("SECRET_KEY")
if not SECRET_KEY or SECRET_KEY == "change_me_super_secret":
    logger.warning("⚠️  SECRET_KEY non configurée ou par défaut ! Générez-en une forte.")
    SECRET_KEY = "eduskile_secret_key_CHANGE_ME"

ALGORITHM = os.getenv("ALGORITHM", "HS256")
ACCESS_TOKEN_EXPIRE_MINUTES = int(os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", "60"))

# Créer les tables
models.Base.metadata.create_all(bind=engine)

# Initialiser FastAPI
app = FastAPI(
    title="Eduskile API",
    description="Plateforme Éducative Innovante - Backend API",
    version="2.0.0",
    docs_url="/api/docs",
    redoc_url="/api/redoc",
    openapi_url="/api/openapi.json"
)

# Configuration CORS sécurisée
FRONTEND_ORIGIN = os.getenv("FRONTEND_ORIGIN", "http://localhost:3000")
logger.info(f"CORS configuré pour : {FRONTEND_ORIGIN}")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[FRONTEND_ORIGIN] if FRONTEND_ORIGIN != "*" else ["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allow_headers=["*"],
)

# Contexte de chiffrement
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="token")

# Dépendance DB
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# Fonctions d'authentification
def verify_password(plain_password, hashed_password):
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password):
    return pwd_context.hash(password)

def create_access_token(data: dict, expires_delta: timedelta | None = None):
    to_encode = data.copy()
    expire = datetime.utcnow() + (expires_delta or timedelta(minutes=15))
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

def get_current_user_email(token: str) -> str | None:
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        return payload.get("sub")
    except JWTError as e:
        logger.error(f"Erreur JWT : {e}")
        return None

def require_auth(request: Request, db: Session) -> models.User:
    """Middleware d'authentification"""
    auth = request.headers.get("Authorization", "")
    if not auth.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Token manquant")
    
    token = auth.replace("Bearer ", "")
    email = get_current_user_email(token)
    
    if not email:
        raise HTTPException(status_code=401, detail="Token invalide ou expiré")
    
    user = crud.get_user_by_email(db, email)
    if not user:
        raise HTTPException(status_code=401, detail="Utilisateur introuvable")
    
    return user

# ========================================
# ROUTES PUBLIQUES
# ========================================

@app.get("/")
async def root():
    """Page d'accueil de l'API"""
    return {
        "message": "Eduskile API - Plateforme Éducative Innovante",
        "version": "2.0.0",
        "status": "operational",
        "docs": "/api/docs"
    }

@app.get("/api/health")
async def health_check():
    """Endpoint de santé pour monitoring"""
    return {
        "status": "healthy",
        "timestamp": datetime.utcnow().isoformat(),
        "version": "2.0.0"
    }

# ========================================
# AUTHENTIFICATION
# ========================================

@app.post("/api/auth/register", response_model=schemas.User)
def register(user: schemas.UserCreate, db: Session = Depends(get_db)):
    """Inscription d'un nouvel utilisateur"""
    try:
        # Vérifier si l'email existe déjà
        if crud.get_user_by_email(db, email=user.email):
            raise HTTPException(status_code=400, detail="Email déjà enregistré")
        
        # Créer l'utilisateur
        new_user = crud.create_user(db=db, user=user, password_hash=get_password_hash(user.password))
        logger.info(f"Nouvel utilisateur créé : {user.email}")
        return new_user
    
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Erreur lors de l'inscription : {e}")
        raise HTTPException(status_code=500, detail="Erreur lors de l'inscription")

@app.post("/api/auth/login")
def login(form_data: schemas.UserLogin, db: Session = Depends(get_db)):
    """Connexion utilisateur"""
    try:
        user = crud.authenticate_user(db, form_data.email, form_data.password, verify_password)
        
        if not user:
            logger.warning(f"Tentative de connexion échouée pour : {form_data.email}")
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Email ou mot de passe incorrect",
                headers={"WWW-Authenticate": "Bearer"},
            )
        
        # Créer le token
        access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
        access_token = create_access_token(
            data={"sub": user.email}, 
            expires_delta=access_token_expires
        )
        
        logger.info(f"Connexion réussie : {user.email}")
        return {
            "access_token": access_token,
            "token_type": "bearer",
            "expires_in": ACCESS_TOKEN_EXPIRE_MINUTES * 60
        }
    
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Erreur lors de la connexion : {e}")
        raise HTTPException(status_code=500, detail="Erreur lors de la connexion")

# ========================================
# PROFIL UTILISATEUR
# ========================================

@app.get("/api/user/profile")
def user_profile(request: Request, db: Session = Depends(get_db)):
    """Récupérer le profil de l'utilisateur connecté"""
    user = require_auth(request, db)
    return {
        "id": user.id,
        "email": user.email,
        "full_name": user.full_name,
        "role": user.role,
        "is_active": user.is_active,
        "created_at": user.created_at
    }

# ========================================
# FORMATIONS
# ========================================

@app.get("/api/formations", response_model=list[schemas.Formation])
def get_formations(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    """Récupérer la liste des formations publiées"""
    try:
        formations = crud.get_formations(db, skip=skip, limit=limit)
        return formations
    except Exception as e:
        logger.error(f"Erreur lors de la récupération des formations : {e}")
        raise HTTPException(status_code=500, detail="Erreur lors de la récupération des formations")

@app.get("/api/formations/{formation_id}", response_model=schemas.Formation)
def get_formation(formation_id: int, db: Session = Depends(get_db)):
    """Récupérer une formation spécifique"""
    formation = crud.get_formation(db, formation_id)
    if not formation:
        raise HTTPException(status_code=404, detail="Formation introuvable")
    return formation

@app.post("/api/formations", response_model=schemas.Formation)
def create_formation(
    formation: schemas.FormationCreate,
    request: Request,
    db: Session = Depends(get_db)
):
    """Créer une nouvelle formation (admin/professeur uniquement)"""
    user = require_auth(request, db)
    
    if user.role not in ["admin", "teacher"]:
        raise HTTPException(status_code=403, detail="Accès refusé")
    
    try:
        new_formation = crud.create_formation(db=db, formation=formation)
        logger.info(f"Formation créée : {new_formation.title} par {user.email}")
        return new_formation
    except Exception as e:
        logger.error(f"Erreur lors de la création de la formation : {e}")
        raise HTTPException(status_code=500, detail="Erreur lors de la création")

# ========================================
# INSCRIPTIONS AUX FORMATIONS
# ========================================

@app.post("/api/enrollments", response_model=schemas.Enrollment)
def enroll(
    enrollment: schemas.EnrollmentCreate,
    request: Request,
    db: Session = Depends(get_db)
):
    """S'inscrire à une formation"""
    user = require_auth(request, db)
    enrollment.user_id = user.id
    
    try:
        new_enrollment = crud.create_enrollment(db, enrollment)
        logger.info(f"Inscription : {user.email} -> Formation {enrollment.formation_id}")
        return new_enrollment
    except Exception as e:
        logger.error(f"Erreur lors de l'inscription : {e}")
        raise HTTPException(status_code=500, detail="Erreur lors de l'inscription")

@app.get("/api/user/enrollments")
def get_user_enrollments(request: Request, db: Session = Depends(get_db)):
    """Récupérer les inscriptions de l'utilisateur"""
    user = require_auth(request, db)
    enrollments = crud.get_user_enrollments(db, user.id)
    return enrollments

# ========================================
# COURS DE LANGUES (NOUVEAU)
# ========================================

@app.get("/api/language-courses", response_model=list[schemas.LanguageCourse])
def get_language_courses(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    """Récupérer la liste des cours de langues"""
    try:
        courses = crud.get_language_courses(db, skip=skip, limit=limit)
        return courses
    except Exception as e:
        logger.error(f"Erreur lors de la récupération des cours : {e}")
        raise HTTPException(status_code=500, detail="Erreur lors de la récupération")

@app.post("/api/language-courses", response_model=schemas.LanguageCourse)
def create_language_course(
    course: schemas.LanguageCourseCreate,
    request: Request,
    db: Session = Depends(get_db)
):
    """Créer un nouveau cours de langue (admin uniquement)"""
    user = require_auth(request, db)
    
    if user.role != "admin":
        raise HTTPException(status_code=403, detail="Accès refusé")
    
    try:
        new_course = crud.create_language_course(db, course)
        logger.info(f"Cours de langue créé : {new_course.title}")
        return new_course
    except Exception as e:
        logger.error(f"Erreur lors de la création du cours : {e}")
        raise HTTPException(status_code=500, detail="Erreur lors de la création")

# ========================================
# PROGRESSION UTILISATEUR (NOUVEAU)
# ========================================

@app.get("/api/user/progress")
def get_user_progress(request: Request, db: Session = Depends(get_db)):
    """Récupérer la progression de l'utilisateur"""
    user = require_auth(request, db)
    
    try:
        progress = db.query(models.UserProgress).filter(
            models.UserProgress.user_id == user.id
        ).all()
        
        return [{
            "course_id": p.course_id,
            "xp_earned": p.xp_earned,
            "current_level": p.current_level,
            "streak_days": p.streak_days,
            "last_activity": p.last_activity
        } for p in progress]
    except Exception as e:
        logger.error(f"Erreur lors de la récupération de la progression : {e}")
        raise HTTPException(status_code=500, detail="Erreur lors de la récupération")

# ========================================
# PAIEMENTS PAYPAL
# ========================================

from payment.paypal import create_paypal_payment, execute_paypal_payment

@app.post("/api/payment/paypal/create")
async def create_payment(order_data: schemas.PaymentCreate):
    """Créer un paiement PayPal"""
    try:
        payment = create_paypal_payment(
            amount=order_data.amount,
            currency=order_data.currency,
            description=order_data.description
        )
        logger.info(f"Paiement créé : {payment.id}")
        return {"payment_id": payment.id, "approval_url": payment.links[1].href}
    except Exception as e:
        logger.error(f"Erreur PayPal : {e}")
        raise HTTPException(status_code=400, detail=str(e))

@app.post("/api/payment/paypal/execute")
async def execute_payment(payment_id: str, payer_id: str):
    """Exécuter un paiement PayPal"""
    try:
        payment = execute_paypal_payment(payment_id, payer_id)
        logger.info(f"Paiement exécuté : {payment.id}")
        return {"status": "success", "payment_id": payment.id}
    except Exception as e:
        logger.error(f"Erreur lors de l'exécution du paiement : {e}")
        raise HTTPException(status_code=400, detail=str(e))

# ========================================
# GÉNÉRATION VIDÉO IA (INTÉGRATION)
# ========================================

try:
    import sys
    sys.path.append('..')
    from ai_services.video_generator import router as video_router
    app.include_router(video_router, tags=["AI Video"])
    logger.info("Module de génération vidéo IA intégré")
except ImportError as e:
    logger.warning(f"Module vidéo IA non disponible : {e}")

# ========================================
# DÉMARRAGE
# ========================================

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        app,
        host="0.0.0.0",
        port=8000,
        log_level=os.getenv("LOG_LEVEL", "info").lower()
    )

