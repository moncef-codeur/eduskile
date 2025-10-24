Text file: init.sql
Latest content with line numbers:
1	CREATE DATABASE IF NOT EXISTS eduskile_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
2	USE eduskile_db;
3	
4	CREATE TABLE IF NOT EXISTS users (
5	    id INT AUTO_INCREMENT PRIMARY KEY,
6	    email VARCHAR(255) UNIQUE NOT NULL,
7	    hashed_password VARCHAR(255) NOT NULL,
8	    full_name VARCHAR(255),
9	    role ENUM('student','teacher','admin','parent') DEFAULT 'student',
10	    is_active BOOLEAN DEFAULT TRUE,
11	    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
12	    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
13	    INDEX idx_email (email),
14	    INDEX idx_role (role)
15	);
16	
17	CREATE TABLE IF NOT EXISTS formations (
18	    id INT AUTO_INCREMENT PRIMARY KEY,
19	    title VARCHAR(255) NOT NULL,
20	    description TEXT,
21	    category VARCHAR(100),
22	    level ENUM('beginner','intermediate','advanced') DEFAULT 'beginner',
23	    price DECIMAL(10,2) DEFAULT 0.00,
24	    duration INT,
25	    instructor_id INT,
26	    thumbnail_url VARCHAR(500),
27	    video_url VARCHAR(500),
28	    is_published BOOLEAN DEFAULT FALSE,
29	    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
30	    FOREIGN KEY (instructor_id) REFERENCES users(id),
31	    INDEX idx_category (category),
32	    INDEX idx_level (level),
33	    INDEX idx_price (price)
34	);
35	
36	CREATE TABLE IF NOT EXISTS enrollments (
37	    id INT AUTO_INCREMENT PRIMARY KEY,
38	    user_id INT NOT NULL,
39	    formation_id INT NOT NULL,
40	    enrolled_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
41	    progress DECIMAL(5,2) DEFAULT 0.00,
42	    completed_at TIMESTAMP NULL,
43	    FOREIGN KEY (user_id) REFERENCES users(id),
44	    FOREIGN KEY (formation_id) REFERENCES formations(id),
45	    UNIQUE KEY unique_enrollment (user_id, formation_id),
46	    INDEX idx_user_id (user_id),
47	    INDEX idx_formation_id (formation_id)
48	);
49	
50	CREATE TABLE IF NOT EXISTS payments (
51	    id INT AUTO_INCREMENT PRIMARY KEY,
52	    user_id INT NOT NULL,
53	    amount DECIMAL(10,2) NOT NULL,
54	    currency VARCHAR(3) DEFAULT 'USD',
55	    payment_method VARCHAR(50),
56	    payment_status ENUM('pending','completed','failed','refunded') DEFAULT 'pending',
57	    payment_id VARCHAR(255),
58	    payer_id VARCHAR(255),
59	    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
60	    FOREIGN KEY (user_id) REFERENCES users(id),
61	    INDEX idx_user_id (user_id),
62	    INDEX idx_payment_status (payment_status)
63	);
64	
65	CREATE TABLE IF NOT EXISTS language_courses (
66	    id INT AUTO_INCREMENT PRIMARY KEY,
67	    language VARCHAR(100) NOT NULL,
68	    level VARCHAR(50) NOT NULL,
69	    title VARCHAR(255) NOT NULL,
70	    description TEXT,
71	    exercises JSON,
72	    xp_reward INT DEFAULT 10,
73	    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
74	    INDEX idx_language (language),
75	    INDEX idx_level (level)
76	);
77	
78	CREATE TABLE IF NOT EXISTS user_progress (
79	    id INT AUTO_INCREMENT PRIMARY KEY,
80	    user_id INT NOT NULL,
81	    course_id INT NOT NULL,
82	    xp_earned INT DEFAULT 0,
83	    current_level VARCHAR(50) DEFAULT 'A1',
84	    streak_days INT DEFAULT 0,
85	    last_activity TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
86	    FOREIGN KEY (user_id) REFERENCES users(id),
87	    FOREIGN KEY (course_id) REFERENCES language_courses(id),
88	    UNIQUE KEY unique_user_course (user_id, course_id),
89	    INDEX idx_user_id (user_id)
90	);
91	
92	INSERT IGNORE INTO users (email, hashed_password, full_name, role) VALUES
93	('admin@eduskile.com', '$2b$12$0vY2oQn1lU7q7Hfp5mQ9buDL3Sgq7f4Hh3X8xB5QfWgQb8VjPzY9i', 'Admin', 'admin'),
94	('teacher@eduskile.com', '$2b$12$0vY2oQn1lU7q7Hfp5mQ9buDL3Sgq7f4Hh3X8xB5QfWgQb8VjPzY9i', 'Prof', 'teacher');
95	
96	INSERT IGNORE INTO formations (title, description, category, level, price, duration, instructor_id, is_published, thumbnail_url)
97	VALUES
98	('Excel Avancé pour les Pros', 'Tableaux croisés, macros, formules complexes.', 'business', 'advanced', 129.99, 25, 2, TRUE, '/thumbnails/excel-advanced.jpg'),
99	('Photoshop Débutant', 'Bases de la retouche et du montage.', 'arts', 'beginner', 89.99, 20, 2, TRUE, '/thumbnails/photoshop-beginner.jpg'),
100	('Python Data Science', 'Pandas, ML, visualisation.', 'technology', 'intermediate', 159.99, 45, 2, TRUE, '/thumbnails/python-data-science.jpg');
101	