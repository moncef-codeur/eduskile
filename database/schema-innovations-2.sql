-- ============================================
-- AI ADAPTIVE LEARNING SYSTEM
-- ============================================

-- Profils d'apprentissage des utilisateurs
CREATE TABLE IF NOT EXISTS learningProfiles (
  userId VARCHAR(64) PRIMARY KEY,
  learningStyle VARCHAR(50) NOT NULL, -- 'visual', 'auditory', 'kinesthetic', 'reading'
  pace VARCHAR(50) NOT NULL, -- 'slow', 'medium', 'fast'
  difficultyPreference VARCHAR(50) NOT NULL, -- 'easy', 'medium', 'hard', 'adaptive'
  preferredTimeOfDay VARCHAR(50), -- 'morning', 'afternoon', 'evening', 'night'
  averageSessionDuration INT DEFAULT 30, -- minutes
  strengths TEXT, -- JSON array of topics
  weaknesses TEXT, -- JSON array of topics
  goals TEXT, -- JSON array of learning goals
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE
);

-- Recommandations de cours personnalisées
CREATE TABLE IF NOT EXISTS courseRecommendations (
  id VARCHAR(64) PRIMARY KEY,
  userId VARCHAR(64) NOT NULL,
  courseId VARCHAR(64) NOT NULL,
  score DECIMAL(5,2) NOT NULL, -- 0-100 score de pertinence
  reason TEXT, -- Raison de la recommandation
  status VARCHAR(20) DEFAULT 'pending', -- 'pending', 'accepted', 'rejected', 'completed'
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (courseId) REFERENCES courses(id) ON DELETE CASCADE
);

-- Parcours adaptatifs générés par IA
CREATE TABLE IF NOT EXISTS adaptivePaths (
  id VARCHAR(64) PRIMARY KEY,
  userId VARCHAR(64) NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  targetSkill VARCHAR(255) NOT NULL,
  estimatedDuration INT, -- en heures
  difficulty VARCHAR(20),
  courses TEXT NOT NULL, -- JSON array of course IDs
  progress VARCHAR(10) DEFAULT '0',
  isActive ENUM('yes', 'no') DEFAULT 'yes',
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  completedAt TIMESTAMP NULL,
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE
);

-- Analyse de performance par sujet
CREATE TABLE IF NOT EXISTS topicPerformance (
  id VARCHAR(64) PRIMARY KEY,
  userId VARCHAR(64) NOT NULL,
  topic VARCHAR(255) NOT NULL,
  masteryLevel VARCHAR(10) NOT NULL, -- 0-100
  questionsAnswered INT DEFAULT 0,
  correctAnswers INT DEFAULT 0,
  averageTime INT, -- temps moyen en secondes
  lastPracticed TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE
);


-- ============================================
-- PEER LEARNING & MENTORSHIP SYSTEM
-- ============================================

-- Profils de mentors
CREATE TABLE IF NOT EXISTS mentors (
  id VARCHAR(64) PRIMARY KEY,
  userId VARCHAR(64) NOT NULL UNIQUE,
  bio TEXT,
  expertise TEXT NOT NULL, -- JSON array of skills/topics
  yearsOfExperience INT,
  rating DECIMAL(3,2) DEFAULT 0.00, -- 0-5.00
  totalSessions INT DEFAULT 0,
  availability TEXT, -- JSON schedule
  hourlyRate VARCHAR(50), -- 'free' or amount
  languages TEXT, -- JSON array
  isActive ENUM('yes', 'no') DEFAULT 'yes',
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE
);

-- Sessions de mentorat
CREATE TABLE IF NOT EXISTS mentoringSessions (
  id VARCHAR(64) PRIMARY KEY,
  mentorId VARCHAR(64) NOT NULL,
  menteeId VARCHAR(64) NOT NULL,
  topic VARCHAR(255) NOT NULL,
  description TEXT,
  scheduledAt TIMESTAMP NOT NULL,
  duration INT NOT NULL, -- minutes
  status VARCHAR(20) DEFAULT 'scheduled', -- 'scheduled', 'completed', 'cancelled'
  meetingUrl VARCHAR(500),
  notes TEXT,
  rating VARCHAR(10), -- 1-5 rating from mentee
  feedback TEXT,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (mentorId) REFERENCES mentors(id) ON DELETE CASCADE,
  FOREIGN KEY (menteeId) REFERENCES users(id) ON DELETE CASCADE
);

-- Groupes d'étude
CREATE TABLE IF NOT EXISTS studyGroups (
  id VARCHAR(64) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  courseId VARCHAR(64),
  topic VARCHAR(255),
  creatorId VARCHAR(64) NOT NULL,
  maxMembers INT DEFAULT 10,
  currentMembers INT DEFAULT 1,
  isPrivate ENUM('yes', 'no') DEFAULT 'no',
  meetingSchedule TEXT, -- JSON schedule
  chatRoomId VARCHAR(64),
  isActive ENUM('yes', 'no') DEFAULT 'yes',
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (courseId) REFERENCES courses(id) ON DELETE SET NULL,
  FOREIGN KEY (creatorId) REFERENCES users(id) ON DELETE CASCADE
);

