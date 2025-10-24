import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Link } from "wouter";
import {
  Route, Target, CheckCircle, Clock, Award, TrendingUp,
  BookOpen, Zap, Star, ArrowRight, Play
} from "lucide-react";

export default function PersonalizedPaths() {
  const [selectedPath, setSelectedPath] = useState<string | null>(null);

  // Données mockées pour la démo
  const myPaths = [
    {
      id: "path_1",
      title: "Devenir Full Stack Developer",
      description: "Parcours complet du débutant au niveau professionnel",
      progress: 45,
      totalCourses: 12,
      completedCourses: 5,
      estimatedTime: 180, // heures
      difficulty: "intermediate",
      skills: ["React", "Node.js", "PostgreSQL", "Docker"],
      status: "in-progress",
    },
    {
      id: "path_2",
      title: "Expert en Machine Learning",
      description: "Maîtrisez l'IA et le ML de A à Z",
      progress: 20,
      totalCourses: 15,
      completedCourses: 3,
      estimatedTime: 240,
      difficulty: "advanced",
      skills: ["Python", "TensorFlow", "PyTorch", "Statistics"],
      status: "in-progress",
    },
    {
      id: "path_3",
      title: "DevOps Engineer",
      description: "Infrastructure, CI/CD et automatisation",
      progress: 0,
      totalCourses: 10,
      completedCourses: 0,
      estimatedTime: 150,
      difficulty: "intermediate",
      skills: ["Docker", "Kubernetes", "Jenkins", "AWS"],
      status: "recommended",
    },
  ];

  const pathDetails = {
    milestones: [
      {
        id: 1,
        title: "Fondamentaux du Web",
        courses: ["HTML/CSS", "JavaScript ES6", "Git & GitHub"],
        completed: true,
      },
      {
        id: 2,
        title: "Frontend Moderne",
        courses: ["React Basics", "React Hooks", "State Management"],
        completed: true,
      },
      {
        id: 3,
        title: "Backend Development",
        courses: ["Node.js", "Express", "REST APIs"],
        completed: false,
        current: true,
      },
      {
        id: 4,
        title: "Bases de Données",
        courses: ["SQL", "PostgreSQL", "MongoDB"],
        completed: false,
      },
      {
        id: 5,
        title: "DevOps & Déploiement",
        courses: ["Docker", "CI/CD", "AWS Basics"],
        completed: false,
      },
    ],
    nextSteps: [
      {
        id: 1,
        title: "Terminer le cours Node.js",
        type: "course",
        timeLeft: "2 heures",
        priority: "high",
      },
      {
        id: 2,
        title: "Projet : API REST",
        type: "project",
        timeLeft: "5 heures",
        priority: "high",
      },
      {
        id: 3,
        title: "Quiz : Express.js",
        type: "quiz",
        timeLeft: "30 minutes",
        priority: "medium",
      },
    ],
  };

  const stats = {
    totalPaths: 3,
    completedPaths: 0,
    inProgress: 2,
    totalHours: 120,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-indigo-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 text-white">
        <div className="container mx-auto px-4 py-12">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
                <Route className="w-10 h-10" />
                Parcours Personnalisés
              </h1>
              <p className="text-xl text-purple-100">
                Des chemins d'apprentissage sur mesure pour atteindre vos objectifs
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
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Parcours actifs</p>
                  <p className="text-2xl font-bold text-purple-600">{stats.totalPaths}</p>
                </div>
                <Route className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">En cours</p>
                  <p className="text-2xl font-bold text-blue-600">{stats.inProgress}</p>
                </div>
                <Play className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Complétés</p>
                  <p className="text-2xl font-bold text-green-600">{stats.completedPaths}</p>
                </div>
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Heures investies</p>
                  <p className="text-2xl font-bold text-orange-600">{stats.totalHours}h</p>
                </div>
                <Clock className="w-8 h-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* My Paths */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5 text-purple-600" />
              Mes Parcours
            </CardTitle>
            <CardDescription>
              Vos chemins d'apprentissage personnalisés
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {myPaths.map((path) => (
                <div
                  key={path.id}
                  className="border rounded-lg p-4 hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => setSelectedPath(path.id)}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-bold text-lg">{path.title}</h3>
                        <Badge
                          className={
                            path.status === "in-progress"
                              ? "bg-blue-500"
                              : path.status === "completed"
                              ? "bg-green-500"
                              : "bg-purple-500"
                          }
                        >
                          {path.status === "in-progress"
                            ? "En cours"
                            : path.status === "completed"
                            ? "Complété"
                            : "Recommandé"}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600">{path.description}</p>
                    </div>
                    <Badge
                      className={
                        path.difficulty === "beginner"
                          ? "bg-green-500"
                          : path.difficulty === "intermediate"
                          ? "bg-yellow-500"
                          : "bg-red-500"
                      }
                    >
                      {path.difficulty}
                    </Badge>
                  </div>

                  <div className="space-y-2 mb-3">
                    <div className="flex justify-between text-sm">
                      <span>Progression</span>
                      <span className="font-semibold">
                        {path.completedCourses}/{path.totalCourses} cours • {path.progress}%
                      </span>
                    </div>
                    <Progress value={path.progress} className="h-3" />
                  </div>

                  <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      ~{path.estimatedTime} heures
                    </span>
                    <span className="flex items-center gap-1">
                      <BookOpen className="w-4 h-4" />
                      {path.totalCourses} cours
                    </span>
                  </div>

                  <div className="mb-3">
                    <p className="text-xs font-semibold text-gray-700 mb-1">Compétences acquises :</p>
                    <div className="flex flex-wrap gap-1">
                      {path.skills.map((skill, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <Button
                    className={`w-full ${
                      path.status === "in-progress"
                        ? "bg-purple-600 hover:bg-purple-700"
                        : "bg-gray-600 hover:bg-gray-700"
                    } flex items-center justify-center gap-2`}
                  >
                    {path.status === "in-progress" ? (
                      <>
                        <Play className="w-4 h-4" />
                        Continuer
                      </>
                    ) : path.status === "completed" ? (
                      <>
                        <Award className="w-4 h-4" />
                        Revoir
                      </>
                    ) : (
                      <>
                        <Star className="w-4 h-4" />
                        Commencer
                      </>
                    )}
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Milestones */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="w-5 h-5 text-purple-600" />
                Jalons du Parcours
              </CardTitle>
              <CardDescription>
                Étapes clés de votre progression
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pathDetails.milestones.map((milestone, idx) => (
                  <div key={milestone.id} className="relative">
                    {idx !== pathDetails.milestones.length - 1 && (
                      <div className="absolute left-4 top-8 bottom-0 w-0.5 bg-gray-200"></div>
                    )}
                    <div className="flex items-start gap-3">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                          milestone.completed
                            ? "bg-green-500 text-white"
                            : milestone.current
                            ? "bg-purple-500 text-white"
                            : "bg-gray-200 text-gray-500"
                        }`}
                      >
                        {milestone.completed ? (
                          <CheckCircle className="w-5 h-5" />
                        ) : (
                          <span className="font-bold">{milestone.id}</span>
                        )}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold">{milestone.title}</h4>
                        <ul className="text-sm text-gray-600 mt-1">
                          {milestone.courses.map((course, idx) => (
                            <li key={idx} className="flex items-center gap-1">
                              {milestone.completed && <CheckCircle className="w-3 h-3 text-green-600" />}
                              {course}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Next Steps */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-purple-600" />
                Prochaines Étapes
              </CardTitle>
              <CardDescription>
                Ce que vous devez faire ensuite
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {pathDetails.nextSteps.map((step) => (
                  <div
                    key={step.id}
                    className={`border rounded-lg p-3 ${
                      step.priority === "high"
                        ? "border-red-200 bg-red-50"
                        : "border-gray-200 bg-white"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <h4 className="font-bold">{step.title}</h4>
                        <p className="text-xs text-gray-600 mt-1">
                          Type : {step.type === "course" ? "Cours" : step.type === "project" ? "Projet" : "Quiz"}
                        </p>
                      </div>
                      <Badge
                        className={
                          step.priority === "high"
                            ? "bg-red-500"
                            : step.priority === "medium"
                            ? "bg-yellow-500"
                            : "bg-green-500"
                        }
                      >
                        {step.priority}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {step.timeLeft}
                      </span>
                      <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
                        Commencer <ArrowRight className="w-3 h-3 ml-1" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 bg-purple-50 rounded-lg">
                <h4 className="font-bold mb-2 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-purple-600" />
                  Conseil IA
                </h4>
                <p className="text-sm text-gray-700">
                  Concentrez-vous sur les tâches prioritaires pour maintenir votre progression. Vous êtes
                  sur la bonne voie pour terminer ce parcours en 3 mois !
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

