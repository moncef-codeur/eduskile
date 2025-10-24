#!/usr/bin/env python3
# -*- coding: utf-8 -*-

from docx import Document
from docx.shared import Pt, RGBColor, Inches
from docx.enum.text import WD_ALIGN_PARAGRAPH

# Créer un nouveau document
doc = Document()

# Titre principal
title = doc.add_heading('Étapes Finales - Déploiement Eduskile', 0)
title.alignment = WD_ALIGN_PARAGRAPH.CENTER

# Section 1: État actuel
doc.add_heading('🎉 Félicitations ! Votre Application Fonctionne !', level=1)
p = doc.add_paragraph()
p.add_run('Votre application backend est maintenant opérationnelle !\n').bold = True
p.add_run('Le serveur Node.js tourne sur http://localhost:3000/\n')
p.add_run('\nIl reste 2 étapes simples pour terminer à 100% :')

doc.add_paragraph('1️⃣ Corriger la configuration Nginx (5 minutes)')
doc.add_paragraph('2️⃣ Configurer le certificat SSL/HTTPS (2 minutes)')

# Section 2: Étape 1 - Nginx via CloudPanel
doc.add_page_break()
doc.add_heading('ÉTAPE 1 : Corriger Nginx via CloudPanel', level=1)
doc.add_heading('⏱️ Temps estimé : 5 minutes', level=2)

doc.add_heading('📝 Marche à suivre détaillée', level=2)

doc.add_heading('1. Ouvrir CloudPanel', level=3)
doc.add_paragraph('• Ouvrez Safari ou Chrome')
doc.add_paragraph('• Allez sur : https://72.61.160.125:8443')
doc.add_paragraph('• Si vous voyez un avertissement de sécurité, cliquez sur "Avancé" puis "Continuer"')
doc.add_paragraph('• Connectez-vous avec :')
p = doc.add_paragraph()
run = p.add_run('   Login: moncefar\n   Mot de passe: Moncefar1985@@ (ou Moncefar1985@USR)')
run.font.name = 'Courier New'
run.font.size = Pt(10)

doc.add_heading('2. Accéder à la configuration du site', level=3)
doc.add_paragraph('• Dans le menu de gauche, cliquez sur "Sites"')
doc.add_paragraph('• Trouvez "eduskile.cloud" dans la liste')
doc.add_paragraph('• Cliquez sur "eduskile.cloud"')
doc.add_paragraph('• Cliquez sur l\'onglet "Vhost" (ou "Nginx Settings")')

doc.add_heading('3. Modifier la configuration', level=3)
doc.add_paragraph('Vous allez voir un éditeur de texte avec du code. Cherchez cette section :')

code_before = '''location / {
    try_files $uri $uri/ /index.html;
}'''

p = doc.add_paragraph()
run = p.add_run(code_before)
run.font.name = 'Courier New'
run.font.size = Pt(10)
run.font.color.rgb = RGBColor(128, 0, 0)

doc.add_paragraph('\n⚠️ IMPORTANT : Juste AVANT cette section, ajoutez ce code :')

code_to_add = '''    location /api/ {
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

doc.add_heading('4. Sauvegarder', level=3)
doc.add_paragraph('• Faites défiler vers le bas')
doc.add_paragraph('• Cliquez sur le bouton "Save" ou "Enregistrer"')
doc.add_paragraph('• Attendez 5 secondes (Nginx se recharge automatiquement)')

doc.add_heading('5. Tester que ça fonctionne', level=3)
doc.add_paragraph('• Ouvrez un nouvel onglet dans votre navigateur')
doc.add_paragraph('• Allez sur : http://eduskile.cloud/api/categories')
doc.add_paragraph('• Vous devriez voir du texte JSON (pas une page web)')
doc.add_paragraph('• Si vous voyez [] ou des données JSON, c\'est bon ! ✅')

# Section 3: Alternative SSH
doc.add_page_break()
doc.add_heading('ALTERNATIVE : Corriger Nginx via SSH', level=1)
doc.add_paragraph('Si vous préférez utiliser le terminal :')

doc.add_heading('Commandes à exécuter', level=2)

commands_ssh = '''# 1. Se connecter en SSH
ssh root@72.61.160.125

# 2. Éditer la configuration Nginx
nano /etc/nginx/sites-available/eduskile.cloud.conf

