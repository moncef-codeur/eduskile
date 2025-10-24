# Eduskile - Plateforme E-Learning Innovante

## 📋 Description

**Eduskile** est une plateforme d'apprentissage en ligne moderne et innovante qui offre une expérience d'apprentissage interactive et personnalisée. La plateforme combine des technologies de pointe pour créer un environnement d'apprentissage engageant et efficace.

## 🏗️ Architecture

Le projet est structuré en trois composants principaux :

- **Frontend** : Application Vue.js 3 avec Vite, Tailwind CSS et Pinia
- **Backend** : API REST FastAPI avec authentification JWT
- **Database** : MySQL 8.0 avec schéma relationnel complet

## 🚀 Technologies Utilisées

### Frontend
- Vue.js 3
- Vite
- Vue Router
- Pinia (State Management)
- Tailwind CSS
- Axios
- Chart.js
- PayPal Integration

### Backend
- FastAPI
- SQLAlchemy
- PyMySQL
- JWT Authentication
- Pydantic
- Uvicorn

### Infrastructure
- Docker & Docker Compose
- Nginx
- MySQL 8.0

## 📦 Prérequis

- Docker 20.10+
- Docker Compose 2.0+
- Node.js 20+ (pour développement local)
- Python 3.11+ (pour développement local)

## 🛠️ Installation

### 1. Cloner le projet

```bash
git clone <repository-url>
cd eduskile
```

### 2. Configuration des variables d'environnement

Copiez le fichier `.env.example` et créez un fichier `.env` :

```bash
cp .env.example .env
```

Modifiez les valeurs dans `.env` selon vos besoins :

```env
# Database
DB_HOST=db
DB_PORT=3306
DB_NAME=eduskile
DB_USER=eduskile_user
DB_PASSWORD=VotreMotDePasseSecurise123!

# Backend
SECRET_KEY=VotreCleSecrete32CaracteresMinimum!
FRONTEND_ORIGIN=http://localhost:3000

# PayPal (optionnel)
PAYPAL_CLIENT_ID=votre_client_id
PAYPAL_CLIENT_SECRET=votre_client_secret
```

### 3. Démarrage avec Docker (Recommandé)

#### Développement

```bash
docker-compose up -d --build
```

Les services seront accessibles sur :
- Frontend : http://localhost:3000
- Backend API : http://localhost:8000
- API Documentation : http://localhost:8000/api/docs

#### Production

```bash
docker-compose -f docker-compose.prod.yml up -d --build
```

L'application sera accessible sur :
- Frontend : http://localhost

### 4. Installation locale (sans Docker)

#### Backend

```bash
cd server
python -m venv venv
source venv/bin/activate  # Sur Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

#### Frontend

```bash
cd client
npm install
npm run dev
```

## 📊 Base de données

### Initialisation

La base de données est automatiquement initialisée au premier démarrage avec Docker. Le schéma complet se trouve dans `database/database-schema.sql`.

### Tables principales

- `users` : Utilisateurs et administrateurs
- `categories` : Catégories de cours
- `courses` : Cours disponibles
- `chapters` : Chapitres des cours
- `lessons` : Leçons individuelles
- `quizzes` : Quiz d'évaluation
- `enrollments` : Inscriptions aux cours
- `certificates` : Certificats de réussite

### Compte administrateur par défaut

```
Email: admin@eduskile.com
Mot de passe: Admin2025!
```

⚠️ **Important** : Changez ce mot de passe immédiatement en production !

## 🔐 Sécurité

### Bonnes pratiques implémentées

1. **Authentification JWT** avec tokens sécurisés
2. **Hachage des mots de passe** avec bcrypt
3. **CORS configuré** pour limiter les origines autorisées
4. **Headers de sécurité** dans Nginx
5. **Variables d'environnement** pour les secrets
6. **Validation des données** avec Pydantic

### Configuration de production

Avant de déployer en production :

1. Générez une clé secrète forte :
```bash
python -c "import secrets; print(secrets.token_urlsafe(32))"
```

2. Configurez HTTPS avec Let's Encrypt
3. Activez le rate limiting dans Nginx
4. Configurez les sauvegardes automatiques de la base de données
5. Activez les logs centralisés

## 📚 Documentation API

La documentation interactive de l'API est disponible à :
- Swagger UI : http://localhost:8000/api/docs
- ReDoc : http://localhost:8000/api/redoc

## 🧪 Tests

### Backend

```bash
cd server
pytest
```

### Frontend

```bash
cd client
npm run test
```

## 📈 Monitoring

### Logs

Consulter les logs des conteneurs :

```bash
# Tous les services
docker-compose logs -f

# Service spécifique
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f db
```

### Health Checks

Les health checks sont configurés pour tous les services :
- Backend : http://localhost:8000/api/health
- Frontend : http://localhost:3000
- Database : Vérification MySQL interne

## 🚢 Déploiement

### Déploiement sur VPS

1. Installez Docker et Docker Compose sur votre serveur
2. Clonez le projet
3. Configurez les variables d'environnement
4. Configurez un nom de domaine et SSL
5. Lancez avec `docker-compose.prod.yml`

### Déploiement sur cloud

Le projet peut être déployé sur :
- **AWS** : ECS, RDS, CloudFront
- **Google Cloud** : Cloud Run, Cloud SQL
- **Azure** : App Service, Azure Database
- **DigitalOcean** : App Platform, Managed Database

## 🔄 Sauvegarde et Restauration

### Sauvegarde de la base de données

```bash
docker exec eduskile_db_prod mysqldump -u root -p${DB_ROOT_PASSWORD} eduskile > backup_$(date +%Y%m%d).sql
```

### Restauration

```bash
docker exec -i eduskile_db_prod mysql -u root -p${DB_ROOT_PASSWORD} eduskile < backup_20250124.sql
```

## 🤝 Contribution

Les contributions sont les bienvenues ! Pour contribuer :

1. Forkez le projet
2. Créez une branche (`git checkout -b feature/AmazingFeature`)
3. Committez vos changements (`git commit -m 'Add some AmazingFeature'`)
4. Poussez vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrez une Pull Request

## 📝 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 📞 Support

Pour toute question ou problème :
- Email : support@eduskile.com
- Documentation : https://docs.eduskile.com
- Issues : https://github.com/votre-repo/eduskile/issues

## 🎯 Roadmap

- [ ] Intégration de l'IA pour l'apprentissage adaptatif
- [ ] Application mobile (iOS/Android)
- [ ] Système de gamification avancé
- [ ] Laboratoires virtuels interactifs
- [ ] Certificats blockchain
- [ ] Intégration de la réalité virtuelle (VR)

## 👥 Équipe

Développé avec ❤️ par l'équipe Eduskile

---

**Version** : 2.0.0  
**Dernière mise à jour** : Octobre 2025

