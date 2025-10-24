.PHONY: help dev prod stop clean logs backup restore

help:
	@echo "Eduskile - Commandes disponibles"
	@echo "================================="
	@echo "make dev      - Démarrer en mode développement"
	@echo "make prod     - Démarrer en mode production"
	@echo "make stop     - Arrêter tous les services"
	@echo "make clean    - Nettoyer les conteneurs et volumes"
	@echo "make logs     - Afficher les logs"
	@echo "make backup   - Sauvegarder la base de données"
	@echo "make restore  - Restaurer la base de données"

dev:
	@echo "🚀 Démarrage en mode développement..."
	docker-compose up -d --build
	@echo "✅ Services démarrés :"
	@echo "   Frontend : http://localhost:3000"
	@echo "   Backend  : http://localhost:8000"
	@echo "   API Docs : http://localhost:8000/api/docs"

prod:
	@echo "🚀 Démarrage en mode production..."
	docker-compose -f docker-compose.prod.yml up -d --build
	@echo "✅ Application démarrée : http://localhost"

stop:
	@echo "⏹️  Arrêt des services..."
	docker-compose down
	docker-compose -f docker-compose.prod.yml down

clean:
	@echo "🧹 Nettoyage complet..."
	docker-compose down -v
	docker-compose -f docker-compose.prod.yml down -v
	@echo "✅ Nettoyage terminé"

logs:
	docker-compose logs -f

backup:
	@echo "💾 Sauvegarde de la base de données..."
	@mkdir -p backups
	docker exec eduskile_db_prod mysqldump -u root -p$${DB_ROOT_PASSWORD} eduskile > backups/backup_$$(date +%Y%m%d_%H%M%S).sql
	@echo "✅ Sauvegarde créée dans backups/"

restore:
	@echo "📥 Restauration de la base de données..."
	@read -p "Fichier de sauvegarde : " backup_file; \
	docker exec -i eduskile_db_prod mysql -u root -p$${DB_ROOT_PASSWORD} eduskile < $$backup_file
	@echo "✅ Restauration terminée"

