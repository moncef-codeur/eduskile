import { Link } from "wouter";
import { Sparkles, Brain, Clock, Users, Trophy, Code, Lightbulb, Glasses, Video, Briefcase, Target, Wifi } from "lucide-react";

const innovations = [
  {
    id: "ia-adaptive",
    title: "IA Adaptive Learning",
    description: "L'IA qui adapte l'apprentissage réduit le temps de formation de 30%",
    icon: Brain,
    metrics: ["+45% réussite", "-30% temps", "87% complétion"],
    color: "from-blue-500 to-purple-500",
  },
  {
    id: "microlearning",
    title: "Microlearning & Spaced Repetition",
    description: "La science de la rétention : +80% de mémorisation",
    icon: Clock,
    metrics: ["+80% rétention", "+60% engagement", "15min/jour"],
    color: "from-purple-500 to-pink-500",
  },
  {
    id: "peer-learning",
    title: "Peer Learning & Mentorship",
    description: "La communauté augmente la rétention de 50%",
    icon: Users,
    metrics: ["+50% complétion", "+70% satisfaction", "2.3 invitations"],
    color: "from-pink-500 to-rose-500",
  },
  {
    id: "gamification",
    title: "Gamification Avancée",
    description: "XP, badges NFT, challenges et leaderboards",
    icon: Trophy,
    metrics: ["+85% engagement", "+120% temps", "4.5 sessions/sem"],
    color: "from-rose-500 to-orange-500",
  },
  {
    id: "labs-virtuels",
    title: "Laboratoires Virtuels",
    description: "Pratique immédiate sans installation",
    icon: Code,
    metrics: ["+300% pratique", "95% préfèrent", "0 installation"],
    color: "from-orange-500 to-yellow-500",
  },
  {
    id: "feedback-ia",
    title: "Feedback Instantané IA",
    description: "Corrections en temps réel avec GPT-4",
    icon: Lightbulb,
    metrics: ["+40% vitesse", "-60% frustration", "<1s feedback"],
    color: "from-yellow-500 to-green-500",
  },
  {
    id: "parcours",
    title: "Parcours Personnalisés",
    description: "Parcours sur-mesure par objectif",
    icon: Target,
    metrics: ["+65% atteinte", "-40% temps perdu", "4.7/5 satisfaction"],
    color: "from-green-500 to-teal-500",
  },
  {
    id: "vr-ar",
    title: "Réalité Virtuelle/Augmentée",
    description: "Apprentissage immersif VR/AR",
    icon: Glasses,
    metrics: ["+90% rétention", "+150% engagement", "5x pratique"],
    color: "from-teal-500 to-cyan-500",
  },
  {
    id: "social-learning",
    title: "Social Learning & Live",
    description: "Cours en direct et événements",
    icon: Video,
    metrics: ["+55% rétention", "3.8 événements/mois", "92% connectés"],
    color: "from-cyan-500 to-blue-500",
  },
  {
    id: "portfolio",
    title: "Portfolio Builder",
    description: "Portfolio automatique avec projets",
    icon: Briefcase,
    metrics: ["+80% employabilité", "+90% confiance", "3.2x callbacks"],
    color: "from-blue-500 to-indigo-500",
  },
  {
    id: "career",
    title: "Career Services",
    description: "75% trouvent un emploi en 3 mois",
    icon: Briefcase,
    metrics: ["75% embauche", "45K€ salaire", "+15% négociation"],
    color: "from-indigo-500 to-purple-500",
  },
  {
    id: "offline",
    title: "Offline-First Learning",
    description: "Apprentissage hors ligne accessible partout",
    icon: Wifi,
    metrics: ["+200% accessibilité", "40% sessions offline", "-80% data"],
    color: "from-purple-500 to-pink-500",
  },
];

export default function Innovations() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/">
            <a className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">E</span>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Eduskile
              </span>
            </a>
          </Link>
          <nav className="flex items-center gap-6">
            <Link href="/"><a className="text-gray-600 hover:text-blue-600">Accueil</a></Link>
            <Link href="/courses"><a className="text-gray-600 hover:text-blue-600">Formations</a></Link>
            <Link href="/innovations"><a className="text-blue-600 font-semibold">Innovations</a></Link>
            <Link href="/demo"><a className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-shadow">Démo</a></Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full mb-6">
            <Sparkles className="w-5 h-5" />
            <span className="font-semibold">12 Innovations Révolutionnaires</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            L'Avenir de l'Apprentissage
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Eduskile combine 12 innovations pédagogiques révolutionnaires pour garantir votre réussite et votre emploi.
            87% de taux de complétion vs 32% chez nos concurrents.
          </p>
          <div className="flex items-center justify-center gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-blue-600">87%</div>
              <div className="text-sm text-gray-600">Taux de complétion</div>
            </div>
            <div className="w-px h-12 bg-gray-300"></div>
            <div>
              <div className="text-4xl font-bold text-purple-600">75%</div>
              <div className="text-sm text-gray-600">Embauche en 3 mois</div>
            </div>
            <div className="w-px h-12 bg-gray-300"></div>
            <div>
              <div className="text-4xl font-bold text-pink-600">+300%</div>
              <div className="text-sm text-gray-600">Pratique vs théorie</div>
            </div>
          </div>
        </div>
      </section>

      {/* Innovations Grid */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {innovations.map((innovation) => {
              const Icon = innovation.icon;
              return (
                <Link key={innovation.id} href={`/innovations/${innovation.id}`}>
                  <a className="group block">
                    <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 h-full">
                      <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${innovation.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                      <h3 className="text-xl font-bold mb-2 text-gray-800 group-hover:text-blue-600 transition-colors">
                        {innovation.title}
                      </h3>
                      <p className="text-gray-600 mb-4 text-sm">
                        {innovation.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {innovation.metrics.map((metric, idx) => (
                          <span key={idx} className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-semibold">
                            {metric}
                          </span>
                        ))}
                      </div>
                      <div className="mt-4 flex items-center text-blue-600 font-semibold text-sm">
                        En savoir plus →
                      </div>
                    </div>
                  </a>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-3xl p-12 text-white">
          <h2 className="text-4xl font-bold mb-4">
            Prêt à Transformer Votre Carrière ?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Rejoignez 12 500+ étudiants qui ont déjà transformé leur vie professionnelle
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link href="/demo">
              <a className="px-8 py-4 bg-white text-blue-600 rounded-xl font-bold hover:shadow-2xl transition-shadow">
                Tester Gratuitement
              </a>
            </Link>
            <Link href="/tarifs">
              <a className="px-8 py-4 bg-white/20 backdrop-blur-sm text-white rounded-xl font-bold hover:bg-white/30 transition-colors">
                Voir les Tarifs
              </a>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

