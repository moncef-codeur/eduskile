#!/usr/bin/env python3
# -*- coding: utf-8 -*-

from docx import Document
from docx.shared import Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH

# Créer un nouveau document
doc = Document()

# Titre principal
title = doc.add_heading('Réinitialisation Base de Données - Eduskile', 0)
title.alignment = WD_ALIGN_PARAGRAPH.CENTER

# Section 1: Introduction
doc.add_heading('🔄 Réinitialisation Complète de la Base de Données', level=1)
p = doc.add_paragraph()
p.add_run('Ce document vous guide pour repartir de zéro avec une base de données propre.\n').bold = True
p.add_run('\n⚠️ ATTENTION : Cette opération va supprimer TOUTES les données existantes !\n')
p.add_run('Assurez-vous d\'avoir sauvegardé si nécessaire.')

doc.add_paragraph('\n⏱️ Temps total estimé : 3 minutes')

# Section 2: Étape 1 - Connexion SSH
doc.add_page_break()
doc.add_heading('ÉTAPE 1 : Se Connecter au Serveur', level=1)

doc.add_heading('Commande de connexion', level=2)
p = doc.add_paragraph()
run = p.add_run('ssh root@72.61.160.125')
run.font.name = 'Courier New'
run.font.size = Pt(11)
run.font.color.rgb = RGBColor(0, 0, 255)

doc.add_paragraph('Entrez le mot de passe root quand demandé.')

# Section 3: Étape 2 - Supprimer les anciennes bases
doc.add_heading('ÉTAPE 2 : Supprimer les Anciennes Bases de Données', level=1)

doc.add_heading('Commandes à exécuter', level=2)

commands_drop = '''# Se connecter à MySQL
mysql -u root -p

# Entrez le mot de passe MySQL root quand demandé

# Supprimer la base de données eduskile si elle existe
DROP DATABASE IF EXISTS eduskile;

# Supprimer l'utilisateur eduskile s'il existe
DROP USER IF EXISTS 'eduskile'@'localhost';
DROP USER IF EXISTS 'eduskile'@'127.0.0.1';

# Quitter MySQL
EXIT;'''

p = doc.add_paragraph()
run = p.add_run(commands_drop)
run.font.name = 'Courier New'
run.font.size = Pt(10)
run.font.color.rgb = RGBColor(255, 0, 0)

doc.add_paragraph('\n✅ Les anciennes bases de données sont maintenant supprimées.')

# Section 4: Étape 3 - Créer la nouvelle base
doc.add_page_break()
doc.add_heading('ÉTAPE 3 : Créer la Nouvelle Base de Données', level=1)

doc.add_heading('Commandes à exécuter', level=2)

commands_create = '''# Se connecter à MySQL
mysql -u root -p

# Créer la nouvelle base de données
CREATE DATABASE eduskile CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

# Créer l'utilisateur eduskile avec un mot de passe sécurisé
CREATE USER 'eduskile'@'localhost' IDENTIFIED BY 'Moncefar1985@';
CREATE USER 'eduskile'@'127.0.0.1' IDENTIFIED BY 'Moncefar1985@';

# Donner tous les privilèges sur la base eduskile
GRANT ALL PRIVILEGES ON eduskile.* TO 'eduskile'@'localhost';
GRANT ALL PRIVILEGES ON eduskile.* TO 'eduskile'@'127.0.0.1';

# Appliquer les changements
FLUSH PRIVILEGES;

# Vérifier que la base est créée
SHOW DATABASES;

# Quitter MySQL
EXIT;'''

p = doc.add_paragraph()
run = p.add_run(commands_create)
run.font.name = 'Courier New'
run.font.size = Pt(9)
run.font.color.rgb = RGBColor(0, 128, 0)

doc.add_paragraph('\n✅ La nouvelle base de données est créée.')

# Section 5: Étape 4 - Installer le schéma
doc.add_page_break()
doc.add_heading('ÉTAPE 4 : Installer le Schéma de la Base de Données', level=1)

doc.add_heading('Commandes à exécuter', level=2)

commands_schema = '''# Aller dans le répertoire de l'application
cd /var/www/eduskile

# Installer le schéma avec Drizzle ORM
pnpm drizzle-kit push'''

p = doc.add_paragraph()
run = p.add_run(commands_schema)
run.font.name = 'Courier New'
run.font.size = Pt(11)
run.font.color.rgb = RGBColor(0, 0, 255)

doc.add_paragraph('\n⏱️ Cette commande prend environ 10-15 secondes.')
doc.add_paragraph('Vous verrez la liste des tables créées.')

