Text file: crud.py
Latest content with line numbers:
1	from sqlalchemy.orm import Session
2	import models, schemas
3	
4	def get_user(db: Session, user_id: int):
5	    return db.query(models.User).filter(models.User.id == user_id).first()
6	
7	def get_user_by_email(db: Session, email: str):
8	    return db.query(models.User).filter(models.User.email == email).first()
9	
10	def get_users(db: Session, skip: int = 0, limit: int = 100):
11	    return db.query(models.User).offset(skip).limit(limit).all()
12	
13	def create_user(db: Session, user: schemas.UserCreate, password_hash: str):
14	    db_user = models.User(email=user.email, hashed_password=password_hash, full_name=user.full_name, role=user.role)
15	    db.add(db_user)
16	    db.commit()
17	    db.refresh(db_user)
18	    return db_user
19	
20	def authenticate_user(db: Session, email: str, password: str, verify_password_func):
21	    user = get_user_by_email(db, email)
22	    if not user:
23	        return False
24	    if not verify_password_func(password, user.hashed_password):
25	        return False
26	    return user
27	
28	def get_formation(db: Session, formation_id: int):
29	    return db.query(models.Formation).filter(models.Formation.id == formation_id).first()
30	
31	def get_formations(db: Session, skip: int = 0, limit: int = 100):
32	    return db.query(models.Formation).filter(models.Formation.is_published == True).offset(skip).limit(limit).all()
33	
34	def create_formation(db: Session, formation: schemas.FormationCreate):
35	    db_formation = models.Formation(**formation.dict())
36	    db.add(db_formation)
37	    db.commit()
38	    db.refresh(db_formation)
39	    return db_formation
40	
41	def create_enrollment(db: Session, enrollment: schemas.EnrollmentCreate):
42	    db_enrollment = models.Enrollment(**enrollment.dict())
43	    db.add(db_enrollment)
44	    db.commit()
45	    db.refresh(db_enrollment)
46	    return db_enrollment
47	
48	def get_user_enrollments(db: Session, user_id: int):
49	    return db.query(models.Enrollment).filter(models.Enrollment.user_id == user_id).all()
50	
51	def get_language_courses(db: Session, skip: int = 0, limit: int = 100):
52	    return db.query(models.LanguageCourse).offset(skip).limit(limit).all()
53	
54	def create_language_course(db: Session, course: schemas.LanguageCourseCreate):
55	    db_course = models.LanguageCourse(**course.dict())
56	    db.add(db_course)
57	    db.commit()
58	    db.refresh(db_course)
59	    return db_course
60	