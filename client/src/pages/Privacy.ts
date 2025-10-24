import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { APP_TITLE } from "@/const";
import { Shield, Lock, Eye, UserCheck, Database, Globe } from "lucide-react";

export default function Privacy() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50">
      {/* Header */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <Badge className="mb-6 bg-white/20 text-white border-none px-4 py-2">
            <Shield className="w-4 h-4 mr-2 inline" />
            Conformité RGPD
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Politique de Confidentialité
          </h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Nous prenons la protection de vos données personnelles très au sérieux
          </p>
          <p className="text-sm text-blue-200 mt-4">
            Dernière mise à jour : 23 octobre 2025
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Introduction */}
          <Card className="mb-8 border-2 border-blue-200">
            <CardContent className="p-8">
              <div className="flex items-start gap-4 mb-4">
                <div className="bg-gradient-to-br from-blue-100 to-purple-100 p-3 rounded-lg">
                  <Shield className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold mb-4 text-gray-800">Introduction</h2>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    {APP_TITLE} (ci-après "nous", "notre" ou "la Plateforme") s'engage à protéger la vie privée 
                    et les données personnelles de ses utilisateurs conformément au Règlement Général sur la Protection 
                    des Données (RGPD) et aux lois applicables en matière de protection des données.
                  </p>
                  <p className="text-gray-600 leading-relaxed">
                    Cette politique de confidentialité explique comment nous collectons, utilisons, stockons et 
                    protégeons vos informations personnelles lorsque vous utilisez notre plateforme e-learning.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Données collectées */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-gradient-to-br from-blue-100 to-purple-100 p-3 rounded-lg">
                <Database className="w-6 h-6 text-blue-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-800">1. Données que nous collectons</h2>
            </div>
            
            <Card className="mb-4">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-3 text-gray-800">Données d'identification</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-600">
                  <li>Nom et prénom</li>
                  <li>Adresse email</li>
                  <li>Mot de passe (crypté)</li>
                  <li>Photo de profil (optionnelle)</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="mb-4">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-3 text-gray-800">Données d'utilisation</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-600">
                  <li>Cours suivis et progression</li>
                  <li>Résultats aux quiz et évaluations</li>
                  <li>Temps passé sur la plateforme</li>
                  <li>Interactions avec le contenu</li>
                  <li>Certificats obtenus</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-3 text-gray-800">Données techniques</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-600">
                  <li>Adresse IP</li>
                  <li>Type de navigateur et version</li>
                  <li>Système d'exploitation</li>
                  <li>Cookies et technologies similaires</li>
                  <li>Données de connexion et logs</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Utilisation des données */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-gradient-to-br from-blue-100 to-purple-100 p-3 rounded-lg">
                <Eye className="w-6 h-6 text-blue-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-800">2. Comment nous utilisons vos données</h2>
            </div>
            
            <Card>
              <CardContent className="p-6">
                <ul className="space-y-4 text-gray-600">
                  <li className="flex items-start gap-3">
                    <span className="text-blue-600 font-bold">•</span>
                    <span><strong>Fourniture du service :</strong> Créer et gérer votre compte, vous donner accès aux formations, suivre votre progression</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-blue-600 font-bold">•</span>
                    <span><strong>Personnalisation :</strong> Recommander des cours adaptés à votre profil et vos objectifs</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-blue-600 font-bold">•</span>
                    <span><strong>Communication :</strong> Vous envoyer des notifications importantes, newsletters (avec votre consentement)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-blue-600 font-bold">•</span>
                    <span><strong>Amélioration :</strong> Analyser l'utilisation de la plateforme pour améliorer nos services</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-blue-600 font-bold">•</span>
                    <span><strong>Sécurité :</strong> Détecter et prévenir les fraudes, abus et problèmes techniques</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-blue-600 font-bold">•</span>
                    <span><strong>Conformité légale :</strong> Respecter nos obligations légales et réglementaires</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Vos droits */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-gradient-to-br from-blue-100 to-purple-100 p-3 rounded-lg">
                <UserCheck className="w-6 h-6 text-blue-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-800">3. Vos droits (RGPD)</h2>
            </div>
            
            <Card>
              <CardContent className="p-6">
                <p className="text-gray-600 mb-4">
                  Conformément au RGPD, vous disposez des droits suivants :
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-800 mb-2">✅ Droit d'accès</h4>
                    <p className="text-sm text-gray-600">Accéder à vos données personnelles</p>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-800 mb-2">✏️ Droit de rectification</h4>
                    <p className="text-sm text-gray-600">Corriger vos données inexactes</p>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-800 mb-2">🗑️ Droit à l'effacement</h4>
                    <p className="text-sm text-gray-600">Supprimer vos données ("droit à l'oubli")</p>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-800 mb-2">⏸️ Droit à la limitation</h4>
                    <p className="text-sm text-gray-600">Limiter le traitement de vos données</p>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-800 mb-2">📦 Droit à la portabilité</h4>
                    <p className="text-sm text-gray-600">Récupérer vos données dans un format structuré</p>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-800 mb-2">🚫 Droit d'opposition</h4>
                    <p className="text-sm text-gray-600">Vous opposer au traitement de vos données</p>
                  </div>
                </div>
                <p className="text-gray-600 mt-4">
                  Pour exercer ces droits, contactez-nous à : <strong>privacy@eduskile.com</strong>
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Sécurité */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-gradient-to-br from-blue-100 to-purple-100 p-3 rounded-lg">
                <Lock className="w-6 h-6 text-blue-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-800">4. Sécurité des données</h2>
            </div>
            
            <Card>
              <CardContent className="p-6">
                <p className="text-gray-600 leading-relaxed mb-4">
                  Nous mettons en œuvre des mesures de sécurité techniques et organisationnelles appropriées 
                  pour protéger vos données personnelles contre la perte, l'utilisation abusive, l'accès non autorisé, 
                  la divulgation, l'altération ou la destruction.
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-600">
                  <li>Cryptage SSL/TLS pour toutes les communications</li>
                  <li>Mots de passe cryptés avec algorithmes de hachage sécurisés</li>
                  <li>Serveurs sécurisés avec pare-feu et protection anti-intrusion</li>
                  <li>Accès aux données limité aux employés autorisés uniquement</li>
                  <li>Sauvegardes régulières et plan de récupération des données</li>
                  <li>Audits de sécurité réguliers</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Cookies */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-gradient-to-br from-blue-100 to-purple-100 p-3 rounded-lg">
                <Globe className="w-6 h-6 text-blue-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-800">5. Cookies</h2>
            </div>
            
            <Card>
              <CardContent className="p-6">
                <p className="text-gray-600 leading-relaxed mb-4">
                  Nous utilisons des cookies et technologies similaires pour améliorer votre expérience sur notre plateforme.
                </p>
                <div className="space-y-3">
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">Cookies essentiels</h4>
                    <p className="text-sm text-gray-600">Nécessaires au fonctionnement de la plateforme (authentification, sécurité)</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">Cookies de performance</h4>
                    <p className="text-sm text-gray-600">Analysent l'utilisation pour améliorer nos services</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">Cookies de personnalisation</h4>
                    <p className="text-sm text-gray-600">Mémorisent vos préférences (langue, thème, etc.)</p>
                  </div>
                </div>
                <p className="text-gray-600 mt-4">
                  Vous pouvez gérer vos préférences de cookies à tout moment dans les paramètres de votre navigateur.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Contact */}
          <Card className="bg-gradient-to-br from-blue-50 to-purple-50 border-2 border-blue-200">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-4 text-gray-800">Contact</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Pour toute question concernant cette politique de confidentialité ou pour exercer vos droits, 
                vous pouvez nous contacter :
              </p>
              <ul className="space-y-2 text-gray-600">
                <li><strong>Email :</strong> privacy@eduskile.com</li>
                <li><strong>Adresse :</strong> {APP_TITLE}, 123 Avenue de l'Innovation, 75001 Paris, France</li>
                <li><strong>Délégué à la Protection des Données (DPO) :</strong> dpo@eduskile.com</li>
              </ul>
              <p className="text-gray-600 mt-4 text-sm">
                Vous avez également le droit de déposer une plainte auprès de la Commission Nationale de l'Informatique 
                et des Libertés (CNIL) si vous estimez que vos droits ne sont pas respectés.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}

