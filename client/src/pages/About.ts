import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { APP_TITLE, getLoginUrl } from "@/const";
import { Link } from "wouter";
import { 
  BookOpen, Users, Award, TrendingUp, Globe, Target, Heart, Lightbulb,
  Rocket, Shield, Sparkles, CheckCircle2, ArrowRight
} from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";

export default function About() {
  const { isAuthenticated } = useAuth();

  const stats = [
    { value: "205+", label: "Formations disponibles", icon: BookOpen },
    { value: "12,500+", label: "Étudiants actifs", icon: Users },
    { value: "8,200+", label: "Certificats délivrés", icon: Award },
    { value: "4.8/5", label: "Note moyenne", icon: TrendingUp },
  ];

  const values = [
    {
      icon: Target,
      title: "Excellence pédagogique",
      description: "Nous créons des contenus de qualité exceptionnelle, conçus par des experts reconnus dans leur domaine. Chaque formation est soigneusement élaborée pour garantir un apprentissage optimal et des résultats concrets."
    },
    {
      icon: Heart,
      title: "Passion pour l'éducation",
      description: "L'éducation est au cœur de notre mission. Nous croyons fermement que l'apprentissage continu est la clé du succès personnel et professionnel. Notre équipe travaille chaque jour pour rendre l'éducation accessible à tous."
    },
    {
      icon: Lightbulb,
      title: "Innovation constante",
      description: "Nous investissons dans les dernières technologies éducatives pour offrir une expérience d'apprentissage moderne et engageante. IA, gamification, réalité virtuelle : nous explorons toutes les possibilités."
    },
    {
      icon: Shield,
      title: "Engagement qualité",
      description: "Chaque formation est rigoureusement testée et évaluée par nos étudiants. Nous garantissons la qualité de nos contenus et nous nous engageons à améliorer continuellement notre plateforme."
    },
  ];

  const team = [
    {
      name: "Sophie Dubois",
      role: "CEO & Co-fondatrice",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop",
      bio: "15 ans d'expérience dans l'EdTech. Diplômée de HEC Paris et passionnée par l'innovation pédagogique."
    },
    {
      name: "Marc Laurent",
      role: "CTO & Co-fondateur",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop",
      bio: "Expert en IA et machine learning. Ancien lead developer chez Google, spécialisé dans les systèmes d'apprentissage adaptatif."
    },
    {
      name: "Fatima El Amrani",
      role: "Directrice Pédagogique",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop",
      bio: "Docteure en sciences de l'éducation. 20 ans d'expérience dans la conception de programmes de formation innovants."
    },
    {
      name: "Thomas Martin",
      role: "Directeur Marketing",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&h=300&fit=crop",
      bio: "Spécialiste du marketing digital et de la croissance. A accompagné plusieurs startups EdTech vers le succès."
    },
  ];

  const milestones = [
    {
      year: "2020",
      title: "Création d'Eduskile",
      description: "Lancement de la plateforme avec 20 formations dans le domaine du développement web"
    },
    {
      year: "2021",
      title: "Expansion internationale",
      description: "Ouverture aux marchés européens et africains. Ajout de formations en anglais et arabe"
    },
    {
      year: "2022",
      title: "10,000 étudiants",
      description: "Franchissement du cap des 10,000 étudiants actifs et lancement de 100+ nouvelles formations"
    },
    {
      year: "2023",
      title: "Levée de fonds Série A",
      description: "Levée de 5M€ pour accélérer le développement et l'innovation pédagogique"
    },
    {
      year: "2024",
      title: "IA et personnalisation",
      description: "Intégration de l'IA pour des parcours d'apprentissage personnalisés et adaptatifs"
    },
    {
      year: "2025",
      title: "Leader EdTech",
      description: "Reconnaissance comme leader de l'EdTech francophone avec 205+ formations et 12,500+ étudiants"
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
            <Link href="/about">
              <a className="text-sm font-medium text-primary">À propos</a>
            </Link>
            <Link href="/pricing">
              <a className="text-sm font-medium hover:text-primary transition-colors">Tarifs</a>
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
      <section className="relative bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white border-none px-4 py-2 text-sm">
              <Sparkles className="w-4 h-4 mr-2 inline" />
              Notre histoire
            </Badge>
            
            <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Révolutionner l'apprentissage en ligne
            </h2>
            
            <p className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
              Depuis 2020, Eduskile accompagne des milliers d'apprenants dans leur développement professionnel. 
              Notre mission est de rendre l'éducation de qualité accessible à tous, partout dans le monde.
            </p>
          </div>
        </div>
      </section>

      {/* Statistiques */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {stats.map((stat, index) => (
              <Card key={index} className="border-none shadow-lg hover:shadow-xl transition-shadow text-center">
                <CardHeader>
                  <div className="mx-auto bg-gradient-to-br from-blue-100 to-purple-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                    <stat.icon className="h-8 w-8 text-blue-600" />
                  </div>
                  <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                    {stat.value}
                  </div>
                  <CardDescription className="text-base font-medium">{stat.label}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Notre mission */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <Badge className="mb-4" variant="secondary">
                  <Rocket className="w-4 h-4 mr-2 inline" />
                  Notre mission
                </Badge>
                <h3 className="text-4xl font-bold mb-6">
                  Démocratiser l'accès à l'éducation de qualité
                </h3>
                <div className="space-y-4 text-lg text-gray-600 leading-relaxed">
                  <p>
                    Chez Eduskile, nous croyons que chaque personne mérite d'avoir accès à une éducation de qualité, 
                    quel que soit son parcours, sa localisation ou ses moyens financiers.
                  </p>
                  <p>
                    Notre plateforme combine les meilleures pratiques pédagogiques avec les technologies les plus 
                    avancées pour offrir une expérience d'apprentissage engageante, personnalisée et efficace.
                  </p>
                  <p>
                    Nous travaillons avec des experts reconnus dans leurs domaines pour créer des formations qui 
                    répondent aux besoins réels du marché du travail et préparent nos étudiants aux défis de demain.
                  </p>
                </div>
                <div className="mt-8 space-y-3">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0" />
                    <span className="text-gray-700">Formations créées par des experts reconnus</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0" />
                    <span className="text-gray-700">Contenu actualisé régulièrement</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0" />
                    <span className="text-gray-700">Support et accompagnement personnalisé</span>
                  </div>
                </div>
              </div>
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=600&fit=crop" 
                  alt="Équipe collaborative"
                  className="rounded-2xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nos valeurs */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4" variant="secondary">
              <Heart className="w-4 h-4 mr-2 inline" />
              Nos valeurs
            </Badge>
            <h3 className="text-4xl font-bold mb-4">Ce qui nous guide au quotidien</h3>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Des principes forts qui définissent notre approche et notre engagement envers nos étudiants
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {values.map((value, index) => (
              <Card key={index} className="border-none shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
                <CardHeader>
                  <div className="bg-gradient-to-br from-blue-100 to-purple-100 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                    <value.icon className="h-7 w-7 text-blue-600" />
                  </div>
                  <CardTitle className="text-2xl mb-3">{value.title}</CardTitle>
                  <CardDescription className="text-base leading-relaxed text-gray-600">
                    {value.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Notre équipe */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4" variant="secondary">
              <Users className="w-4 h-4 mr-2 inline" />
              Notre équipe
            </Badge>
            <h3 className="text-4xl font-bold mb-4">Les visages derrière Eduskile</h3>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Une équipe passionnée et expérimentée, dédiée à votre réussite
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {team.map((member, index) => (
              <Card key={index} className="border-none shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 text-center">
                <CardHeader>
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-32 h-32 rounded-full mx-auto mb-4 object-cover ring-4 ring-blue-100"
                  />
                  <CardTitle className="text-xl mb-1">{member.name}</CardTitle>
                  <Badge variant="secondary" className="mb-4">{member.role}</Badge>
                  <CardDescription className="text-sm leading-relaxed">
                    {member.bio}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Notre parcours */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4" variant="secondary">
              <TrendingUp className="w-4 h-4 mr-2 inline" />
              Notre parcours
            </Badge>
            <h3 className="text-4xl font-bold mb-4">5 ans d'innovation et de croissance</h3>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              De startup à leader de l'EdTech francophone
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Ligne verticale */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-600 to-purple-600"></div>

              <div className="space-y-12">
                {milestones.map((milestone, index) => (
                  <div key={index} className="relative flex gap-8">
                    {/* Point sur la timeline */}
                    <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold shadow-lg z-10">
                      {milestone.year}
                    </div>

                    {/* Contenu */}
                    <Card className="flex-1 border-none shadow-lg hover:shadow-xl transition-shadow">
                      <CardHeader>
                        <CardTitle className="text-xl">{milestone.title}</CardTitle>
                        <CardDescription className="text-base">
                          {milestone.description}
                        </CardDescription>
                      </CardHeader>
                    </Card>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-4xl font-bold mb-6">
              Rejoignez l'aventure Eduskile
            </h3>
            <p className="text-xl mb-10 text-blue-100">
              Faites partie de notre communauté d'apprenants passionnés et développez vos compétences
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild className="px-8 py-6 text-lg">
                <Link href="/courses">
                  <a className="flex items-center gap-2">
                    Explorer les formations
                    <ArrowRight className="w-5 h-5" />
                  </a>
                </Link>
              </Button>
              {!isAuthenticated && (
                <Button size="lg" variant="outline" asChild className="px-8 py-6 text-lg border-2 border-white text-white hover:bg-white hover:text-blue-600">
                  <a href={getLoginUrl()}>Commencer gratuitement</a>
                </Button>
              )}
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