# 3. Ajouter le bloc "location /api/" AVANT "location /"
# (Utilisez les flèches pour naviguer, puis copiez-collez le code ci-dessus)

# 4. Sauvegarder : Ctrl+O, puis Entrée, puis Ctrl+X

# 5. Tester la configuration
nginx -t

# 6. Si le test est OK, recharger Nginx
systemctl reload nginx

# 7. Tester l'API
curl http://localhost/api/categories'''

p = doc.add_paragraph()
run = p.add_run(commands_ssh)
run.font.name = 'Courier New'
run.font.size = Pt(9)
run.font.color.rgb = RGBColor(0, 0, 255)

# Section 4: Étape 2 - SSL
doc.add_page_break()
doc.add_heading('ÉTAPE 2 : Configurer SSL/HTTPS', level=1)
doc.add_heading('⏱️ Temps estimé : 2 minutes (automatique)', level=2)

doc.add_paragraph('Cette étape permet à votre site de fonctionner sur iPhone/Safari et d\'être sécurisé.')

doc.add_heading('📝 Marche à suivre', level=2)

doc.add_heading('1. Dans CloudPanel', level=3)
doc.add_paragraph('• Restez sur la page "eduskile.cloud"')
doc.add_paragraph('• Cliquez sur l\'onglet "SSL/TLS"')

doc.add_heading('2. Activer Let\'s Encrypt', level=3)
doc.add_paragraph('• Cochez la case "Let\'s Encrypt" (certificat gratuit)')
doc.add_paragraph('• Cochez la case "Force HTTPS" (redirection automatique)')
doc.add_paragraph('• Cliquez sur "Install" ou "Installer"')

doc.add_heading('3. Attendre l\'installation', level=3)
doc.add_paragraph('• L\'installation prend 1-2 minutes')
doc.add_paragraph('• Vous verrez un message de succès quand c\'est terminé')
doc.add_paragraph('• Le certificat se renouvelle automatiquement tous les 90 jours')

doc.add_heading('4. Tester HTTPS', level=3)
doc.add_paragraph('• Ouvrez un nouvel onglet')
doc.add_paragraph('• Allez sur : https://eduskile.cloud (avec le "s")')
doc.add_paragraph('• Vous devriez voir un cadenas vert 🔒 dans la barre d\'adresse')
doc.add_paragraph('• Si le site s\'affiche, c\'est bon ! ✅')

# Section 5: Test final iPhone
doc.add_page_break()
doc.add_heading('ÉTAPE 3 : Tester depuis votre iPhone', level=1)
doc.add_heading('⏱️ Temps estimé : 1 minute', level=2)

doc.add_heading('📝 Test final', level=2)

doc.add_paragraph('1. Prenez votre iPhone')
doc.add_paragraph('2. Ouvrez Safari')
doc.add_paragraph('3. Tapez dans la barre d\'adresse : https://eduskile.cloud')
doc.add_paragraph('4. Le site devrait s\'afficher correctement ! 🎉')

doc.add_paragraph('\n✅ Si vous voyez la page d\'accueil avec le menu et les formations, c\'est terminé !')
doc.add_paragraph('✅ Votre site est maintenant 100% opérationnel !')

# Section 6: Que faire si ça ne marche pas
doc.add_page_break()
doc.add_heading('❓ Que Faire Si Ça Ne Marche Pas ?', level=1)

doc.add_heading('Problème 1 : L\'API retourne toujours du HTML', level=2)
doc.add_paragraph('Solution :')
doc.add_paragraph('• Vérifiez que vous avez bien ajouté le bloc "location /api/" AVANT "location /"')
doc.add_paragraph('• Relancez Nginx :')
p = doc.add_paragraph()
run = p.add_run('systemctl reload nginx')
run.font.name = 'Courier New'
run.font.size = Pt(10)
run.font.color.rgb = RGBColor(0, 0, 255)

doc.add_heading('Problème 2 : Erreur SSL', level=2)
doc.add_paragraph('Solution :')
doc.add_paragraph('• Attendez 2-3 minutes (l\'installation peut prendre du temps)')
doc.add_paragraph('• Vérifiez dans CloudPanel → SSL/TLS que le certificat est installé')
doc.add_paragraph('• Essayez en navigation privée')

