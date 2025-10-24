# Guide de Déploiement Eduskile

Ce guide présente plusieurs options pour déployer Eduskile de manière permanente.

## 📋 Table des matières

1. [Option 1 : Railway (Recommandé pour débuter)](#option-1--railway)
2. [Option 2 : Render](#option-2--render)
3. [Option 3 : VPS (Solution permanente)](#option-3--vps)
4. [Option 4 : Docker sur serveur dédié](#option-4--docker-sur-serveur-dédié)

---

## Option 1 : Railway

**Avantages** : Déploiement facile, support Docker natif, base de données MySQL incluse  
**Limitations** : Plan gratuit limité à 500 heures/mois, puis payant

### Étapes de déploiement

1. **Créer un compte sur Railway**
   - Allez sur https://railway.app
   - Connectez-vous avec GitHub

2. **Créer un nouveau projet**
   - Cliquez sur "New Project"
   - Sélectionnez "Deploy from GitHub repo"
   - Choisissez le dépôt `moncef-codeur/eduskile`

3. **Ajouter une base de données MySQL**
   - Dans votre projet, cliquez sur "+ New"
   - Sélectionnez "Database" → "MySQL"
   - Railway créera automatiquement une instance MySQL

4. **Configurer les variables d'environnement**
   
   Pour le **Backend** :
   ```
   DB_HOST=${{MySQL.MYSQL_HOST}}
   DB_PORT=${{MySQL.MYSQL_PORT}}
   DB_NAME=${{MySQL.MYSQL_DATABASE}}
   DB_USER=${{MySQL.MYSQL_USER}}
   DB_PASSWORD=${{MySQL.MYSQL_PASSWORD}}
   SECRET_KEY=<générer-une-clé-secrète-forte>
   FRONTEND_ORIGIN=${{Frontend.RAILWAY_PUBLIC_DOMAIN}}
   ```

   Pour le **Frontend** :
   ```
   VITE_API_BASE=${{Backend.RAILWAY_PUBLIC_DOMAIN}}
   ```

5. **Déployer**
   - Railway déploiera automatiquement votre application
   - Vous obtiendrez une URL publique pour votre application

### Coût estimé
- **Gratuit** : 500 heures/mois (~20 jours)
- **Payant** : ~$5-10/mois pour usage continu

---

## Option 2 : Render

**Avantages** : Plan gratuit permanent, facile à utiliser  
**Limitations** : Services gratuits s'arrêtent après 15 min d'inactivité, redémarrage lent

### Étapes de déploiement

1. **Créer un compte sur Render**
   - Allez sur https://render.com
   - Connectez-vous avec GitHub

2. **Déployer la base de données**
   - Créez un nouveau "PostgreSQL" (MySQL n'est pas disponible en gratuit)
   - **Alternative** : Utilisez un service MySQL externe gratuit comme :
     - **PlanetScale** (https://planetscale.com) - 5 GB gratuit
     - **Aiven** (https://aiven.io) - Plan gratuit disponible

3. **Déployer le Backend**
   - Créez un nouveau "Web Service"
   - Connectez votre dépôt GitHub
   - Configuration :
     ```
     Build Command: cd server && pip install -r requirements.txt
     Start Command: cd server && uvicorn app.main:app --host 0.0.0.0 --port $PORT
     ```
   - Ajoutez les variables d'environnement

4. **Déployer le Frontend**
   - Créez un nouveau "Static Site"
   - Configuration :
     ```
     Build Command: cd client && npm install && npm run build
     Publish Directory: client/dist
     ```

### Coût estimé
- **Gratuit** : Permanent mais avec limitations (arrêt après inactivité)
- **Payant** : ~$7/mois pour le plan Starter (sans arrêt)

---

## Option 3 : VPS (Solution permanente recommandée)

**Avantages** : Contrôle total, performances garanties, pas de limitations  
**Coût** : ~$5-10/mois

### Fournisseurs recommandés

1. **DigitalOcean** - $6/mois (Droplet 1 GB RAM)
2. **Vultr** - $5/mois (Cloud Compute)
3. **Hetzner** - €4.5/mois (~$5) (CX11)
4. **Linode** - $5/mois (Nanode 1 GB)

### Installation sur VPS Ubuntu 22.04

#### 1. Connexion au serveur

```bash
ssh root@votre-ip-serveur
```

#### 2. Mise à jour du système

```bash
apt update && apt upgrade -y
```

#### 3. Installation de Docker et Docker Compose

```bash
# Installer Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sh get-docker.sh

# Installer Docker Compose
apt install docker-compose -y

# Vérifier l'installation
docker --version
docker-compose --version
```

#### 4. Cloner le projet

```bash
cd /opt
git clone https://github.com/moncef-codeur/eduskile.git
cd eduskile
```

#### 5. Configurer les variables d'environnement

```bash
cp .env.example .env
nano .env
```

Modifiez les valeurs :
```env
DB_HOST=db
DB_PORT=3306
DB_NAME=eduskile
DB_USER=eduskile_user
DB_PASSWORD=VotreMotDePasseSecurise123!
DB_ROOT_PASSWORD=VotreRootPasswordSecurise456!

SECRET_KEY=VotreCleSecrete32CaracteresMinimum!
FRONTEND_ORIGIN=http://votre-domaine.com

NODE_ENV=production
DEBUG=false
```

#### 6. Démarrer l'application

```bash
docker-compose -f docker-compose.prod.yml up -d --build
```

#### 7. Vérifier le déploiement

```bash
docker-compose -f docker-compose.prod.yml ps
docker-compose -f docker-compose.prod.yml logs -f
```

Votre application sera accessible sur `http://votre-ip-serveur`

#### 8. Configurer un nom de domaine (Optionnel)

Si vous avez un nom de domaine :

1. **Pointez votre domaine vers l'IP du serveur** (DNS A record)

2. **Installez Nginx et Certbot pour SSL**

```bash
apt install nginx certbot python3-certbot-nginx -y
```

3. **Créez une configuration Nginx**

```bash
nano /etc/nginx/sites-available/eduskile
```

Contenu :
```nginx
server {
    listen 80;
    server_name votre-domaine.com www.votre-domaine.com;

    location / {
        proxy_pass http://localhost:80;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

4. **Activez la configuration**

```bash
ln -s /etc/nginx/sites-available/eduskile /etc/nginx/sites-enabled/
nginx -t
systemctl reload nginx
```

5. **Obtenez un certificat SSL gratuit**

```bash
certbot --nginx -d votre-domaine.com -d www.votre-domaine.com
```

Votre site sera maintenant accessible en HTTPS : `https://votre-domaine.com`

#### 9. Configuration des sauvegardes automatiques

Créez un script de sauvegarde :

```bash
nano /opt/eduskile/backup.sh
```

Contenu :
```bash
#!/bin/bash
BACKUP_DIR="/opt/eduskile/backups"
DATE=$(date +%Y%m%d_%H%M%S)

mkdir -p $BACKUP_DIR

# Sauvegarde de la base de données
docker exec eduskile_db_prod mysqldump -u root -p${DB_ROOT_PASSWORD} eduskile > $BACKUP_DIR/backup_$DATE.sql

# Garder seulement les 7 dernières sauvegardes
find $BACKUP_DIR -name "backup_*.sql" -mtime +7 -delete

echo "Sauvegarde créée : backup_$DATE.sql"
```

Rendez le script exécutable :
```bash
chmod +x /opt/eduskile/backup.sh
```

Ajoutez une tâche cron pour sauvegardes quotidiennes :
```bash
crontab -e
```

Ajoutez :
```
0 2 * * * /opt/eduskile/backup.sh >> /var/log/eduskile-backup.log 2>&1
```

#### 10. Monitoring et logs

Consulter les logs :
```bash
cd /opt/eduskile
docker-compose -f docker-compose.prod.yml logs -f
```

Vérifier l'état des services :
```bash
docker-compose -f docker-compose.prod.yml ps
```

Redémarrer les services :
```bash
docker-compose -f docker-compose.prod.yml restart
```

---

## Option 4 : Docker sur serveur dédié

Si vous avez déjà un serveur avec Docker installé, suivez simplement les étapes 4 à 10 de l'Option 3.

---

## 🔒 Checklist de sécurité pour la production

Avant de mettre en production, vérifiez :

- [ ] Changez tous les mots de passe par défaut
- [ ] Générez une clé secrète forte pour JWT
- [ ] Configurez HTTPS avec un certificat SSL valide
- [ ] Activez le pare-feu (UFW sur Ubuntu)
- [ ] Désactivez le mode DEBUG
- [ ] Configurez les sauvegardes automatiques
- [ ] Limitez l'accès SSH (clés SSH uniquement)
- [ ] Configurez fail2ban pour la protection contre les attaques
- [ ] Mettez en place un monitoring (Uptime Robot, etc.)
- [ ] Configurez les logs centralisés

---

## 📊 Comparaison des options

| Critère | Railway | Render | VPS | Docker Dédié |
|---------|---------|--------|-----|--------------|
| **Coût** | Gratuit limité | Gratuit limité | ~$5-10/mois | Variable |
| **Facilité** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐ |
| **Contrôle** | ⭐⭐ | ⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| **Performance** | ⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| **Permanence** | ⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ |

---

## 🎯 Recommandation

Pour un **déploiement permanent et professionnel**, je recommande **l'Option 3 (VPS)** avec :
- **Hetzner CX11** (€4.5/mois) - Meilleur rapport qualité/prix
- **DigitalOcean Droplet** ($6/mois) - Interface très intuitive
- **Vultr Cloud Compute** ($5/mois) - Bonne performance

Pour **tester rapidement**, utilisez **Railway** ou **Render**.

---

## 📞 Support

Si vous rencontrez des problèmes lors du déploiement :
1. Consultez les logs : `docker-compose logs -f`
2. Vérifiez les variables d'environnement
3. Assurez-vous que les ports sont ouverts
4. Vérifiez la documentation Docker

---

**Bonne chance avec votre déploiement ! 🚀**

