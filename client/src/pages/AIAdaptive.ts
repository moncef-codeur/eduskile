import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { Link } from "wouter";
import {
  Brain, Target, TrendingUp, BookOpen, Clock, Zap, CheckCircle,
  AlertCircle, ArrowRight, BarChart3, Lightbulb, Rocket
} from "lucide-react";

export default function AIAdaptive() {
  const { user, isAuthenticated } = useAuth();
  const [selectedTab, setSelectedTab] = useState("overview");

  // Récupérer les données d'IA adaptative
  const { data: profile } = trpc.aiAdaptive.getMyProfile.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  const { data: recommendations } = trpc.aiAdaptive.getRecommendations.useQuery(
    { limit: 5 },
    { enabled: isAuthenticated }
  );

  const { data: adaptivePaths } = trpc.aiAdaptive.getMyAdaptivePaths.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  const { data: topicPerformance } = trpc.aiAdaptive.getTopicPerformance.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  // Données mockées pour la démo
  const mockProfile = {
    learningStyle: "visual",
    pace: "fast",
    difficultyPreference: "adaptive",
    preferredTimeOfDay: "morning",
    averageSessionDuration: 45,
    strengths: JSON.stringify(["Python", "React", "Databases"]),
    weaknesses: JSON.stringify(["DevOps", "System Design"]),
    goals: JSON.stringify(["Become Senior Developer", "Learn Cloud Architecture"]),
  };

  const mockRecommendations = [
    {
      id: "1",
      courseId: "course_1",
      score: "95",
      reason: "Basé sur votre maîtrise de Python et votre intérêt pour l'IA",
      status: "pending",
      title: "Machine Learning Avancé",
    },
    {
      id: "2",
      courseId: "course_2",
      score: "88",
      reason: "Complète vos compétences React avec Next.js",
      status: "pending",
      title: "Full Stack avec Next.js",
    },
    {
      id: "3",
      courseId: "course_3",
      score: "82",
      reason: "Essentiel pour votre objectif d'architecture système",
      status: "pending",
      title: "System Design Masterclass",
    },
  ];

  const mockPaths = [
    {
      id: "path_1",
      title: "Devenir Expert en IA & Machine Learning",
      description: "Parcours complet pour maîtriser l'IA et le ML",
      targetSkill: "AI & Machine Learning",
      estimatedDuration: 120,
      difficulty: "hard",
      progress: "35",
      courses: JSON.stringify(["course_1", "course_2", "course_3"]),
      isActive: "yes",
      createdAt: new Date("2025-10-01"),
    },
    {
      id: "path_2",
      title: "Full Stack Developer Senior",
      description: "Progression vers le niveau senior en développement",
      targetSkill: "Full Stack Development",
      estimatedDuration: 90,
      difficulty: "medium",
      progress: "60",
      courses: JSON.stringify(["course_4", "course_5"]),
      isActive: "yes",
      createdAt: new Date("2025-09-15"),
    },
  ];

  const mockTopicPerformance = [
    { id: "1", userId: "user_1", topic: "Python", masteryLevel: "92", questionsAnswered: 150, correctAnswers: 138 },
    { id: "2", userId: "user_1", topic: "React", masteryLevel: "88", questionsAnswered: 120, correctAnswers: 105 },
    { id: "3", userId: "user_1", topic: "Databases", masteryLevel: "85", questionsAnswered: 95, correctAnswers: 80 },
    { id: "4", userId: "user_1", topic: "DevOps", masteryLevel: "45", questionsAnswered: 40, correctAnswers: 18 },
    { id: "5", userId: "user_1", topic: "System Design", masteryLevel: "52", questionsAnswered: 35, correctAnswers: 18 },
  ];

  const currentProfile = profile || mockProfile;
  const currentRecommendations = recommendations || mockRecommendations;
  const currentPaths = adaptivePaths || mockPaths;
  const currentPerformance = topicPerformance || mockTopicPerformance;

  const strengths = currentProfile.strengths ? JSON.parse(currentProfile.strengths) : [];
  const weaknesses = currentProfile.weaknesses ? JSON.parse(currentProfile.weaknesses) : [];
  const goals = currentProfile.goals ? JSON.parse(currentProfile.goals) : [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white">
        <div className="container mx-auto px-4 py-12">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
                <Brain className="w-10 h-10" />
                IA Adaptative
              </h1>
              <p className="text-xl text-indigo-100">
                Parcours d'apprentissage personnalisé par IA
              </p>
            </div>
            <Link href="/innovations">
              <Button variant="outline" className="bg-white/10 border-white/30 text-white hover:bg-white/20">
                ← Retour aux innovations
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Profil d'apprentissage */}
        <Card className="mb-8 bg-gradient-to-br from-indigo-50 to-purple-50 border-indigo-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-indigo-600" />
              Votre Profil d'Apprentissage
            </CardTitle>
            <CardDescription>
              Basé sur votre historique et vos préférences
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white p-4 rounded-lg">
                <p className="text-sm text-gray-500 mb-1">Style d'apprentissage</p>
                <p className="font-bold text-lg capitalize">{currentProfile.learningStyle}</p>
                <p className="text-xs text-gray-400 mt-1">Visuel, auditif, kinesthésique...</p>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <p className="text-sm text-gray-500 mb-1">Rythme</p>
                <p className="font-bold text-lg capitalize">{currentProfile.pace}</p>
                <p className="text-xs text-gray-400 mt-1">Lent, moyen, rapide</p>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <p className="text-sm text-gray-500 mb-1">Difficulté préférée</p>
                <p className="font-bold text-lg capitalize">{currentProfile.difficultyPreference}</p>
                <p className="text-xs text-gray-400 mt-1">Adaptative</p>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <p className="text-sm text-gray-500 mb-1">Meilleur moment</p>
                <p className="font-bold text-lg capitalize">{currentProfile.preferredTimeOfDay}</p>
                <p className="text-xs text-gray-400 mt-1">Matin, après-midi...</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              <div>
                <p className="text-sm font-semibold text-gray-700 mb-2">Vos forces</p>
                <div className="flex flex-wrap gap-2">
                  {strengths.map((skill: string, idx: number) => (
                    <Badge key={idx} className="bg-green-500">
                      ✓ {skill}
                    </Badge>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-700 mb-2">À améliorer</p>
                <div className="flex flex-wrap gap-2">
                  {weaknesses.map((skill: string, idx: number) => (
                    <Badge key={idx} variant="outline" className="border-orange-300 text-orange-700">
                      ⚠ {skill}
                    </Badge>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-700 mb-2">Vos objectifs</p>
                <div className="flex flex-wrap gap-2">
                  {goals.map((goal: string, idx: number) => (
                    <Badge key={idx} className="bg-blue-500">
                      🎯 {goal}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Vue d'ensemble</TabsTrigger>
            <TabsTrigger value="recommendations">Recommandations</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Parcours adaptatifs */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Rocket className="w-5 h-5 text-indigo-600" />
                  Vos Parcours Adaptatifs
                </CardTitle>
                <CardDescription>
                  Parcours générés par IA basés sur vos objectifs
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {currentPaths.map((path: any) => (
                  <div key={path.id} className="border rounded-lg p-4 hover:shadow-lg transition-shadow">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-bold text-lg">{path.title}</h3>
                        <p className="text-sm text-gray-600">{path.description}</p>
                      </div>
                      <Badge className={
                        path.difficulty === "easy" ? "bg-green-500" :
                        path.difficulty === "medium" ? "bg-yellow-500" :
                        "bg-red-500"
                      }>
                        {path.difficulty}
                      </Badge>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Progression</span>
                        <span className="font-semibold">{path.progress}%</span>
                      </div>
                      <Progress value={parseInt(path.progress)} className="h-3" />
                    </div>

                    <div className="flex items-center justify-between mt-4 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        ~{path.estimatedDuration} heures
                      </span>
                      <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700">
                        Continuer →
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Recommendations Tab */}
          <TabsContent value="recommendations">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-indigo-600" />
                  Cours Recommandés pour Vous
                </CardTitle>
                <CardDescription>
                  Sélectionnés par notre IA basée sur votre profil
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {currentRecommendations.map((rec: any) => (
                    <div key={rec.id} className="border rounded-lg p-4 bg-gradient-to-r from-indigo-50 to-purple-50">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <h3 className="font-bold text-lg">{rec.title}</h3>
                          <p className="text-sm text-gray-600 mt-1">{rec.reason}</p>
                        </div>
                        <Badge className="bg-indigo-600 text-lg px-3 py-1">
                          {rec.score}%
                        </Badge>
                      </div>
                      <div className="flex gap-2 mt-4">
                        <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700 flex items-center gap-1">
                          <CheckCircle className="w-4 h-4" />
                          Commencer
                        </Button>
                        <Button size="sm" variant="outline">
                          Plus d'infos
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Performance Tab */}
          <TabsContent value="performance">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-indigo-600" />
                  Votre Performance par Sujet
                </CardTitle>
                <CardDescription>
                  Analyse détaillée de votre maîtrise
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {currentPerformance.map((topic: any) => {
                    const masteryLevel = parseInt(topic.masteryLevel);
                    const accuracy = topic.correctAnswers / topic.questionsAnswered;
                    
                    return (
                      <div key={topic.id} className="border rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div>
                            <h3 className="font-bold">{topic.topic}</h3>
                            <p className="text-sm text-gray-600">
                              {topic.correctAnswers}/{topic.questionsAnswered} questions correctes
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-2xl font-bold text-indigo-600">{masteryLevel}%</p>
                            <p className="text-xs text-gray-500">Maîtrise</p>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <div className="flex justify-between text-xs">
                            <span>Progression</span>
                            <span>{Math.round(accuracy * 100)}% de précision</span>
                          </div>
                          <Progress value={masteryLevel} className="h-2" />
                        </div>

                        {masteryLevel < 70 && (
                          <div className="mt-3 p-2 bg-orange-50 rounded flex items-start gap-2">
                            <AlertCircle className="w-4 h-4 text-orange-600 flex-shrink-0 mt-0.5" />
                            <p className="text-xs text-orange-700">
                              Nous recommandons de pratiquer plus dans ce domaine
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

