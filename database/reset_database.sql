-- Script de réinitialisation de la base de données Eduskile
-- Étape 1: Supprimer les anciennes bases et utilisateurs

DROP DATABASE IF EXISTS eduskile;
DROP USER IF EXISTS 'eduskile'@'localhost';
DROP USER IF EXISTS 'eduskile'@'127.0.0.1';

-- Étape 2: Créer la nouvelle base de données

CREATE DATABASE eduskile CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Étape 3: Créer les utilisateurs

CREATE USER 'eduskile'@'localhost' IDENTIFIED BY 'Moncefar1985@';
CREATE USER 'eduskile'@'127.0.0.1' IDENTIFIED BY 'Moncefar1985@';

-- Étape 4: Donner les privilèges

GRANT ALL PRIVILEGES ON eduskile.* TO 'eduskile'@'localhost';
GRANT ALL PRIVILEGES ON eduskile.* TO 'eduskile'@'127.0.0.1';

-- Étape 5: Appliquer les changements

FLUSH PRIVILEGES;

-- Vérification

SHOW DATABASES;

