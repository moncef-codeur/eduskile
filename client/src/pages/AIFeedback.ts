import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Link } from "wouter";
import {
  MessageSquare, Sparkles, CheckCircle, AlertCircle, Lightbulb,
  TrendingUp, Target, Zap, Code, FileText, Brain
} from "lucide-react";

export default function AIFeedback() {
  const [code, setCode] = useState(`function calculateSum(arr) {
  let sum = 0;
  for (let i = 0; i <= arr.length; i++) {
    sum += arr[i];
  }
  return sum;
}`);

  const [showFeedback, setShowFeedback] = useState(false);

  // Données mockées pour la démo
  const codeFeedback = {
    errors: [
      {
        line: 3,
        type: "error",
        message: "Index out of bounds: i <= arr.length devrait être i < arr.length",
        suggestion: "Changer la condition de boucle pour éviter d'accéder à arr[arr.length]",
      },
    ],
    warnings: [
      {
        line: 2,
        type: "warning",
        message: "Variable 'sum' pourrait être déclarée avec const au lieu de let",
        suggestion: "Utiliser const si la variable n'est pas réassignée",
      },
    ],
    improvements: [
      {
        type: "performance",
        message: "Considérer l'utilisation de Array.reduce() pour une approche plus fonctionnelle",
        example: "const sum = arr.reduce((acc, val) => acc + val, 0);",
      },
      {
        type: "readability",
        message: "Ajouter des commentaires pour expliquer la logique",
        example: "// Calculate the sum of all elements in the array",
      },
    ],
    score: 65,
    correctedCode: `function calculateSum(arr) {
  // Calculate the sum of all elements in the array
  const sum = arr.reduce((acc, val) => acc + val, 0);
  return sum;
}`,
  };

  const recentFeedback = [
    {
      id: "1",
      exercise: "Algorithme de tri",
      score: 85,
      feedback: "Excellent travail ! Quelques optimisations possibles.",
      date: new Date("2025-10-22"),
    },
    {
      id: "2",
      exercise: "Requête SQL complexe",
      score: 72,
      feedback: "Bonne logique, mais attention aux performances avec les JOINs.",
      date: new Date("2025-10-21"),
    },
    {
      id: "3",
      exercise: "Composant React",
      score: 90,
      feedback: "Très bien ! Code propre et bien structuré.",
      date: new Date("2025-10-20"),
    },
  ];

  const stats = {
    totalFeedbacks: 234,
    averageScore: 78,
    improvementRate: 23,
    topSkill: "React",
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-white to-teal-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-cyan-600 via-teal-600 to-green-600 text-white">
        <div className="container mx-auto px-4 py-12">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
                <MessageSquare className="w-10 h-10" />
                Feedback IA en Temps Réel
              </h1>
              <p className="text-xl text-cyan-100">
                Recevez des corrections instantanées et des suggestions d'amélioration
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
                  <p className="text-sm text-gray-500">Feedbacks reçus</p>
                  <p className="text-2xl font-bold text-cyan-600">{stats.totalFeedbacks}</p>
                </div>
                <MessageSquare className="w-8 h-8 text-cyan-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Score moyen</p>
                  <p className="text-2xl font-bold text-green-600">{stats.averageScore}%</p>
                </div>
                <Target className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Amélioration</p>
                  <p className="text-2xl font-bold text-blue-600">+{stats.improvementRate}%</p>
                </div>
                <TrendingUp className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Meilleure compétence</p>
                  <p className="text-2xl font-bold text-purple-600">{stats.topSkill}</p>
                </div>
                <Sparkles className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Code Editor */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Code className="w-5 h-5 text-cyan-600" />
                Éditeur de Code
              </CardTitle>
              <CardDescription>
                Écrivez votre code et recevez un feedback instantané
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="font-mono text-sm h-64 mb-4"
                placeholder="Écrivez votre code ici..."
              />
              <Button
                onClick={() => setShowFeedback(true)}
                className="w-full bg-cyan-600 hover:bg-cyan-700 flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                Analyser avec l'IA
              </Button>
            </CardContent>
          </Card>

          {/* AI Feedback */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="w-5 h-5 text-cyan-600" />
                Feedback IA
              </CardTitle>
              <CardDescription>
                Analyse instantanée de votre code
              </CardDescription>
            </CardHeader>
            <CardContent>
              {showFeedback ? (
                <div className="space-y-4">
                  {/* Score */}
                  <div className="p-4 bg-gradient-to-r from-cyan-50 to-teal-50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-bold">Score de qualité</span>
                      <span className="text-3xl font-bold text-cyan-600">{codeFeedback.score}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className="bg-cyan-600 h-3 rounded-full transition-all"
                        style={{ width: `${codeFeedback.score}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Errors */}
                  {codeFeedback.errors.map((error, idx) => (
                    <div key={idx} className="p-3 bg-red-50 border border-red-200 rounded-lg">
                      <div className="flex items-start gap-2">
                        <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                        <div className="flex-1">
                          <p className="font-semibold text-red-800">Ligne {error.line}: {error.message}</p>
                          <p className="text-sm text-red-700 mt-1">{error.suggestion}</p>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Warnings */}
                  {codeFeedback.warnings.map((warning, idx) => (
                    <div key={idx} className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <div className="flex items-start gap-2">
                        <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                        <div className="flex-1">
                          <p className="font-semibold text-yellow-800">Ligne {warning.line}: {warning.message}</p>
                          <p className="text-sm text-yellow-700 mt-1">{warning.suggestion}</p>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Improvements */}
                  {codeFeedback.improvements.map((improvement, idx) => (
                    <div key={idx} className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                      <div className="flex items-start gap-2">
                        <Lightbulb className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                        <div className="flex-1">
                          <p className="font-semibold text-blue-800 capitalize">{improvement.type}</p>
                          <p className="text-sm text-blue-700 mt-1">{improvement.message}</p>
                          {improvement.example && (
                            <pre className="mt-2 p-2 bg-white rounded text-xs overflow-x-auto">
                              <code>{improvement.example}</code>
                            </pre>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Corrected Code */}
                  <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                    <h4 className="font-bold text-green-800 mb-2 flex items-center gap-2">
                      <CheckCircle className="w-5 h-5" />
                      Code Corrigé
                    </h4>
                    <pre className="p-3 bg-white rounded text-sm overflow-x-auto">
                      <code>{codeFeedback.correctedCode}</code>
                    </pre>
                  </div>
                </div>
              ) : (
                <div className="h-64 flex items-center justify-center text-gray-400">
                  <div className="text-center">
                    <Brain className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p>Cliquez sur "Analyser avec l'IA" pour recevoir un feedback</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Recent Feedback */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-cyan-600" />
              Historique des Feedbacks
            </CardTitle>
            <CardDescription>
              Vos derniers exercices analysés
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentFeedback.map((item) => (
                <div key={item.id} className="border rounded-lg p-4 hover:bg-cyan-50 transition-colors">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-bold">{item.exercise}</h3>
                      <p className="text-sm text-gray-600">{item.feedback}</p>
                    </div>
                    <Badge
                      className={
                        item.score >= 80
                          ? "bg-green-500"
                          : item.score >= 60
                          ? "bg-yellow-500"
                          : "bg-red-500"
                      }
                    >
                      {item.score}%
                    </Badge>
                  </div>
                  <p className="text-xs text-gray-500">
                    {new Date(item.date).toLocaleDateString("fr-FR")}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

