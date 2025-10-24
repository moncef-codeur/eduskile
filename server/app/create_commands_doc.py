#!/usr/bin/env python3
# -*- coding: utf-8 -*-

from docx import Document
from docx.shared import Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH

# Créer un nouveau document
doc = Document()

# Titre principal
title = doc.add_heading('Commandes de Réparation Eduskile', 0)
title.alignment = WD_ALIGN_PARAGRAPH.CENTER

# Section 1: Introduction
doc.add_heading('🔧 Problème Identifié', level=1)
p = doc.add_paragraph()
p.add_run('L\'application essaie d\'utiliser SQLite au lieu de MySQL.\n').bold = True
p.add_run('Elle crash en boucle au démarrage.\n')
p.add_run('Solution : Recompiler l\'application avec la bonne configuration.')

# Section 2: Commandes à exécuter
doc.add_heading('📝 Commandes à Exécuter', level=1)

doc.add_paragraph('Copiez et collez ces commandes une par une dans le terminal SSH :')

# Commande 1
doc.add_heading('Étape 1 : Aller dans le répertoire de l\'application', level=2)
p = doc.add_paragraph()
run = p.add_run('cd /var/www/eduskile')
run.font.name = 'Courier New'
run.font.size = Pt(11)
run.font.color.rgb = RGBColor(0, 0, 255)

# Commande 2
doc.add_heading('Étape 2 : Arrêter l\'application PM2', level=2)
p = doc.add_paragraph()
run = p.add_run('pm2 stop eduskile')
run.font.name = 'Courier New'
run.font.size = Pt(11)
run.font.color.rgb = RGBColor(0, 0, 255)

# Commande 3
doc.add_heading('Étape 3 : Recompiler l\'application', level=2)
p = doc.add_paragraph()
run = p.add_run('pnpm build')
run.font.name = 'Courier New'
run.font.size = Pt(11)
run.font.color.rgb = RGBColor(0, 0, 255)
doc.add_paragraph('⏱️ Cette commande peut prendre 1-2 minutes.')

# Commande 4
doc.add_heading('Étape 4 : Redémarrer l\'application', level=2)
p = doc.add_paragraph()
run = p.add_run('pm2 restart eduskile')
run.font.name = 'Courier New'
run.font.size = Pt(11)
run.font.color.rgb = RGBColor(0, 0, 255)

# Commande 5
doc.add_heading('Étape 5 : Vérifier les logs', level=2)
p = doc.add_paragraph()
run = p.add_run('pm2 logs eduskile --lines 20')
run.font.name = 'Courier New'
run.font.size = Pt(11)
run.font.color.rgb = RGBColor(0, 0, 255)

# Section 3: Toutes les commandes en une seule fois
doc.add_page_break()
doc.add_heading('⚡ Toutes les Commandes en Une Seule Fois', level=1)

doc.add_paragraph('Si vous voulez tout exécuter d\'un coup, copiez-collez ceci :')

all_commands = '''cd /var/www/eduskile
pm2 stop eduskile
pnpm build
pm2 restart eduskile
pm2 logs eduskile --lines 20'''

p = doc.add_paragraph()
run = p.add_run(all_commands)
run.font.name = 'Courier New'
run.font.size = Pt(11)
run.font.color.rgb = RGBColor(0, 0, 255)

# Section 4: Résultat attendu
doc.add_heading('✅ Résultat Attendu', level=1)

doc.add_paragraph('Après avoir exécuté ces commandes, vous devriez voir dans les logs :')

expected_output = '''[OAuth] Initialized with baseURL: https://vidabiz.butterfly-effect.dev
Server running on http://localhost:3000/'''

p = doc.add_paragraph()
run = p.add_run(expected_output)
run.font.name = 'Courier New'
run.font.size = Pt(10)
run.font.color.rgb = RGBColor(0, 128, 0)

doc.add_paragraph('✅ Si vous voyez ce message, l\'application fonctionne correctement !')
doc.add_paragraph('❌ Si vous voyez encore "SqliteError", contactez-moi avec une capture d\'écran.')

# Section 5: Accès SSH
doc.add_page_break()
doc.add_heading('🔐 Informations de Connexion SSH', level=1)

doc.add_paragraph('Pour vous connecter au serveur :')

ssh_info = '''Serveur : 72.61.160.125
Utilisateur : root
Clé SSH : eduskile-deployment (dans CloudPanel)'''

p = doc.add_paragraph()
run = p.add_run(ssh_info)
run.font.name = 'Courier New'
run.font.size = Pt(11)

doc.add_paragraph('Vous pouvez aussi utiliser le terminal web dans CloudPanel.')

# Sauvegarder le document
doc.save('/home/ubuntu/Commandes_Reparation_Eduskile.docx')
print("Document créé avec succès : Commandes_Reparation_Eduskile.docx")

