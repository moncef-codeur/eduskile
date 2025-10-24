import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { APP_TITLE, getLoginUrl } from "@/const";
import { Link } from "wouter";
import { Check, X, Sparkles, Zap, Crown, ArrowRight, Users, BookOpen, Award, Video, MessageCircle, TrendingUp } from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";

export default function Pricing() {
  const { isAuthenticated } = useAuth();

  const plans = [
    {
      name: "Gratuit",
      price: "0",
      period: "mois",
      description: "Parfait pour découvrir la plateforme",
      icon: BookOpen,
      color: "text-gray-600",
      bgColor: "bg-gray-100",
      features: [
        { text: "Accès à 5 formations gratuites", included: true },
        { text: "Vidéos en qualité SD", included: true },
        { text: "Certificats de base", included: true },
        { text: "Support par email", included: true },
        { text: "Accès aux forums", included: true },
        { text: "Contenu premium", included: false },
        { text: "Téléchargement hors ligne", included: false },
        { text: "Support prioritaire", included: false },
      ],
      cta: "Commencer gratuitement",
      popular: false,
    },
    {
      name: "Premium",
      price: "29",
      period: "mois",
      description: "Pour les apprenants sérieux",
      icon: Zap,
      color: "text-blue-600",
      bgColor: "bg-gradient-to-br from-blue-600 to-purple-600",
      features: [
        { text: "Accès illimité à toutes les formations", included: true },
        { text: "Vidéos en qualité HD/4K", included: true },
        { text: "Certificats professionnels", included: true },
        { text: "Téléchargement hors ligne", included: true },
        { text: "Support prioritaire 24/7", included: true },
        { text: "Projets pratiques exclusifs", included: true },
        { text: "Mentorat personnalisé", included: false },
        { text: "Accès aux masterclass", included: false },
      ],
      cta: "Commencer l'essai gratuit",
      popular: true,
    },
    {
      name: "Entreprise",
      price: "99",
      period: "mois",
      description: "Pour les équipes et organisations",
      icon: Crown,
      color: "text-purple-600",
      bgColor: "bg-gradient-to-br from-purple-600 to-pink-600",
      features: [
        { text: "Tout du plan Premium", included: true },
        { text: "Licences multiples (jusqu'à 50)", included: true },
        { text: "Mentorat personnalisé", included: true },
        { text: "Accès aux masterclass exclusives", included: true },
        { text: "Tableau de bord d'équipe", included: true },
        { text: "Rapports et analytics avancés", included: true },
        { text: "Formations sur mesure", included: true },
        { text: "Account manager dédié", included: true },
      ],
      cta: "Contactez-nous",
      popular: false,
    },
  ];

  const benefits = [
    {
      icon: Video,
      title: "Contenu de qualité",
      description: "Des vidéos HD produites par des experts reconnus"
    },
    {
      icon: Award,
      title: "Certificats reconnus",
      description: "Valorisez vos compétences avec des certifications officielles"
    },
    {
      icon: Users,
      title: "Communauté active",
      description: "Échangez avec des milliers d'apprenants passionnés"
    },
    {
      icon: TrendingUp,
      title: "Suivi personnalisé",
      description: "Progressez à votre rythme avec un accompagnement adapté"
    },
  ];

  const faqs = [
    {
      question: "Puis-je changer de plan à tout moment ?",
      answer: "Oui, vous pouvez upgrader ou downgrader votre abonnement à tout moment. Les changements prennent effet immédiatement."
    },
    {
      question: "Y a-t-il une période d'essai ?",
      answer: "Oui, le plan Premium offre 14 jours d'essai gratuit sans engagement. Aucune carte bancaire n'est requise."
    },
    {
      question: "Les certificats sont-ils reconnus ?",
      answer: "Oui, nos certificats sont reconnus par de nombreuses entreprises et peuvent être ajoutés à votre profil LinkedIn."
    },
    {
      question: "Puis-je annuler mon abonnement ?",
      answer: "Oui, vous pouvez annuler votre abonnement à tout moment depuis votre espace personnel. Aucun frais d'annulation."
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-lg sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-2 rounded-lg">
              <BookOpen className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {APP_TITLE}
            </h1>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/">
              <a className="text-sm font-medium hover:text-primary transition-colors">Accueil</a>
            </Link>
            <Link href="/courses">
              <a className="text-sm font-medium hover:text-primary transition-colors">Formations</a>
            </Link>
            <Link href="/pricing">
              <a className="text-sm font-medium text-primary">Tarifs</a>
            </Link>
            {!isAuthenticated && (
              <Button asChild className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                <a href={getLoginUrl()}>Connexion</a>
              </Button>
            )}
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-20 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <Badge className="mb-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white border-none px-4 py-2 text-sm">
              <Sparkles className="w-4 h-4 mr-2 inline" />
              Tarifs transparents et flexibles
            </Badge>
            
            <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Choisissez le plan qui vous convient
            </h2>
            
            <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
              Accédez à des centaines de formations professionnelles et développez vos compétences à votre rythme
            </p>

            <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
              <Check className="w-5 h-5 text-green-600" />
              <span>14 jours d'essai gratuit</span>
              <span className="mx-2">•</span>
              <Check className="w-5 h-5 text-green-600" />
              <span>Sans engagement</span>
              <span className="mx-2">•</span>
              <Check className="w-5 h-5 text-green-600" />
              <span>Annulation à tout moment</span>
            </div>
          </div>
        </div>
      </section>

      {/* Plans de tarification */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {plans.map((plan, index) => (
              <Card 
                key={index}
                className={`relative border-2 transition-all duration-300 ${
                  plan.popular 
                    ? 'border-blue-600 shadow-2xl scale-105 md:scale-110' 
                    : 'border-gray-200 hover:border-blue-300 hover:shadow-lg'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-gradient-to-r from-blue-600 to-purple-600 text-white border-none px-6 py-2">
                      ⭐ Plus populaire
                    </Badge>
                  </div>
                )}

                <CardHeader className="text-center pb-8 pt-8">
                  <div className={`mx-auto w-16 h-16 rounded-full flex items-center justify-center mb-4 ${
                    plan.popular ? plan.bgColor : plan.bgColor
                  }`}>
                    <plan.icon className={`h-8 w-8 ${plan.popular ? 'text-white' : plan.color}`} />
                  </div>
                  
                  <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
                  <CardDescription className="text-base mb-6">{plan.description}</CardDescription>
                  
                  <div className="mb-6">
                    <div className="flex items-baseline justify-center gap-2">
                      <span className="text-5xl font-bold">{plan.price}€</span>
                      <span className="text-gray-500">/ {plan.period}</span>
                    </div>
                  </div>

                  <Button 
                    asChild 
                    className={`w-full ${
                      plan.popular 
                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700' 
                        : 'bg-gray-900 hover:bg-gray-800'
                    }`}
                    size="lg"
                  >
                    <a href={isAuthenticated ? '#' : getLoginUrl()} className="flex items-center justify-center gap-2">
                      {plan.cta}
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </Button>
                </CardHeader>

                <CardContent>
                  <ul className="space-y-4">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-3">
                        {feature.included ? (
                          <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        ) : (
                          <X className="w-5 h-5 text-gray-300 flex-shrink-0 mt-0.5" />
                        )}
                        <span className={feature.included ? 'text-gray-700' : 'text-gray-400'}>
                          {feature.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Avantages */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold mb-4">Pourquoi choisir Eduskile ?</h3>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Une plateforme complète pour votre développement professionnel
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {benefits.map((benefit, index) => (
              <Card key={index} className="border-none shadow-lg hover:shadow-xl transition-shadow text-center">
                <CardHeader>
                  <div className="mx-auto bg-gradient-to-br from-blue-100 to-purple-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                    <benefit.icon className="h-8 w-8 text-blue-600" />
                  </div>
                  <CardTitle className="text-lg">{benefit.title}</CardTitle>
                  <CardDescription className="text-base">{benefit.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold mb-4">Questions fréquentes</h3>
            <p className="text-xl text-gray-600">Tout ce que vous devez savoir sur nos offres</p>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {faqs.map((faq, index) => (
              <Card key={index} className="border-none shadow-lg">
                <CardHeader>
                  <CardTitle className="text-lg">{faq.question}</CardTitle>
                  <CardDescription className="text-base text-gray-600 mt-2">
                    {faq.answer}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-4xl font-bold mb-6">
              Prêt à commencer votre parcours ?
            </h3>
            <p className="text-xl mb-10 text-blue-100">
              Rejoignez des milliers d'apprenants qui développent leurs compétences avec Eduskile
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild className="px-8 py-6 text-lg">
                <a href={getLoginUrl()} className="flex items-center gap-2">
                  Essai gratuit 14 jours
                  <ArrowRight className="w-5 h-5" />
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild className="px-8 py-6 text-lg border-2 border-white text-white hover:bg-white hover:text-blue-600">
                <Link href="/courses">
                  <a>Voir les formations</a>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="container mx-auto px-4">
          <div className="text-center text-sm text-gray-400">
            © 2025 {APP_TITLE}. Tous droits réservés.
          </div>
        </div>
      </footer>
    </div>
  );
}

