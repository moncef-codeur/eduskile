-- ============================================================================
-- EDUSKILE PLATFORM - DATABASE SCHEMA
-- Version: 1.0
-- Date: 2025-10-22
-- ============================================================================

-- Créer la base de données
CREATE DATABASE IF NOT EXISTS eduskile CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE eduskile;

-- ============================================================================
-- TABLE: users
-- ============================================================================
CREATE TABLE IF NOT EXISTS `users` (
  `id` varchar(64) NOT NULL,
  `name` text,
  `email` varchar(320),
  `password` varchar(255),
  `loginMethod` varchar(64),
  `role` enum('user','admin') NOT NULL DEFAULT 'user',
  `createdAt` timestamp DEFAULT CURRENT_TIMESTAMP,
  `lastSignedIn` timestamp DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- TABLE: categories
-- ============================================================================
CREATE TABLE IF NOT EXISTS `categories` (
  `id` varchar(64) NOT NULL,
  `name` varchar(255) NOT NULL,
  `slug` varchar(255) NOT NULL,
  `description` text,
  `icon` varchar(255),
  `createdAt` timestamp DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `slug` (`slug`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- TABLE: courses
-- ============================================================================
CREATE TABLE IF NOT EXISTS `courses` (
  `id` varchar(64) NOT NULL,
  `code` varchar(64) NOT NULL,
  `title` varchar(500) NOT NULL,
  `description` text,
  `categoryId` varchar(64),
  `thumbnailUrl` varchar(500),
  `level` enum('beginner','intermediate','advanced') DEFAULT 'beginner',
  `language` varchar(10) DEFAULT 'fr',
  `duration` varchar(100),
  `price` varchar(50),
  `isPublished` enum('yes','no') DEFAULT 'no',
  `createdAt` timestamp DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` timestamp DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `code` (`code`),
  KEY `categoryId` (`categoryId`),
  CONSTRAINT `courses_categoryId_fk` FOREIGN KEY (`categoryId`) REFERENCES `categories` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- TABLE: chapters
-- ============================================================================
CREATE TABLE IF NOT EXISTS `chapters` (
  `id` varchar(64) NOT NULL,
  `courseId` varchar(64) NOT NULL,
  `title` varchar(500) NOT NULL,
  `description` text,
  `orderIndex` varchar(10) NOT NULL,
  `createdAt` timestamp DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `courseId` (`courseId`),
  CONSTRAINT `chapters_courseId_fk` FOREIGN KEY (`courseId`) REFERENCES `courses` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- TABLE: lessons
-- ============================================================================
CREATE TABLE IF NOT EXISTS `lessons` (
  `id` varchar(64) NOT NULL,
  `chapterId` varchar(64) NOT NULL,
  `title` varchar(500) NOT NULL,
  `videoUrl` varchar(500),
  `duration` varchar(50),
  `orderIndex` varchar(10) NOT NULL,
  `createdAt` timestamp DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `chapterId` (`chapterId`),
  CONSTRAINT `lessons_chapterId_fk` FOREIGN KEY (`chapterId`) REFERENCES `chapters` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- TABLE: quizzes
-- ============================================================================
CREATE TABLE IF NOT EXISTS `quizzes` (
  `id` varchar(64) NOT NULL,
  `lessonId` varchar(64),
  `courseId` varchar(64),
  `title` varchar(500) NOT NULL,
  `passingScore` varchar(10) DEFAULT '70',
  `createdAt` timestamp DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `lessonId` (`lessonId`),
  KEY `courseId` (`courseId`),
  CONSTRAINT `quizzes_lessonId_fk` FOREIGN KEY (`lessonId`) REFERENCES `lessons` (`id`) ON DELETE CASCADE,
  CONSTRAINT `quizzes_courseId_fk` FOREIGN KEY (`courseId`) REFERENCES `courses` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- TABLE: quizQuestions
-- ============================================================================
CREATE TABLE IF NOT EXISTS `quizQuestions` (
  `id` varchar(64) NOT NULL,
  `quizId` varchar(64) NOT NULL,
  `question` text NOT NULL,
  `options` text NOT NULL,
  `correctAnswer` varchar(10) NOT NULL,
  `orderIndex` varchar(10) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `quizId` (`quizId`),
  CONSTRAINT `quizQuestions_quizId_fk` FOREIGN KEY (`quizId`) REFERENCES `quizzes` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- TABLE: enrollments
-- ============================================================================
CREATE TABLE IF NOT EXISTS `enrollments` (
  `id` varchar(64) NOT NULL,
  `userId` varchar(64) NOT NULL,
  `courseId` varchar(64) NOT NULL,
  `enrolledAt` timestamp DEFAULT CURRENT_TIMESTAMP,
  `completedAt` timestamp NULL,
  `progress` varchar(10) DEFAULT '0',
  PRIMARY KEY (`id`),
  KEY `userId` (`userId`),
  KEY `courseId` (`courseId`),
  CONSTRAINT `enrollments_userId_fk` FOREIGN KEY (`userId`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `enrollments_courseId_fk` FOREIGN KEY (`courseId`) REFERENCES `courses` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- TABLE: lessonProgress
-- ============================================================================
CREATE TABLE IF NOT EXISTS `lessonProgress` (
  `id` varchar(64) NOT NULL,
  `userId` varchar(64) NOT NULL,
  `lessonId` varchar(64) NOT NULL,
  `completed` enum('yes','no') DEFAULT 'no',
  `completedAt` timestamp NULL,
  PRIMARY KEY (`id`),
  KEY `userId` (`userId`),
  KEY `lessonId` (`lessonId`),
  CONSTRAINT `lessonProgress_userId_fk` FOREIGN KEY (`userId`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `lessonProgress_lessonId_fk` FOREIGN KEY (`lessonId`) REFERENCES `lessons` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- TABLE: quizAttempts
-- ============================================================================
CREATE TABLE IF NOT EXISTS `quizAttempts` (
  `id` varchar(64) NOT NULL,
  `userId` varchar(64) NOT NULL,
  `quizId` varchar(64) NOT NULL,
  `score` varchar(10) NOT NULL,
  `passed` enum('yes','no') DEFAULT 'no',
  `attemptedAt` timestamp DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `userId` (`userId`),
  KEY `quizId` (`quizId`),
  CONSTRAINT `quizAttempts_userId_fk` FOREIGN KEY (`userId`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `quizAttempts_quizId_fk` FOREIGN KEY (`quizId`) REFERENCES `quizzes` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- TABLE: certificates
-- ============================================================================
CREATE TABLE IF NOT EXISTS `certificates` (
  `id` varchar(64) NOT NULL,
  `userId` varchar(64) NOT NULL,
  `courseId` varchar(64) NOT NULL,
  `certificateUrl` varchar(500),
  `issuedAt` timestamp DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `userId` (`userId`),
  KEY `courseId` (`courseId`),
  CONSTRAINT `certificates_userId_fk` FOREIGN KEY (`userId`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `certificates_courseId_fk` FOREIGN KEY (`courseId`) REFERENCES `courses` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- DONNÉES INITIALES
-- ============================================================================

-- Créer un utilisateur administrateur par défaut
INSERT INTO `users` (`id`, `name`, `email`, `password`, `role`, `createdAt`, `lastSignedIn`)
VALUES (
  'admin-001',
  'Administrateur',
  'admin@eduskile.com',
  'Admin2025!',
  'admin',
  NOW(),
  NOW()
) ON DUPLICATE KEY UPDATE email='admin@eduskile.com';

-- ============================================================================
-- FIN DU SCHÉMA
-- ============================================================================

