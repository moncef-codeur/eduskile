Text file: models.py
Latest content with line numbers:
1	from sqlalchemy import Boolean, Column, Integer, String, Text, DateTime, ForeignKey, Float, JSON
2	from sqlalchemy.orm import relationship
3	from sqlalchemy.sql import func
4	from database import Base
5	
6	class User(Base):
7	    __tablename__ = "users"
8	    id = Column(Integer, primary_key=True, index=True)
9	    email = Column(String(255), unique=True, index=True, nullable=False)
10	    hashed_password = Column(String(255), nullable=False)
11	    full_name = Column(String(255))
12	    role = Column(String(50), default="student")
13	    is_active = Column(Boolean, default=True)
14	    created_at = Column(DateTime(timezone=True), server_default=func.now())
15	    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
16	    enrollments = relationship("Enrollment", back_populates="user")
17	    payments = relationship("Payment", back_populates="user")
18	
19	class Formation(Base):
20	    __tablename__ = "formations"
21	    id = Column(Integer, primary_key=True, index=True)
22	    title = Column(String(255), nullable=False)
23	    description = Column(Text)
24	    category = Column(String(100))
25	    level = Column(String(50), default="beginner")
26	    price = Column(Float, default=0.0)
27	    duration = Column(Integer)
28	    instructor_id = Column(Integer, ForeignKey("users.id"))
29	    thumbnail_url = Column(String(500))
30	    video_url = Column(String(500))
31	    is_published = Column(Boolean, default=False)
32	    created_at = Column(DateTime(timezone=True), server_default=func.now())
33	    enrollments = relationship("Enrollment", back_populates="formation")
34	    instructor = relationship("User")
35	
36	class Enrollment(Base):
37	    __tablename__ = "enrollments"
38	    id = Column(Integer, primary_key=True, index=True)
39	    user_id = Column(Integer, ForeignKey("users.id"))
40	    formation_id = Column(Integer, ForeignKey("formations.id"))
41	    enrolled_at = Column(DateTime(timezone=True), server_default=func.now())
42	    progress = Column(Float, default=0.0)
43	    completed_at = Column(DateTime(timezone=True))
44	    user = relationship("User", back_populates="enrollments")
45	    formation = relationship("Formation", back_populates="enrollments")
46	
47	class Payment(Base):
48	    __tablename__ = "payments"
49	    id = Column(Integer, primary_key=True, index=True)
50	    user_id = Column(Integer, ForeignKey("users.id"))
51	    amount = Column(Float, nullable=False)
52	    currency = Column(String(3), default="USD")
53	    payment_method = Column(String(50))
54	    payment_status = Column(String(50), default="pending")
55	    payment_id = Column(String(255))
56	    payer_id = Column(String(255))
57	    created_at = Column(DateTime(timezone=True), server_default=func.now())
58	    user = relationship("User", back_populates="payments")
59	
60	class LanguageCourse(Base):
61	    __tablename__ = "language_courses"
62	    id = Column(Integer, primary_key=True, index=True)
63	    language = Column(String(100), nullable=False)
64	    level = Column(String(50))
65	    title = Column(String(255))
66	    description = Column(Text)
67	    exercises = Column(JSON)
68	    xp_reward = Column(Integer, default=10)
69	    created_at = Column(DateTime(timezone=True), server_default=func.now())
70	
71	class UserProgress(Base):
72	    __tablename__ = "user_progress"
73	    id = Column(Integer, primary_key=True, index=True)
74	    user_id = Column(Integer, ForeignKey("users.id"))
75	    course_id = Column(Integer, ForeignKey("language_courses.id"))
76	    xp_earned = Column(Integer, default=0)
77	    current_level = Column(String(50), default="A1")
78	    streak_days = Column(Integer, default=0)
79	    last_activity = Column(DateTime(timezone=True), server_default=func.now())
80	