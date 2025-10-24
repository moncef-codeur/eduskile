# Changelog

Toutes les modifications notables de ce projet seront documentées dans ce fichier.

Le format est basé sur [Keep a Changelog](https://keepachangelog.com/fr/1.0.0/),
et ce projet adhère au [Semantic Versioning](https://semver.org/lang/fr/).

## [2.0.0] - 2025-10-24

### Ajouté
- Architecture complète Vue.js 3 + FastAPI + MySQL
- Système d'authentification JWT
- Gestion des cours et catégories
- Système d'inscription aux cours
- Suivi de progression des leçons
- Système de quiz et évaluations
- Génération de certificats
- Interface d'administration complète
- Support Docker et Docker Compose
- Configuration de déploiement pour Railway et Render
- Guide de déploiement complet
- Sauvegardes automatiques de la base de données
- Configuration Nginx pour la production
- Health checks pour tous les services
- Documentation API avec Swagger/OpenAPI
- Support PayPal pour les paiements
- Système de notifications
- Tableau de bord utilisateur
- Tableau de bord administrateur
- Gestion des utilisateurs et rôles
- Système de recherche de cours
- Filtrage par catégories et niveaux
- Support multilingue (i18n)
- Responsive design avec Tailwind CSS
- Graphiques et statistiques avec Chart.js
- Intégration de démonstrations AR/VR
- Pages d'innovations pédagogiques
- FAQ et pages légales (Privacy, Terms)

### Sécurité
- Hachage des mots de passe avec bcrypt
- Protection CORS configurée
- Headers de sécurité HTTP
- Validation des données avec Pydantic
- Protection contre les injections SQL avec SQLAlchemy
- Rate limiting (à configurer en production)
- HTTPS recommandé pour la production

### Infrastructure
- Docker multi-stage builds
- Docker Compose pour dev et prod
- Configuration Nginx optimisée
- Health checks pour monitoring
- Scripts de sauvegarde automatique
- Makefile pour commandes simplifiées
- CI/CD ready (GitHub Actions à configurer)

## [1.0.0] - 2025-10-22

### Ajouté
- Version initiale du projet
- Structure de base Vue.js
- API FastAPI basique
- Schéma de base de données MySQL

---

## Types de changements

- **Ajouté** pour les nouvelles fonctionnalités.
- **Modifié** pour les changements dans les fonctionnalités existantes.
- **Déprécié** pour les fonctionnalités bientôt supprimées.
- **Supprimé** pour les fonctionnalités supprimées.
- **Corrigé** pour les corrections de bugs.
- **Sécurité** en cas de vulnérabilités.

