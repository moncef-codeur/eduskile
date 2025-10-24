import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { APP_TITLE } from "@/const";
import { FileText, AlertCircle } from "lucide-react";

export default function Terms() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50">
      {/* Header */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <Badge className="mb-6 bg-white/20 text-white border-none px-4 py-2">
            <FileText className="w-4 h-4 mr-2 inline" />
            Conditions légales
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Conditions Générales d'Utilisation
          </h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Veuillez lire attentivement ces conditions avant d'utiliser {APP_TITLE}
          </p>
          <p className="text-sm text-blue-200 mt-4">
            Dernière mise à jour : 23 octobre 2025
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Acceptation */}
          <Card className="mb-8 border-2 border-blue-200">
            <CardContent className="p-8">
              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-br from-blue-100 to-purple-100 p-3 rounded-lg">
                  <AlertCircle className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold mb-4 text-gray-800">Acceptation des conditions</h2>
                  <p className="text-gray-600 leading-relaxed">
                    En accédant et en utilisant la plateforme {APP_TITLE}, vous acceptez d'être lié par les présentes 
                    Conditions Générales d'Utilisation (CGU). Si vous n'acceptez pas ces conditions, veuillez ne pas 
                    utiliser notre plateforme.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Sections */}
          <div className="space-y-8">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold mb-4 text-gray-800">1. Description du service</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  {APP_TITLE} est une plateforme e-learning qui propose des formations en ligne dans divers domaines. 
                  Nous offrons un accès à des cours vidéo, des quiz, des exercices pratiques et des certificats de réussite.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Nous nous réservons le droit de modifier, suspendre ou interrompre tout ou partie du service à tout moment, 
                  avec ou sans préavis.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold mb-4 text-gray-800">2. Inscription et compte utilisateur</h3>
                <ul className="list-disc list-inside space-y-3 text-gray-600">
                  <li>Vous devez avoir au moins 16 ans pour créer un compte</li>
                  <li>Vous devez fournir des informations exactes et complètes lors de l'inscription</li>
                  <li>Vous êtes responsable de la confidentialité de votre mot de passe</li>
                  <li>Vous êtes responsable de toutes les activités effectuées sous votre compte</li>
                  <li>Vous devez nous informer immédiatement de toute utilisation non autorisée de votre compte</li>
                  <li>Nous nous réservons le droit de suspendre ou supprimer votre compte en cas de violation des CGU</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold mb-4 text-gray-800">3. Abonnements et paiements</h3>
                <div className="space-y-4 text-gray-600">
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Plans d'abonnement</h4>
                    <p>Nous proposons plusieurs plans d'abonnement (Gratuit, Premium, Entreprise) avec des fonctionnalités différentes.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Facturation</h4>
                    <p>Les abonnements payants sont facturés mensuellement ou annuellement selon votre choix. Le paiement est prélevé automatiquement à chaque période de facturation.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Annulation</h4>
                    <p>Vous pouvez annuler votre abonnement à tout moment. L'annulation prendra effet à la fin de la période de facturation en cours.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Remboursement</h4>
                    <p>Nous offrons une garantie satisfait ou remboursé de 30 jours pour les nouveaux abonnements Premium et Entreprise.</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold mb-4 text-gray-800">4. Propriété intellectuelle</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Tous les contenus présents sur la plateforme (textes, images, vidéos, logos, graphiques, etc.) sont 
                  la propriété exclusive de {APP_TITLE} ou de ses partenaires et sont protégés par les lois sur la propriété intellectuelle.
                </p>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Vous ne pouvez pas :
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-600">
                  <li>Copier, reproduire ou distribuer le contenu sans autorisation</li>
                  <li>Modifier, adapter ou créer des œuvres dérivées</li>
                  <li>Utiliser le contenu à des fins commerciales</li>
                  <li>Télécharger ou enregistrer les vidéos (sauf fonctionnalité prévue)</li>
                  <li>Partager votre compte avec d'autres personnes</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold mb-4 text-gray-800">5. Utilisation acceptable</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Vous vous engagez à utiliser la plateforme de manière légale et appropriée. Il est interdit de :
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-600">
                  <li>Violer les lois applicables</li>
                  <li>Harceler, menacer ou intimider d'autres utilisateurs</li>
                  <li>Publier du contenu offensant, diffamatoire ou illégal</li>
                  <li>Tenter d'accéder de manière non autorisée à la plateforme</li>
                  <li>Utiliser des robots, scrapers ou autres outils automatisés</li>
                  <li>Perturber le fonctionnement de la plateforme</li>
                  <li>Usurper l'identité d'une autre personne</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold mb-4 text-gray-800">6. Certificats</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Les certificats délivrés par {APP_TITLE} attestent de la réussite d'une formation sur notre plateforme. 
                  Ils ne constituent pas un diplôme officiel reconnu par l'État, sauf mention contraire explicite.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Nous nous réservons le droit de révoquer un certificat en cas de fraude ou de violation des CGU.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold mb-4 text-gray-800">7. Limitation de responsabilité</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  {APP_TITLE} fournit la plateforme "en l'état" sans garantie d'aucune sorte. Nous ne garantissons pas que :
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-600 mb-4">
                  <li>Le service sera ininterrompu ou exempt d'erreurs</li>
                  <li>Les défauts seront corrigés</li>
                  <li>Le contenu est exact, complet ou à jour</li>
                </ul>
                <p className="text-gray-600 leading-relaxed">
                  Dans toute la mesure permise par la loi, {APP_TITLE} ne sera pas responsable des dommages directs, 
                  indirects, accessoires ou consécutifs résultant de l'utilisation ou de l'impossibilité d'utiliser la plateforme.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold mb-4 text-gray-800">8. Modifications des CGU</h3>
                <p className="text-gray-600 leading-relaxed">
                  Nous nous réservons le droit de modifier ces CGU à tout moment. Les modifications prendront effet dès leur 
                  publication sur la plateforme. Votre utilisation continue de la plateforme après la publication des modifications 
                  constitue votre acceptation des nouvelles CGU.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold mb-4 text-gray-800">9. Droit applicable et juridiction</h3>
                <p className="text-gray-600 leading-relaxed">
                  Les présentes CGU sont régies par le droit français. Tout litige relatif à l'interprétation ou à l'exécution 
                  des présentes sera soumis aux tribunaux compétents de Paris, France.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Contact */}
          <Card className="mt-8 bg-gradient-to-br from-blue-50 to-purple-50 border-2 border-blue-200">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-4 text-gray-800">Contact</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Pour toute question concernant ces Conditions Générales d'Utilisation, vous pouvez nous contacter :
              </p>
              <ul className="space-y-2 text-gray-600">
                <li><strong>Email :</strong> legal@eduskile.com</li>
                <li><strong>Adresse :</strong> {APP_TITLE}, 123 Avenue de l'Innovation, 75001 Paris, France</li>
                <li><strong>Support :</strong> support@eduskile.com</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}