doc.add_heading('Problème 3 : Le site ne s\'affiche pas sur iPhone', level=2)
doc.add_paragraph('Solution :')
doc.add_paragraph('• Vérifiez que vous utilisez https:// (avec le "s")')
doc.add_paragraph('• Effacez le cache de Safari : Réglages → Safari → Effacer historique')
doc.add_paragraph('• Essayez en navigation privée')

doc.add_heading('Problème 4 : L\'application crash', level=2)
doc.add_paragraph('Solution :')
doc.add_paragraph('• Vérifiez les logs :')
p = doc.add_paragraph()
run = p.add_run('pm2 logs eduskile --lines 20')
run.font.name = 'Courier New'
run.font.size = Pt(10)
run.font.color.rgb = RGBColor(0, 0, 255)
doc.add_paragraph('• Redémarrez l\'application :')
p = doc.add_paragraph()
run = p.add_run('pm2 restart eduskile')
run.font.name = 'Courier New'
run.font.size = Pt(10)
run.font.color.rgb = RGBColor(0, 0, 255)

# Section 7: Commandes utiles
doc.add_page_break()
doc.add_heading('📚 Commandes Utiles pour Plus Tard', level=1)

doc.add_heading('Voir les logs de l\'application', level=2)
p = doc.add_paragraph()
run = p.add_run('pm2 logs eduskile')
run.font.name = 'Courier New'
run.font.size = Pt(10)
run.font.color.rgb = RGBColor(0, 0, 255)

doc.add_heading('Redémarrer l\'application', level=2)
p = doc.add_paragraph()
run = p.add_run('pm2 restart eduskile')
run.font.name = 'Courier New'
run.font.size = Pt(10)
run.font.color.rgb = RGBColor(0, 0, 255)

doc.add_heading('Voir l\'état de l\'application', level=2)
p = doc.add_paragraph()
run = p.add_run('pm2 status')
run.font.name = 'Courier New'
run.font.size = Pt(10)
run.font.color.rgb = RGBColor(0, 0, 255)

doc.add_heading('Recharger Nginx', level=2)
p = doc.add_paragraph()
run = p.add_run('systemctl reload nginx')
run.font.name = 'Courier New'
run.font.size = Pt(10)
run.font.color.rgb = RGBColor(0, 0, 255)

doc.add_heading('Voir les logs Nginx', level=2)
p = doc.add_paragraph()
run = p.add_run('tail -f /var/log/nginx/eduskile_error.log')
run.font.name = 'Courier New'
run.font.size = Pt(10)
run.font.color.rgb = RGBColor(0, 0, 255)

doc.add_heading('Sauvegarder la base de données', level=2)
p = doc.add_paragraph()
run = p.add_run('mysqldump -u eduskile -p eduskile > backup_$(date +%Y%m%d).sql')
run.font.name = 'Courier New'
run.font.size = Pt(9)
run.font.color.rgb = RGBColor(0, 0, 255)

# Section 8: Récapitulatif
doc.add_page_break()
doc.add_heading('📋 Récapitulatif des Étapes', level=1)

doc.add_paragraph('✅ FAIT : Application backend fonctionne')
doc.add_paragraph('✅ FAIT : Base de données MySQL configurée')
doc.add_paragraph('✅ FAIT : PM2 actif')
doc.add_paragraph('✅ FAIT : DNS résolu')
doc.add_paragraph('')
doc.add_paragraph('🔲 À FAIRE : Corriger Nginx (Étape 1)')
doc.add_paragraph('🔲 À FAIRE : Configurer SSL (Étape 2)')
doc.add_paragraph('🔲 À FAIRE : Tester sur iPhone (Étape 3)')

doc.add_paragraph('\n⏱️ Temps total estimé : 8 minutes')
doc.add_paragraph('🎯 Résultat : Site 100% opérationnel !')

# Section 9: Contact
doc.add_heading('📞 Besoin d\'Aide ?', level=1)
doc.add_paragraph('Si vous rencontrez un problème :')
doc.add_paragraph('1. Faites une capture d\'écran')
doc.add_paragraph('2. Notez le message d\'erreur exact')
doc.add_paragraph('3. Contactez-moi avec ces informations')
doc.add_paragraph('4. Je vous aiderai immédiatement !')

doc.add_paragraph('\n✨ Bon courage ! Vous êtes presque au bout ! ✨')

# Sauvegarder le document
doc.save('/home/ubuntu/Etapes_Finales_Eduskile.docx')
print("Document créé avec succès : Etapes_Finales_Eduskile.docx")