-- Membres des groupes d'étude
CREATE TABLE IF NOT EXISTS studyGroupMembers (
  id VARCHAR(64) PRIMARY KEY,
  groupId VARCHAR(64) NOT NULL,
  userId VARCHAR(64) NOT NULL,
  role VARCHAR(20) DEFAULT 'member', -- 'admin', 'member'
  joinedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (groupId) REFERENCES studyGroups(id) ON DELETE CASCADE,
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE,
  UNIQUE KEY unique_group_member (groupId, userId)
);

-- Forum de questions/réponses
CREATE TABLE IF NOT EXISTS forumQuestions (
  id VARCHAR(64) PRIMARY KEY,
  userId VARCHAR(64) NOT NULL,
  courseId VARCHAR(64),
  title VARCHAR(500) NOT NULL,
  content TEXT NOT NULL,
  tags TEXT, -- JSON array
  views INT DEFAULT 0,
  upvotes INT DEFAULT 0,
  answerCount INT DEFAULT 0,
  isSolved ENUM('yes', 'no') DEFAULT 'no',
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (courseId) REFERENCES courses(id) ON DELETE SET NULL
);

-- Réponses du forum
CREATE TABLE IF NOT EXISTS forumAnswers (
  id VARCHAR(64) PRIMARY KEY,
  questionId VARCHAR(64) NOT NULL,
  userId VARCHAR(64) NOT NULL,
  content TEXT NOT NULL,
  upvotes INT DEFAULT 0,
  isAccepted ENUM('yes', 'no') DEFAULT 'no',
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (questionId) REFERENCES forumQuestions(id) ON DELETE CASCADE,
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE
);


-- ============================================
-- CAREER SERVICES SYSTEM
-- ============================================

-- CVs des utilisateurs
CREATE TABLE IF NOT EXISTS userResumes (
  id VARCHAR(64) PRIMARY KEY,
  userId VARCHAR(64) NOT NULL UNIQUE,
  title VARCHAR(255),
  summary TEXT,
  skills TEXT, -- JSON array
  experience TEXT, -- JSON array of work experiences
  education TEXT, -- JSON array of education
  certifications TEXT, -- JSON array from Eduskile
  languages TEXT, -- JSON array
  projects TEXT, -- JSON array
  fileUrl VARCHAR(500), -- PDF/DOCX URL
  isPublic ENUM('yes', 'no') DEFAULT 'no',
  aiScore VARCHAR(10), -- 0-100 AI-generated score
  aiSuggestions TEXT, -- JSON array of improvements
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE
);

-- Offres d'emploi
CREATE TABLE IF NOT EXISTS jobOffers (
  id VARCHAR(64) PRIMARY KEY,
  companyName VARCHAR(255) NOT NULL,
  companyLogo VARCHAR(500),
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  location VARCHAR(255),
  type VARCHAR(50), -- 'full-time', 'part-time', 'contract', 'internship'
  remote ENUM('yes', 'no', 'hybrid') DEFAULT 'no',
  salary VARCHAR(100),
  requiredSkills TEXT, -- JSON array
  experienceLevel VARCHAR(50), -- 'entry', 'mid', 'senior'
  applicationUrl VARCHAR(500),
  contactEmail VARCHAR(320),
  postedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  expiresAt TIMESTAMP,
  isActive ENUM('yes', 'no') DEFAULT 'yes'
);

-- Candidatures
CREATE TABLE IF NOT EXISTS jobApplications (
  id VARCHAR(64) PRIMARY KEY,
  userId VARCHAR(64) NOT NULL,
  jobId VARCHAR(64) NOT NULL,
  resumeId VARCHAR(64),
  coverLetter TEXT,
  status VARCHAR(20) DEFAULT 'pending', -- 'pending', 'reviewing', 'interview', 'rejected', 'accepted'
  appliedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (jobId) REFERENCES jobOffers(id) ON DELETE CASCADE,
  FOREIGN KEY (resumeId) REFERENCES userResumes(id) ON DELETE SET NULL
);

-- Préparation aux entretiens
CREATE TABLE IF NOT EXISTS interviewPrep (
  id VARCHAR(64) PRIMARY KEY,
  userId VARCHAR(64) NOT NULL,
  jobRole VARCHAR(255) NOT NULL,
  company VARCHAR(255),
  interviewType VARCHAR(50), -- 'technical', 'behavioral', 'case-study'
  questions TEXT NOT NULL, -- JSON array of questions
  userAnswers TEXT, -- JSON array of answers
  aiAnalysis TEXT, -- JSON feedback from AI
  score VARCHAR(10), -- 0-100
  completedAt TIMESTAMP,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE
);

-- Matching emploi-candidat
CREATE TABLE IF NOT EXISTS jobMatches (
  id VARCHAR(64) PRIMARY KEY,
  userId VARCHAR(64) NOT NULL,
  jobId VARCHAR(64) NOT NULL,
  matchScore VARCHAR(10) NOT NULL, -- 0-100
  matchReasons TEXT, -- JSON array of reasons
  status VARCHAR(20) DEFAULT 'suggested', -- 'suggested', 'viewed', 'applied', 'dismissed'
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (jobId) REFERENCES jobOffers(id) ON DELETE CASCADE
);

