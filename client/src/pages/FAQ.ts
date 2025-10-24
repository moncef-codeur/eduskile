import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { APP_TITLE } from "@/const";
import { HelpCircle, ChevronDown, MessageCircle, Mail } from "lucide-react";
import { useState } from "react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      category: "Général",
      questions: [
        {
          question: "Puis-je accéder aux cours depuis mon mobile ?",
          answer: "Oui ! Eduskile est entièrement responsive et fonctionne parfaitement sur tous les appareils : smartphones, tablettes et ordinateurs. Vous pouvez apprendre où vous voulez, quand vous voulez. Nous proposons également une application mobile native (iOS et Android) pour une expérience optimale."
        },
        {
          question: "Les formations sont-elles disponibles en plusieurs langues ?",
          answer: "Oui, nos formations sont disponibles en français, anglais, espagnol et arabe. Chaque cours indique les langues disponibles. Nous ajoutons régulièrement de nouvelles langues en fonction de la demande de notre communauté."
        },
        {
          question: "Combien de temps ai-je accès aux formations ?",
          answer: "Avec un abonnement Premium ou Entreprise, vous avez un accès illimité à vie à toutes les formations. Même après avoir terminé un cours, vous pouvez y revenir à tout moment pour réviser. Le plan Gratuit offre un accès limité à 5 formations."
        }
      ]
    },
    {
      category: "Paiement & Tarifs",
      questions: [
        {
          question: "Quels modes de paiement acceptez-vous ?",
          answer: "Nous acceptons toutes les cartes bancaires (Visa, Mastercard, American Express), PayPal, et les virements bancaires pour les entreprises. Tous les paiements sont sécurisés et cryptés via notre partenaire Stripe."
        },
        {
          question: "Puis-je annuler mon abonnement à tout moment ?",
          answer: "Oui, vous pouvez annuler votre abonnement à tout moment depuis votre espace personnel. Aucune pénalité n'est appliquée. Vous continuerez à avoir accès aux formations jusqu'à la fin de votre période de facturation en cours."
        },
        {
          question: "Proposez-vous une période d'essai gratuite ?",
          answer: "Oui ! Nous offrons 7 jours d'essai gratuit pour le plan Premium. Vous pouvez tester toutes les fonctionnalités sans engagement. Aucune carte bancaire n'est requise pour l'essai gratuit."
        },
        {
          question: "Y a-t-il des réductions pour les étudiants ou les entreprises ?",
          answer: "Oui, nous offrons 30% de réduction pour les étudiants (sur présentation d'une carte étudiante valide) et des tarifs spéciaux pour les entreprises avec des licences multiples. Contactez-nous à entreprise@eduskile.com pour un devis personnalisé."
        }
      ]
    },
    {
      category: "Certificats & Diplômes",
      questions: [
        {
          question: "Les certificats sont-ils reconnus ?",
          answer: "Oui, nos certificats sont reconnus par de nombreuses entreprises et institutions. Chaque certificat est vérifié en ligne via un numéro unique et peut être partagé sur LinkedIn. Nos formations sont conçues par des experts reconnus dans leur domaine."
        },
        {
          question: "Comment obtenir mon certificat ?",
          answer: "Pour obtenir votre certificat, vous devez compléter 100% du cours et réussir l'évaluation finale avec un score minimum de 70%. Le certificat est généré automatiquement et disponible en téléchargement (PDF) dans votre espace personnel."
        },
        {
          question: "Puis-je ajouter mon certificat sur LinkedIn ?",
          answer: "Absolument ! Chaque certificat contient un bouton de partage direct vers LinkedIn. Vous pouvez également télécharger le certificat en PDF et l'ajouter manuellement à votre profil professionnel."
        }
      ]
    },
    {
      category: "Support & Assistance",
      questions: [
        {
          question: "Comment contacter le support technique ?",
          answer: "Notre équipe support est disponible 24/7 via le chat en direct (icône en bas à droite), par email à support@eduskile.com, ou par téléphone au +33 1 23 45 67 89. Nous répondons généralement sous 2 heures maximum."
        },
        {
          question: "Que faire si je rencontre un problème technique ?",
          answer: "Contactez immédiatement notre support via le chat en direct. Notre équipe technique vous aidera à résoudre le problème rapidement. Nous avons également une base de connaissances complète avec des tutoriels vidéo pour les problèmes courants."
        },
        {
          question: "Puis-je demander un remboursement ?",
          answer: "Oui, nous offrons une garantie satisfait ou remboursé de 30 jours. Si vous n'êtes pas satisfait de nos formations, contactez-nous et nous vous rembourserons intégralement, sans poser de questions."
        }
      ]
    },
    {
      category: "Entreprises & Équipes",
      questions: [
        {
          question: "Proposez-vous des formations pour les entreprises ?",
          answer: "Oui ! Notre plan Entreprise est conçu spécifiquement pour les équipes. Il inclut des licences multiples, un tableau de bord administrateur pour suivre la progression de vos employés, des rapports détaillés, et un support dédié. Contactez-nous pour un devis personnalisé."
        },
        {
          question: "Peut-on créer des formations personnalisées pour notre entreprise ?",
          answer: "Oui, nous proposons un service de création de formations sur mesure pour les entreprises. Notre équipe pédagogique travaillera avec vous pour développer des contenus adaptés à vos besoins spécifiques. Contactez entreprise@eduskile.com pour plus d'informations."
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50">
      {/* Header */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <Badge className="mb-6 bg-white/20 text-white border-none px-4 py-2">
            <HelpCircle className="w-4 h-4 mr-2 inline" />
            Centre d'aide
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Questions Fréquentes (FAQ)
          </h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Trouvez rapidement des réponses à vos questions sur {APP_TITLE}
          </p>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          {faqs.map((category, categoryIndex) => (
            <div key={categoryIndex} className="mb-12">
              <h2 className="text-3xl font-bold mb-6 text-gray-800">
                {category.category}
              </h2>
              <div className="space-y-4">
                {category.questions.map((faq, questionIndex) => {
                  const globalIndex = categoryIndex * 100 + questionIndex;
                  const isOpen = openIndex === globalIndex;
                  
                  return (
                    <Card 
                      key={questionIndex}
                      className="border-2 hover:border-purple-300 transition-all cursor-pointer"
                      onClick={() => setOpenIndex(isOpen ? null : globalIndex)}
                    >
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-lg flex items-center gap-3">
                            <div className="bg-gradient-to-br from-blue-100 to-purple-100 p-2 rounded-lg">
                              <HelpCircle className="w-5 h-5 text-blue-600" />
                            </div>
                            {faq.question}
                          </CardTitle>
                          <ChevronDown 
                            className={`w-6 h-6 text-gray-400 transition-transform ${
                              isOpen ? 'transform rotate-180' : ''
                            }`}
                          />
                        </div>
                      </CardHeader>
                      {isOpen && (
                        <CardContent>
                          <p className="text-gray-600 leading-relaxed">
                            {faq.answer}
                          </p>
                        </CardContent>
                      )}
                    </Card>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Support */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Vous n'avez pas trouvé votre réponse ?
          </h2>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            Notre équipe support est là pour vous aider 24/7
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-6 text-lg font-semibold">
              <MessageCircle className="w-5 h-5 mr-2" />
              Chat en direct
            </Button>
            <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white/10 px-8 py-6 text-lg font-semibold">
              <Mail className="w-5 h-5 mr-2" />
              Envoyer un email
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