doc.add_heading('Tables qui seront créées', level=2)
doc.add_paragraph('1. users - Utilisateurs de la plateforme')
doc.add_paragraph('2. categories - Catégories de cours')
doc.add_paragraph('3. courses - Cours disponibles')
doc.add_paragraph('4. chapters - Chapitres des cours')
doc.add_paragraph('5. lessons - Leçons individuelles')
doc.add_paragraph('6. quizzes - Quiz des leçons')
doc.add_paragraph('7. questions - Questions des quiz')
doc.add_paragraph('8. answers - Réponses possibles')
doc.add_paragraph('9. enrollments - Inscriptions aux cours')
doc.add_paragraph('10. progress - Progression des étudiants')
doc.add_paragraph('11. lesson_progress - Progression par leçon')
doc.add_paragraph('12. quiz_attempts - Tentatives de quiz')
doc.add_paragraph('13. certificates - Certificats délivrés')

doc.add_paragraph('\n✅ Le schéma de la base de données est installé.')

# Section 6: Étape 5 - Insérer les données de démo
doc.add_page_break()
doc.add_heading('ÉTAPE 5 : Insérer les Données de Démonstration', level=1)

doc.add_heading('Commandes à exécuter', level=2)

commands_seed = '''# Toujours dans /var/www/eduskile
pnpm tsx scripts/seed.ts'''

p = doc.add_paragraph()
run = p.add_run(commands_seed)
run.font.name = 'Courier New'
run.font.size = Pt(11)
run.font.color.rgb = RGBColor(0, 0, 255)

doc.add_paragraph('\n⏱️ Cette commande prend environ 5 secondes.')

doc.add_heading('Données qui seront insérées', level=2)
doc.add_paragraph('Catégories :')
doc.add_paragraph('  • Développement Web')
doc.add_paragraph('  • Data Science & IA')
doc.add_paragraph('  • Design Graphique')
doc.add_paragraph('')
doc.add_paragraph('Utilisateurs :')
doc.add_paragraph('  • Admin (admin@eduskile.cloud)')
doc.add_paragraph('  • Étudiant test (student@eduskile.cloud)')
doc.add_paragraph('')
doc.add_paragraph('Cours :')
doc.add_paragraph('  • Introduction au Développement Web')
doc.add_paragraph('  • Python pour la Data Science')
doc.add_paragraph('  • Design UI/UX Moderne')

doc.add_paragraph('\n✅ Les données de démonstration sont insérées.')

# Section 7: Étape 6 - Redémarrer l'application
doc.add_page_break()
doc.add_heading('ÉTAPE 6 : Redémarrer l\'Application', level=1)

doc.add_heading('Commandes à exécuter', level=2)

commands_restart = '''# Arrêter l'application
pm2 stop eduskile

# Recompiler l'application
pnpm build

# Redémarrer l'application
pm2 restart eduskile

# Vérifier que tout fonctionne
pm2 logs eduskile --lines 10'''

p = doc.add_paragraph()
run = p.add_run(commands_restart)
run.font.name = 'Courier New'
run.font.size = Pt(11)
run.font.color.rgb = RGBColor(0, 0, 255)

doc.add_paragraph('\n✅ L\'application est redémarrée avec la nouvelle base de données.')

# Section 8: Étape 7 - Vérification
doc.add_page_break()
doc.add_heading('ÉTAPE 7 : Vérifier que Tout Fonctionne', level=1)

doc.add_heading('Test 1 : Vérifier les logs', level=2)
p = doc.add_paragraph()
run = p.add_run('pm2 logs eduskile --lines 20')
run.font.name = 'Courier New'
run.font.size = Pt(11)
run.font.color.rgb = RGBColor(0, 0, 255)

doc.add_paragraph('Vous devriez voir : "Server running on http://localhost:3000/"')

doc.add_heading('Test 2 : Vérifier la base de données', level=2)

commands_verify = '''# Se connecter à MySQL
mysql -u eduskile -p eduskile

# Entrez le mot de passe : Moncefar1985@

# Voir les tables
SHOW TABLES;

# Compter les catégories
SELECT COUNT(*) FROM categories;

# Voir les catégories
SELECT * FROM categories;

# Quitter
EXIT;'''

p = doc.add_paragraph()
run = p.add_run(commands_verify)
run.font.name = 'Courier New'
run.font.size = Pt(10)
run.font.color.rgb = RGBColor(0, 0, 255)

doc.add_paragraph('Vous devriez voir 3 catégories.')

doc.add_heading('Test 3 : Tester l\'API', level=2)
p = doc.add_paragraph()
run = p.add_run('curl http://localhost:3000/api/categories')
run.font.name = 'Courier New'
run.font.size = Pt(11)
run.font.color.rgb = RGBColor(0, 0, 255)

doc.add_paragraph('Vous devriez voir du JSON avec les 3 catégories.')

doc.add_paragraph('\n✅ Si tous les tests passent, la base de données est correctement installée !')

# Section 9: Résumé des commandes
doc.add_page_break()
doc.add_heading('📋 RÉSUMÉ : Toutes les Commandes en Une Fois', level=1)

