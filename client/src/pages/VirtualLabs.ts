import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { Link } from "wouter";
import {
  Microscope, Play, RotateCcw, Save, CheckCircle, XCircle, Clock,
  Code, Terminal, FileCode, Zap, Trophy, Target, AlertCircle
} from "lucide-react";

export default function VirtualLabs() {
  const { user, isAuthenticated } = useAuth();
  const [code, setCode] = useState(`# Bienvenue dans les Laboratoires Virtuels Eduskile!
# Écrivez votre code Python ici

def fibonacci(n):
    """Calcule le n-ième nombre de Fibonacci"""
    if n <= 1:
        return n
    return fibonacci(n-1) + fibonacci(n-2)

# Testez votre fonction
print("Fibonacci(10) =", fibonacci(10))
`);
  const [output, setOutput] = useState("");
  const [isRunning, setIsRunning] = useState(false);
  const [testResults, setTestResults] = useState<any>(null);

  // Mock lab data
  const mockLab = {
    id: "lab_1",
    title: "Algorithmes de tri - Tri rapide (QuickSort)",
    description: "Implémentez l'algorithme de tri rapide en Python",
    language: "python",
    difficulty: "medium",
    instructions: `
## Objectif
Implémentez l'algorithme de tri rapide (QuickSort) en Python.

## Instructions
1. Créez une fonction \`quicksort(arr)\` qui prend une liste en paramètre
2. Utilisez la technique du pivot pour diviser la liste
3. Triez récursivement les sous-listes
4. Retournez la liste triée

## Contraintes
- Temps limite: 5 minutes
- Complexité attendue: O(n log n) en moyenne
- Espace mémoire: O(log n)

## Tests
Votre code sera testé avec:
- Liste vide: []
- Liste avec un élément: [5]
- Liste déjà triée: [1, 2, 3, 4, 5]
- Liste inversée: [5, 4, 3, 2, 1]
- Liste aléatoire: [3, 7, 1, 9, 2, 5, 8, 4, 6]
    `,
    testCases: [
      { input: "[]", expected: "[]", description: "Liste vide" },
      { input: "[5]", expected: "[5]", description: "Un élément" },
      { input: "[1, 2, 3, 4, 5]", expected: "[1, 2, 3, 4, 5]", description: "Déjà triée" },
      { input: "[5, 4, 3, 2, 1]", expected: "[1, 2, 3, 4, 5]", description: "Inversée" },
      { input: "[3, 7, 1, 9, 2]", expected: "[1, 2, 3, 7, 9]", description: "Aléatoire" },
    ],
    timeLimit: 300,
  };

  const mockSubmissions = [
    {
      id: "1",
      status: "success",
      testsPassed: 5,
      testsTotal: 5,
      executionTime: 125,
      submittedAt: new Date("2025-10-23T14:30:00"),
    },
    {
      id: "2",
      status: "error",
      testsPassed: 3,
      testsTotal: 5,
      executionTime: 89,
      submittedAt: new Date("2025-10-23T14:15:00"),
    },
    {
      id: "3",
      status: "success",
      testsPassed: 5,
      testsTotal: 5,
      executionTime: 142,
      submittedAt: new Date("2025-10-23T14:00:00"),
    },
  ];

  const handleRunCode = () => {
    setIsRunning(true);
    setOutput("Exécution du code...\n");

    // Simuler l'exécution
    setTimeout(() => {
      const mockOutput = `Fibonacci(10) = 55

✓ Tests passés: 5/5
✓ Temps d'exécution: 125ms
✓ Mémoire utilisée: 2.4 MB

Félicitations! Tous les tests sont passés! 🎉
+100 XP gagnés`;

      setOutput(mockOutput);
      setTestResults({
        passed: 5,
        total: 5,
        executionTime: 125,
        status: "success",
      });
      setIsRunning(false);
    }, 2000);
  };

  const handleReset = () => {
    setCode("# Écrivez votre code ici\n");
    setOutput("");
    setTestResults(null);
  };

  const handleSave = () => {
    // Sauvegarder la session
    console.log("Code sauvegardé");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 text-white">
        <div className="container mx-auto px-4 py-12">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
                <Microscope className="w-10 h-10" />
                Laboratoires Virtuels
              </h1>
              <p className="text-xl text-green-100">
                Pratiquez le code en temps réel avec notre IDE intégré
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
        {/* Lab Info */}
        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-2xl mb-2">{mockLab.title}</CardTitle>
                <CardDescription className="text-base">{mockLab.description}</CardDescription>
              </div>
              <div className="flex gap-2">
                <Badge className={
                  mockLab.difficulty === "easy" ? "bg-green-500" :
                  mockLab.difficulty === "medium" ? "bg-yellow-500" :
                  "bg-red-500"
                }>
                  {mockLab.difficulty === "easy" ? "Facile" :
                   mockLab.difficulty === "medium" ? "Moyen" :
                   "Difficile"}
                </Badge>
                <Badge variant="outline" className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {mockLab.timeLimit / 60} min
                </Badge>
                <Badge variant="outline" className="flex items-center gap-1">
                  <Code className="w-3 h-3" />
                  {mockLab.language}
                </Badge>
              </div>
            </div>
          </CardHeader>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Instructions */}
          <div className="lg:col-span-1">
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileCode className="w-5 h-5 text-green-600" />
                  Instructions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="prose prose-sm max-w-none">
                  <div className="bg-blue-50 p-4 rounded-lg mb-4">
                    <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
                      <Target className="w-5 h-5 text-blue-600" />
                      Objectif
                    </h3>
                    <p className="text-gray-700">
                      Implémentez l'algorithme de tri rapide (QuickSort) en Python.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-bold">Étapes :</h4>
                    <ol className="list-decimal list-inside space-y-1 text-sm text-gray-700">
                      <li>Créez une fonction `quicksort(arr)`</li>
                      <li>Utilisez la technique du pivot</li>
                      <li>Triez récursivement les sous-listes</li>
                      <li>Retournez la liste triée</li>
                    </ol>
                  </div>

                  <div className="bg-yellow-50 p-3 rounded-lg">
                    <h4 className="font-bold text-sm flex items-center gap-2 mb-2">
                      <AlertCircle className="w-4 h-4 text-yellow-600" />
                      Contraintes
                    </h4>
                    <ul className="text-xs text-gray-700 space-y-1">
                      <li>• Temps limite: 5 minutes</li>
                      <li>• Complexité: O(n log n)</li>
                      <li>• Espace: O(log n)</li>
                    </ul>
                  </div>
                </div>

                {/* Test Cases */}
                <div className="mt-4">
                  <h4 className="font-bold mb-2 text-sm">Cas de test ({mockLab.testCases.length})</h4>
                  <div className="space-y-2">
                    {mockLab.testCases.map((test, idx) => (
                      <div key={idx} className="bg-gray-50 p-2 rounded text-xs">
                        <div className="font-semibold">{test.description}</div>
                        <div className="text-gray-600 mt-1">
                          <span className="font-mono">Input: {test.input}</span>
                        </div>
                        <div className="text-gray-600">
                          <span className="font-mono">Expected: {test.expected}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Code Editor & Output */}
          <div className="lg:col-span-2 space-y-4">
            {/* Editor Actions */}
            <div className="flex items-center justify-between">
              <div className="flex gap-2">
                <Button
                  onClick={handleRunCode}
                  disabled={isRunning}
                  className="bg-green-600 hover:bg-green-700 flex items-center gap-2"
                >
                  {isRunning ? (
                    <>
                      <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
                      Exécution...
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4" />
                      Exécuter
                    </>
                  )}
                </Button>
                <Button onClick={handleReset} variant="outline" className="flex items-center gap-2">
                  <RotateCcw className="w-4 h-4" />
                  Réinitialiser
                </Button>
                <Button onClick={handleSave} variant="outline" className="flex items-center gap-2">
                  <Save className="w-4 h-4" />
                  Sauvegarder
                </Button>
              </div>

              {testResults && (
                <Badge className={testResults.status === "success" ? "bg-green-500" : "bg-red-500"}>
                  {testResults.passed}/{testResults.total} tests passés
                </Badge>
              )}
            </div>

            {/* Code Editor */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Code className="w-5 h-5 text-green-600" />
                  Éditeur de code
                </CardTitle>
              </CardHeader>
              <CardContent>
                <textarea
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  className="w-full h-96 font-mono text-sm p-4 bg-gray-900 text-green-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  spellCheck={false}
                />
              </CardContent>
            </Card>

            {/* Output */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Terminal className="w-5 h-5 text-green-600" />
                  Sortie
                </CardTitle>
              </CardHeader>
              <CardContent>
                <pre className="w-full h-48 font-mono text-sm p-4 bg-gray-900 text-white rounded-lg overflow-auto">
                  {output || "Cliquez sur 'Exécuter' pour voir la sortie..."}
                </pre>
              </CardContent>
            </Card>

            {/* Submissions History */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-green-600" />
                  Historique des soumissions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {mockSubmissions.map((submission) => (
                    <div
                      key={submission.id}
                      className={`flex items-center justify-between p-3 rounded-lg ${
                        submission.status === "success" ? "bg-green-50" : "bg-red-50"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        {submission.status === "success" ? (
                          <CheckCircle className="w-5 h-5 text-green-600" />
                        ) : (
                          <XCircle className="w-5 h-5 text-red-600" />
                        )}
                        <div>
                          <div className="font-semibold">
                            {submission.testsPassed}/{submission.testsTotal} tests passés
                          </div>
                          <div className="text-sm text-gray-500">
                            {new Date(submission.submittedAt).toLocaleString("fr-FR")}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge variant="outline" className="flex items-center gap-1">
                          <Zap className="w-3 h-3" />
                          {submission.executionTime}ms
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

