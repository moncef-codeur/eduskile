import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import {
  Brain, Clock, Users, Gamepad2, Microscope, MessageSquare,
  Route, Glasses, Radio, Briefcase, Wifi, Award
} from "lucide-react";

interface Innovation {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  color: string;
  bgGradient: string;
  metrics: string;
  status: "live" | "beta" | "coming";
  route: string;
}

const innovations: Innovation[] = [
  {
    id: "gamification",
    title: "Gamification Avancée",
    description: "Système de badges, XP, défis quotidiens et leaderboards pour motiver l'apprentissage",
    icon: Gamepad2,
    color: "text-purple-600",
    bgGradient: "from-purple-500/10 to-pink-500/10",
    metrics: "+45% engagement",
    status: "live",
    route: "/innovations/gamification"
  },
  {
    id: "portfolio",
    title: "Portfolio Automatique",
    description: "Génération automatique de portfolio professionnel avec projets et certifications",
    icon: Award,
    color: "text-blue-600",
    bgGradient: "from-blue-500/10 to-cyan-500/10",
    metrics: "75% emploi en 3 mois",
    status: "live",
    route: "/innovations/portfolio"
  },
  {
    id: "virtual-labs",
    title: "Laboratoires Virtuels",
    description: "IDE intégré et environnements de développement pour pratiquer en temps réel",
    icon: Microscope,
    color: "text-green-600",
    bgGradient: "from-green-500/10 to-emerald-500/10",
    metrics: "+60% pratique",
    status: "live",
    route: "/innovations/virtual-labs"
  },
  {
    id: "ai-adaptive",
    title: "IA Adaptative",
    description: "Parcours d'apprentissage personnalisé basé sur l'IA et l'analyse comportementale",
    icon: Brain,
    color: "text-indigo-600",
    bgGradient: "from-indigo-500/10 to-purple-500/10",
    metrics: "+87% réussite",
    status: "live",
    route: "/innovations/ai-adaptive"
  },
  {
    id: "peer-learning",
    title: "Peer Learning & Mentorat",
    description: "Mise en relation avec des mentors experts et apprentissage collaboratif",
    icon: Users,
    color: "text-orange-600",
    bgGradient: "from-orange-500/10 to-red-500/10",
    metrics: "10k+ mentors",
    status: "live",
    route: "/innovations/peer-learning"
  },
  {
    id: "career-services",
    title: "Services Carrière",
    description: "Préparation entretiens, CV intelligent et mise en relation avec recruteurs",
    icon: Briefcase,
    color: "text-teal-600",
    bgGradient: "from-teal-500/10 to-cyan-500/10",
    metrics: "500+ entreprises",
    status: "live",
    route: "/innovations/career-services"
  },
  {
    id: "microlearning",
    title: "Microlearning & Répétition Espacée",
    description: "Modules courts de 5-10min avec algorithme de répétition espacée scientifique",
    icon: Clock,
    color: "text-pink-600",
    bgGradient: "from-pink-500/10 to-rose-500/10",
    metrics: "-30% temps",
    status: "live",
    route: "/innovations/microlearning"
  },
  {
    id: "ai-feedback",
    title: "Feedback IA Instantané",
    description: "Correction automatique et feedback personnalisé en temps réel",
    icon: MessageSquare,
    color: "text-yellow-600",
    bgGradient: "from-yellow-500/10 to-amber-500/10",
    metrics: "< 2 sec",
    status: "live",
    route: "/innovations/ai-feedback"
  },
  {
    id: "personalized-paths",
    title: "Parcours Personnalisés",
    description: "Création de parcours sur-mesure selon objectifs et niveau",
    icon: Route,
    color: "text-violet-600",
    bgGradient: "from-violet-500/10 to-purple-500/10",
    metrics: "1000+ parcours",
    status: "live",
    route: "/innovations/personalized-paths"
  },
  {
    id: "social-learning",
    title: "Social Learning & Live",
    description: "Cours en direct, forums communautaires et apprentissage social",
    icon: Radio,
    color: "text-red-600",
    bgGradient: "from-red-500/10 to-pink-500/10",
    metrics: "50+ lives/jour",
    status: "live",
    route: "/innovations/social-learning"
  },
  {
    id: "offline-learning",
    title: "Apprentissage Hors-ligne",
    description: "Téléchargement de cours et synchronisation automatique",
    icon: Wifi,
    color: "text-gray-600",
    bgGradient: "from-gray-500/10 to-slate-500/10",
    metrics: "100% mobile",
    status: "live",
    route: "/innovations/offline-learning"
  },
  {
    id: "vr-ar",
    title: "VR/AR Learning",
    description: "Expériences immersives en réalité virtuelle et augmentée",
    icon: Glasses,
    color: "text-cyan-600",
    bgGradient: "from-cyan-500/10 to-blue-500/10",
    metrics: "Immersion 360°",
    status: "live",
    route: "/innovations/vr-learning"
  }
];

const statusConfig = {
  live: { label: "En production", color: "bg-green-500" },
  beta: { label: "Bêta", color: "bg-yellow-500" },
  coming: { label: "Bientôt", color: "bg-gray-400" }
};

export default function InnovationsHub() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center space-y-4">
            <Badge className="bg-white/20 text-white border-white/30 mb-4">
              12 Innovations Révolutionnaires
            </Badge>
            <h1 className="text-5xl font-bold mb-4">
              L'Avenir de l'Éducation
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Découvrez nos 12 innovations pédagogiques qui transforment l'apprentissage 
              et multiplient par 2,7x le taux de réussite des apprenants
            </p>
            <div className="flex justify-center gap-8 mt-8 text-center">
              <div>
                <div className="text-4xl font-bold">87%</div>
                <div className="text-blue-200">Taux de complétion</div>
              </div>
              <div>
                <div className="text-4xl font-bold">-30%</div>
                <div className="text-blue-200">Temps d'apprentissage</div>
              </div>
              <div>
                <div className="text-4xl font-bold">+45%</div>
                <div className="text-blue-200">Taux de réussite</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Innovations Grid */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {innovations.map((innovation) => {
            const Icon = innovation.icon;
            const statusInfo = statusConfig[innovation.status];
            
            return (
              <Card 
                key={innovation.id}
                className={`relative overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border-2 hover:border-blue-300 bg-gradient-to-br ${innovation.bgGradient}`}
              >
                <CardHeader>
                  <div className="flex items-start justify-between mb-3">
                    <div className={`p-3 rounded-xl bg-white shadow-lg ${innovation.color}`}>
                      <Icon className="w-8 h-8" />
                    </div>
                    <Badge className={`${statusInfo.color} text-white border-0`}>
                      {statusInfo.label}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl font-bold">
                    {innovation.title}
                  </CardTitle>
                  <CardDescription className="text-base">
                    {innovation.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="font-semibold">
                      {innovation.metrics}
                    </Badge>
                    <Link href={innovation.route}>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        className="hover:bg-white/50"
                      >
                        Découvrir →
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0 shadow-2xl">
            <CardContent className="py-12">
              <h2 className="text-3xl font-bold mb-4">
                Prêt à révolutionner votre apprentissage ?
              </h2>
              <p className="text-xl text-blue-100 mb-6 max-w-2xl mx-auto">
                Rejoignez plus de 50 000 apprenants qui ont déjà transformé leur carrière 
                grâce à nos innovations pédagogiques
              </p>
              <div className="flex gap-4 justify-center">
                <Link href="/courses">
                  <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
                    Explorer les formations
                  </Button>
                </Link>
                <Link href="/pricing">
                  <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                    Voir les tarifs
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

