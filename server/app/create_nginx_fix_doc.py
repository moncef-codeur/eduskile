#!/usr/bin/env python3
# -*- coding: utf-8 -*-

from docx import Document
from docx.shared import Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH

# Créer un nouveau document
doc = Document()

# Titre principal
title = doc.add_heading('Correction Configuration Nginx - Eduskile', 0)
title.alignment = WD_ALIGN_PARAGRAPH.CENTER

# Section 1: Félicitations
doc.add_heading('🎉 Félicitations !', level=1)
p = doc.add_paragraph()
p.add_run('L\'application backend fonctionne maintenant correctement !\n').bold = True
p.add_run('Le serveur Node.js démarre sur http://localhost:3000/\n')
p.add_run('\nProchaine étape : Corriger la configuration Nginx pour que l\'API soit accessible.')

# Section 2: Vérification rapide
doc.add_heading('📋 Vérification Rapide', level=1)
doc.add_paragraph('Avant de corriger Nginx, vérifions que tout fonctionne :')

p = doc.add_paragraph()
run = p.add_run('pm2 logs eduskile --lines 5')
run.font.name = 'Courier New'
run.font.size = Pt(11)
run.font.color.rgb = RGBColor(0, 0, 255)

doc.add_paragraph('Vous devriez voir : "Server running on http://localhost:3000/"')

# Section 3: Correction Nginx - Option 1 (CloudPanel)
doc.add_page_break()
doc.add_heading('🔧 Option 1 : Correction via CloudPanel (Recommandé)', level=1)

doc.add_paragraph('Cette méthode est la plus simple et la plus sûre.')

doc.add_heading('Étape 1 : Accéder à CloudPanel', level=2)
doc.add_paragraph('1. Ouvrez votre navigateur')
doc.add_paragraph('2. Allez sur : https://72.61.160.125:8443')
doc.add_paragraph('3. Connectez-vous avec vos identifiants')

doc.add_heading('Étape 2 : Accéder à la configuration du site', level=2)
doc.add_paragraph('1. Cliquez sur "Sites" dans le menu')
doc.add_paragraph('2. Trouvez "eduskile.cloud" et cliquez dessus')
doc.add_paragraph('3. Cliquez sur l\'onglet "Vhost" ou "Nginx Settings"')

doc.add_heading('Étape 3 : Modifier la configuration', level=2)
doc.add_paragraph('Trouvez la section qui ressemble à :')

code_before = '''server {
    listen 80;
    server_name eduskile.cloud;
    root /var/www/eduskile/dist/public;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
}'''

p = doc.add_paragraph()
run = p.add_run(code_before)
run.font.name = 'Courier New'
run.font.size = Pt(9)
run.font.color.rgb = RGBColor(128, 0, 0)

doc.add_paragraph('\n⚠️ IMPORTANT : Ajoutez ce bloc AVANT la section "location /" :')

code_to_add = '''    # API Backend - À ajouter AVANT location /
    location /api/ {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
        proxy_read_timeout 300s;
        proxy_connect_timeout 75s;
    }'''

p = doc.add_paragraph()
run = p.add_run(code_to_add)
run.font.name = 'Courier New'
run.font.size = Pt(9)
run.font.color.rgb = RGBColor(0, 128, 0)

doc.add_heading('Étape 4 : Sauvegarder et recharger', level=2)
doc.add_paragraph('1. Cliquez sur "Save" ou "Enregistrer"')
doc.add_paragraph('2. CloudPanel va automatiquement recharger Nginx')
doc.add_paragraph('3. Attendez quelques secondes')

# Section 4: Correction Nginx - Option 2 (SSH)
doc.add_page_break()
doc.add_heading('🔧 Option 2 : Correction via SSH', level=1)

doc.add_paragraph('Si vous préférez utiliser le terminal SSH :')

doc.add_heading('Étape 1 : Se connecter en SSH', level=2)
p = doc.add_paragraph()
run = p.add_run('ssh root@72.61.160.125')
run.font.name = 'Courier New'
run.font.size = Pt(11)
run.font.color.rgb = RGBColor(0, 0, 255)

