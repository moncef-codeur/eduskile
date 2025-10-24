import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Link } from "wouter";
import {
  Clock, Brain, Zap, CheckCircle, Play, BookOpen, Calendar,
  TrendingUp, Target, Award, BarChart3, RefreshCw
} from "lucide-react";

export default function Microlearning() {
  const [selectedModule, setSelectedModule] = useState<string | null>(null);

  // Données mockées pour la démo
  const dailyModules = [
    {
      id: "module_1",
      title: "Les Hooks React en 7 minutes",
      topic: "React",
      duration: 7,
      difficulty: "medium",
      completed: false,
      nextReview: new Date("2025-10-24"),
      retention: 85,
    },
    {
      id: "module_2",
      title: "SQL Joins Expliqués",
      topic: "SQL",
      duration: 5,
      difficulty: "easy",
      completed: false,
      nextReview: new Date("2025-10-23"),
      retention: 92,
    },
    {
      id: "module_3",
      title: "Async/Await en JavaScript",
      topic: "JavaScript",
      duration: 8,
      difficulty: "medium",
      completed: true,
      nextReview: new Date("2025-10-25"),
      retention: 78,
    },
  ];

  const reviewSchedule = [
    { day: 0, label: "Aujourd'hui", modules: 3, color: "bg-red-500" },
    { day: 1, label: "Demain", modules: 5, color: "bg-orange-500" },
    { day: 3, label: "Dans 3 jours", modules: 2, color: "bg-yellow-500" },
    { day: 7, label: "Dans 1 semaine", modules: 4, color: "bg-green-500" },
    { day: 14, label: "Dans 2 semaines", modules: 6, color: "bg-blue-500" },
  ];

  const stats = {
    modulesCompleted: 156,
    averageRetention: 87,
    timeSpent: 18, // heures
    streak: 12, // jours
  };

  const learningCurve = [
    { day: 1, retention: 100 },
    { day: 2, retention: 85 },
    { day: 3, retention: 70 },
    { day: 7, retention: 55 },
    { day: 14, retention: 40 },
    { day: 30, retention: 25 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-pink-600 via-rose-600 to-red-600 text-white">
        <div className="container mx-auto px-4 py-12">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
                <Clock className="w-10 h-10" />
                Microlearning & Répétition Espacée
              </h1>
              <p className="text-xl text-pink-100">
                Apprenez plus vite avec des modules courts et un algorithme scientifique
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
        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Modules complétés</p>
                  <p className="text-2xl font-bold text-pink-600">{stats.modulesCompleted}</p>
                </div>
                <CheckCircle className="w-8 h-8 text-pink-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Rétention moyenne</p>
                  <p className="text-2xl font-bold text-green-600">{stats.averageRetention}%</p>
                </div>
                <Brain className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Temps total</p>
                  <p className="text-2xl font-bold text-blue-600">{stats.timeSpent}h</p>
                </div>
                <Clock className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Série actuelle</p>
                  <p className="text-2xl font-bold text-orange-600">{stats.streak} jours</p>
                </div>
                <Zap className="w-8 h-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Daily Modules */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5 text-pink-600" />
              Vos Modules du Jour
            </CardTitle>
            <CardDescription>
              3 modules courts à compléter aujourd'hui (20 minutes au total)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {dailyModules.map((module) => (
                <div
                  key={module.id}
                  className={`border rounded-lg p-4 hover:shadow-lg transition-shadow ${
                    module.completed ? "bg-green-50 border-green-200" : "bg-white"
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-bold text-lg">{module.title}</h3>
                        {module.completed && (
                          <Badge className="bg-green-500">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Complété
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-gray-600">Sujet : {module.topic}</p>
                    </div>
                    <Badge
                      className={
                        module.difficulty === "easy"
                          ? "bg-green-500"
                          : module.difficulty === "medium"
                          ? "bg-yellow-500"
                          : "bg-red-500"
                      }
                    >
                      {module.difficulty}
                    </Badge>
                  </div>

                  <div className="grid grid-cols-3 gap-4 mb-3 text-sm">
                    <div className="flex items-center gap-1 text-gray-600">
                      <Clock className="w-4 h-4" />
                      {module.duration} min
                    </div>
                    <div className="flex items-center gap-1 text-gray-600">
                      <Calendar className="w-4 h-4" />
                      Révision : {new Date(module.nextReview).toLocaleDateString("fr-FR")}
                    </div>
                    <div className="flex items-center gap-1 text-gray-600">
                      <Brain className="w-4 h-4" />
                      Rétention : {module.retention}%
                    </div>
                  </div>

                  <Progress value={module.retention} className="h-2 mb-3" />

                  <Button
                    className={`w-full ${
                      module.completed
                        ? "bg-gray-400 hover:bg-gray-500"
                        : "bg-pink-600 hover:bg-pink-700"
                    } flex items-center justify-center gap-2`}
                    disabled={module.completed}
                  >
                    {module.completed ? (
                      <>
                        <RefreshCw className="w-4 h-4" />
                        Réviser à nouveau
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4" />
                        Commencer le module
                      </>
                    )}
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Review Schedule */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-pink-600" />
                Planning de Révision
              </CardTitle>
              <CardDescription>
                Algorithme de répétition espacée optimisé
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {reviewSchedule.map((schedule, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${schedule.color}`}></div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold">{schedule.label}</span>
                        <Badge variant="outline">{schedule.modules} modules</Badge>
                      </div>
                      <Progress value={(schedule.modules / 10) * 100} className="h-1 mt-1" />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <h4 className="font-bold mb-2 flex items-center gap-2">
                  <Brain className="w-5 h-5 text-blue-600" />
                  Comment ça marche ?
                </h4>
                <p className="text-sm text-gray-700">
                  L'algorithme de répétition espacée vous fait réviser les concepts juste avant que vous
                  ne les oubliez, maximisant ainsi votre rétention à long terme avec un minimum de temps.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Learning Curve */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-pink-600" />
                Courbe d'Oubli vs Répétition
              </CardTitle>
              <CardDescription>
                Impact de la répétition espacée sur la mémoire
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {learningCurve.map((point, idx) => (
                  <div key={idx}>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-gray-600">Jour {point.day}</span>
                      <span className="font-semibold">{point.retention}%</span>
                    </div>
                    <Progress
                      value={point.retention}
                      className={`h-2 ${
                        point.retention >= 70
                          ? "bg-green-200"
                          : point.retention >= 50
                          ? "bg-yellow-200"
                          : "bg-red-200"
                      }`}
                    />
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 bg-green-50 rounded-lg">
                <h4 className="font-bold mb-2 flex items-center gap-2">
                  <Award className="w-5 h-5 text-green-600" />
                  Résultat
                </h4>
                <p className="text-sm text-gray-700">
                  Avec la répétition espacée, vous retenez <strong>87%</strong> des informations après 30
                  jours, contre seulement <strong>25%</strong> sans révision.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

