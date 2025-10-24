Text file: schemas.py
Latest content with line numbers:
1	from pydantic import BaseModel, EmailStr
2	from datetime import datetime
3	from typing import Optional, Any
4	
5	class UserBase(BaseModel):
6	  email: EmailStr
7	  full_name: Optional[str] = None
8	  role: Optional[str] = "student"
9	
10	class UserCreate(UserBase):
11	  password: str
12	
13	class UserLogin(BaseModel):
14	  email: EmailStr
15	  password: str
16	
17	class User(UserBase):
18	  id: int
19	  is_active: bool = True
20	  created_at: datetime
21	  class Config:
22	    orm_mode = True
23	
24	class FormationBase(BaseModel):
25	  title: str
26	  description: Optional[str] = None
27	  category: Optional[str] = None
28	  level: Optional[str] = "beginner"
29	  price: float = 0.0
30	  duration: Optional[int] = None
31	
32	class FormationCreate(FormationBase):
33	  pass
34	
35	class Formation(FormationBase):
36	  id: int
37	  instructor_id: Optional[int] = None
38	  thumbnail_url: Optional[str] = None
39	  is_published: bool = False
40	  created_at: datetime
41	  class Config:
42	    orm_mode = True
43	
44	class PaymentCreate(BaseModel):
45	  amount: float
46	  currency: str = "USD"
47	  description: str
48	  formation_id: Optional[int] = None
49	
50	class Payment(BaseModel):
51	  id: int
52	  user_id: int
53	  amount: float
54	  currency: str
55	  payment_method: str
56	  payment_status: str
57	  created_at: datetime
58	  class Config:
59	    orm_mode = True
60	
61	class LanguageCourseBase(BaseModel):
62	  language: str
63	  level: str
64	  title: str
65	  description: Optional[str] = None
66	  xp_reward: int = 10
67	
68	class LanguageCourseCreate(LanguageCourseBase):
69	  exercises: Optional[Any] = None
70	
71	class LanguageCourse(LanguageCourseBase):
72	  id: int
73	  created_at: datetime
74	  class Config:
75	    orm_mode = True
76	
77	class EnrollmentBase(BaseModel):
78	  user_id: int | None = None
79	  formation_id: int
80	
81	class EnrollmentCreate(EnrollmentBase):
82	  pass
83	
84	class Enrollment(EnrollmentBase):
85	  id: int
86	  enrolled_at: datetime
87	  progress: float = 0.0
88	  completed_at: Optional[datetime] = None
89	  class Config:
90	    orm_mode = True
91	