all_commands = '''# 1. Se connecter en SSH
ssh root@72.61.160.125

# 2. Supprimer les anciennes bases
mysql -u root -p
DROP DATABASE IF EXISTS eduskile;
DROP USER IF EXISTS 'eduskile'@'localhost';
DROP USER IF EXISTS 'eduskile'@'127.0.0.1';
EXIT;

# 3. Créer la nouvelle base
mysql -u root -p
CREATE DATABASE eduskile CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'eduskile'@'localhost' IDENTIFIED BY 'Moncefar1985@';
CREATE USER 'eduskile'@'127.0.0.1' IDENTIFIED BY 'Moncefar1985@';
GRANT ALL PRIVILEGES ON eduskile.* TO 'eduskile'@'localhost';
GRANT ALL PRIVILEGES ON eduskile.* TO 'eduskile'@'127.0.0.1';
FLUSH PRIVILEGES;
EXIT;

# 4. Installer le schéma
cd /var/www/eduskile
pnpm drizzle-kit push

# 5. Insérer les données de démo
pnpm tsx scripts/seed.ts

# 6. Redémarrer l'application
pm2 stop eduskile
pnpm build
pm2 restart eduskile
pm2 logs eduskile --lines 10

# 7. Vérifier
curl http://localhost:3000/api/categories'''

p = doc.add_paragraph()
run = p.add_run(all_commands)
run.font.name = 'Courier New'
run.font.size = Pt(9)
run.font.color.rgb = RGBColor(0, 0, 255)

# Section 10: Informations importantes
doc.add_page_break()
doc.add_heading('📌 Informations Importantes', level=1)

doc.add_heading('Identifiants Base de Données', level=2)
p = doc.add_paragraph()
run = p.add_run('''Nom de la base : eduskile
Utilisateur : eduskile
Mot de passe : Moncefar1985@
Hôte : localhost (ou 127.0.0.1)
Port : 3306''')
run.font.name = 'Courier New'
run.font.size = Pt(10)

doc.add_heading('Fichier de Configuration', level=2)
doc.add_paragraph('Fichier : /var/www/eduskile/.env')
doc.add_paragraph('Variable : DATABASE_URL=mysql://eduskile:Moncefar1985@@@127.0.0.1:3306/eduskile')

doc.add_heading('Sauvegarder la Base de Données', level=2)
p = doc.add_paragraph()
run = p.add_run('mysqldump -u eduskile -p eduskile > backup_eduskile.sql')
run.font.name = 'Courier New'
run.font.size = Pt(10)
run.font.color.rgb = RGBColor(0, 0, 255)

doc.add_heading('Restaurer une Sauvegarde', level=2)
p = doc.add_paragraph()
run = p.add_run('mysql -u eduskile -p eduskile < backup_eduskile.sql')
run.font.name = 'Courier New'
run.font.size = Pt(10)
run.font.color.rgb = RGBColor(0, 0, 255)

# Section 11: Dépannage
doc.add_heading('❓ Que Faire en Cas de Problème ?', level=1)

doc.add_heading('Erreur : "Access denied for user"', level=2)
doc.add_paragraph('Solution : Vérifiez le mot de passe MySQL')
doc.add_paragraph('• Le mot de passe root MySQL peut être différent')
doc.add_paragraph('• Essayez de réinitialiser le mot de passe via CloudPanel')

doc.add_heading('Erreur : "Database already exists"', level=2)
doc.add_paragraph('Solution : Supprimez d\'abord la base existante')
p = doc.add_paragraph()
run = p.add_run('DROP DATABASE eduskile;')
run.font.name = 'Courier New'
run.font.size = Pt(10)
run.font.color.rgb = RGBColor(255, 0, 0)

doc.add_heading('Erreur : "pnpm: command not found"', level=2)
doc.add_paragraph('Solution : Installez pnpm')
p = doc.add_paragraph()
run = p.add_run('npm install -g pnpm')
run.font.name = 'Courier New'
run.font.size = Pt(10)
run.font.color.rgb = RGBColor(0, 0, 255)

doc.add_heading('L\'application ne démarre pas', level=2)
doc.add_paragraph('Solution : Vérifiez les logs')
p = doc.add_paragraph()
run = p.add_run('pm2 logs eduskile --lines 50')
run.font.name = 'Courier New'
run.font.size = Pt(10)
run.font.color.rgb = RGBColor(0, 0, 255)

# Section finale
doc.add_heading('✅ Checklist Finale', level=1)
doc.add_paragraph('🔲 Anciennes bases supprimées')
doc.add_paragraph('🔲 Nouvelle base créée')
doc.add_paragraph('🔲 Utilisateur eduskile créé')
doc.add_paragraph('🔲 Schéma installé (13 tables)')
doc.add_paragraph('🔲 Données de démo insérées')
doc.add_paragraph('🔲 Application redémarrée')
doc.add_paragraph('🔲 Tests de vérification passés')

doc.add_paragraph('\n🎉 Si tout est coché, votre base de données est prête !')

# Sauvegarder le document
doc.save('/home/ubuntu/Reinitialisation_Base_Donnees_Eduskile.docx')
print("Document créé avec succès : Reinitialisation_Base_Donnees_Eduskile.docx")