doc.add_heading('Étape 2 : Éditer la configuration Nginx', level=2)
p = doc.add_paragraph()
run = p.add_run('nano /etc/nginx/sites-available/eduskile.cloud.conf')
run.font.name = 'Courier New'
run.font.size = Pt(11)
run.font.color.rgb = RGBColor(0, 0, 255)

doc.add_paragraph('Ajoutez le bloc "location /api/" AVANT "location /"')

doc.add_heading('Étape 3 : Tester et recharger Nginx', level=2)

commands = '''nginx -t
systemctl reload nginx'''

p = doc.add_paragraph()
run = p.add_run(commands)
run.font.name = 'Courier New'
run.font.size = Pt(11)
run.font.color.rgb = RGBColor(0, 0, 255)

# Section 5: Test de validation
doc.add_page_break()
doc.add_heading('✅ Test de Validation', level=1)

doc.add_paragraph('Après avoir corrigé Nginx, testez que l\'API fonctionne :')

doc.add_heading('Test 1 : Depuis le serveur', level=2)
p = doc.add_paragraph()
run = p.add_run('curl http://localhost/api/categories')
run.font.name = 'Courier New'
run.font.size = Pt(11)
run.font.color.rgb = RGBColor(0, 0, 255)

doc.add_paragraph('Doit retourner du JSON (pas du HTML)')

doc.add_heading('Test 2 : Depuis votre navigateur', level=2)
doc.add_paragraph('Ouvrez : http://eduskile.cloud/api/categories')
doc.add_paragraph('Vous devriez voir des données JSON')

doc.add_heading('Test 3 : Vérifier les logs', level=2)
p = doc.add_paragraph()
run = p.add_run('pm2 logs eduskile --lines 20')
run.font.name = 'Courier New'
run.font.size = Pt(11)
run.font.color.rgb = RGBColor(0, 0, 255)

doc.add_paragraph('Vous devriez voir des requêtes GET /api/categories')

# Section 6: Configuration SSL (Bonus)
doc.add_page_break()
doc.add_heading('🔒 Bonus : Configurer SSL/HTTPS', level=1)

doc.add_paragraph('Pour que le site fonctionne sur Safari/iPhone, configurez SSL :')

doc.add_heading('Via CloudPanel (Facile)', level=2)
doc.add_paragraph('1. Allez dans Sites → eduskile.cloud')
doc.add_paragraph('2. Cliquez sur "SSL/TLS"')
doc.add_paragraph('3. Activez "Let\'s Encrypt" (gratuit)')
doc.add_paragraph('4. Cochez "Force HTTPS"')
doc.add_paragraph('5. Cliquez sur "Install"')

doc.add_paragraph('\n⏱️ L\'installation prend 1-2 minutes.')
doc.add_paragraph('✅ Après cela, votre site sera accessible en HTTPS !')

# Section 7: Résumé
doc.add_page_break()
doc.add_heading('📊 Résumé de l\'État Actuel', level=1)

doc.add_paragraph('✅ Application backend : FONCTIONNE')
doc.add_paragraph('✅ Base de données MySQL : CONFIGURÉE')
doc.add_paragraph('✅ PM2 : ACTIF')
doc.add_paragraph('✅ DNS : RÉSOLU')
doc.add_paragraph('⚠️ Configuration Nginx : À CORRIGER')
doc.add_paragraph('⚠️ SSL/HTTPS : À CONFIGURER')

doc.add_heading('Prochaines Actions', level=2)
doc.add_paragraph('1. Corriger la configuration Nginx (Option 1 ou 2)')
doc.add_paragraph('2. Tester l\'API')
doc.add_paragraph('3. Configurer SSL pour HTTPS')
doc.add_paragraph('4. Tester depuis Safari/iPhone')

# Section 8: Support
doc.add_heading('📞 Besoin d\'Aide ?', level=1)
doc.add_paragraph('Si vous rencontrez des problèmes :')
doc.add_paragraph('• Faites une capture d\'écran')
doc.add_paragraph('• Envoyez-moi le message d\'erreur')
doc.add_paragraph('• Je vous aiderai immédiatement')

# Sauvegarder le document
doc.save('/home/ubuntu/Correction_Nginx_Eduskile.docx')
print("Document créé avec succès : Correction_Nginx_Eduskile.docx")

