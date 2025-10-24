import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Link } from "wouter";
import {
  Wifi, WifiOff, Download, CheckCircle, Clock, HardDrive,
  Smartphone, Tablet, Monitor, RefreshCw, Play, Trash2
} from "lucide-react";

export default function OfflineLearning() {
  const [isOnline, setIsOnline] = useState(true);

  // Données mockées pour la démo
  const downloadedCourses = [
    {
      id: "1",
      title: "React Hooks Complet",
      instructor: "Marie Dubois",
      size: 2.4, // GB
      lessons: 45,
      duration: 12, // heures
      progress: 65,
      lastAccessed: new Date("2025-10-22"),
      downloaded: true,
    },
    {
      id: "2",
      title: "Node.js Avancé",
      instructor: "Thomas Martin",
      size: 3.1,
      lessons: 52,
      duration: 15,
      progress: 30,
      lastAccessed: new Date("2025-10-20"),
      downloaded: true,
    },
    {
      id: "3",
      title: "Python pour Data Science",
      instructor: "Sophie Laurent",
      size: 4.2,
      lessons: 68,
      duration: 20,
      progress: 0,
      lastAccessed: null,
      downloaded: true,
    },
  ];

  const availableForDownload = [
    {
      id: "4",
      title: "Machine Learning Basics",
      instructor: "Jean Dupont",
      size: 5.5,
      lessons: 75,
      duration: 25,
      rating: 4.8,
    },
    {
      id: "5",
      title: "Docker & Kubernetes",
      instructor: "Emma Wilson",
      size: 3.8,
      lessons: 48,
      duration: 18,
      rating: 4.9,
    },
  ];

  const storageStats = {
    used: 9.7, // GB
    total: 32, // GB
    courses: 3,
    videos: 165,
  };

  const syncStatus = {
    lastSync: new Date("2025-10-23T10:30:00"),
    pendingUploads: 5,
    pendingDownloads: 2,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 text-white">
        <div className="container mx-auto px-4 py-12">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
                <WifiOff className="w-10 h-10" />
                Apprentissage Hors-ligne
              </h1>
              <p className="text-xl text-green-100">
                Apprenez n'importe où, même sans connexion Internet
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
        {/* Connection Status */}
        <Card className={`mb-8 ${isOnline ? "bg-green-50 border-green-200" : "bg-orange-50 border-orange-200"}`}>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {isOnline ? (
                  <Wifi className="w-8 h-8 text-green-600" />
                ) : (
                  <WifiOff className="w-8 h-8 text-orange-600" />
                )}
                <div>
                  <h3 className="font-bold text-lg">
                    {isOnline ? "Mode En Ligne" : "Mode Hors-ligne"}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {isOnline
                      ? "Vous pouvez télécharger de nouveaux cours"
                      : "Vous pouvez accéder à vos cours téléchargés"}
                  </p>
                </div>
              </div>
              <Button
                variant="outline"
                onClick={() => setIsOnline(!isOnline)}
                className="flex items-center gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                Basculer
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Storage Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Stockage utilisé</p>
                  <p className="text-2xl font-bold text-green-600">{storageStats.used} GB</p>
                </div>
                <HardDrive className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Cours téléchargés</p>
                  <p className="text-2xl font-bold text-blue-600">{storageStats.courses}</p>
                </div>
                <Download className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Vidéos disponibles</p>
                  <p className="text-2xl font-bold text-purple-600">{storageStats.videos}</p>
                </div>
                <Play className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Espace restant</p>
                  <p className="text-2xl font-bold text-orange-600">
                    {(storageStats.total - storageStats.used).toFixed(1)} GB
                  </p>
                </div>
                <HardDrive className="w-8 h-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Storage Progress */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <HardDrive className="w-5 h-5 text-green-600" />
              Gestion du Stockage
            </CardTitle>
            <CardDescription>
              {storageStats.used} GB utilisés sur {storageStats.total} GB
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Progress value={(storageStats.used / storageStats.total) * 100} className="h-4 mb-4" />
            <div className="flex items-center gap-4 text-sm text-gray-600">
              <div className="flex items-center gap-1">
                <Smartphone className="w-4 h-4" />
                Mobile
              </div>
              <div className="flex items-center gap-1">
                <Tablet className="w-4 h-4" />
                Tablette
              </div>
              <div className="flex items-center gap-1">
                <Monitor className="w-4 h-4" />
                Ordinateur
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Downloaded Courses */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                Cours Téléchargés
              </CardTitle>
              <CardDescription>
                Accessible hors-ligne à tout moment
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {downloadedCourses.map((course) => (
                  <div key={course.id} className="border rounded-lg p-4 bg-green-50">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h3 className="font-bold">{course.title}</h3>
                        <p className="text-sm text-gray-600">Par {course.instructor}</p>
                      </div>
                      <Badge className="bg-green-600">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Téléchargé
                      </Badge>
                    </div>

                    <div className="grid grid-cols-3 gap-2 mb-3 text-xs text-gray-600">
                      <div>{course.size} GB</div>
                      <div>{course.lessons} leçons</div>
                      <div>{course.duration}h</div>
                    </div>

                    {course.progress > 0 && (
                      <div className="mb-3">
                        <div className="flex justify-between text-xs mb-1">
                          <span>Progression</span>
                          <span>{course.progress}%</span>
                        </div>
                        <Progress value={course.progress} className="h-2" />
                      </div>
                    )}

                    {course.lastAccessed && (
                      <p className="text-xs text-gray-500 mb-3">
                        Dernier accès : {new Date(course.lastAccessed).toLocaleDateString("fr-FR")}
                      </p>
                    )}

                    <div className="flex gap-2">
                      <Button size="sm" className="flex-1 bg-green-600 hover:bg-green-700 flex items-center justify-center gap-1">
                        <Play className="w-3 h-3" />
                        Continuer
                      </Button>
                      <Button size="sm" variant="outline" className="flex items-center gap-1">
                        <Trash2 className="w-3 h-3" />
                        Supprimer
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Available for Download */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Download className="w-5 h-5 text-green-600" />
                Disponibles au Téléchargement
              </CardTitle>
              <CardDescription>
                {isOnline ? "Téléchargez pour un accès hors-ligne" : "Connexion requise"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isOnline ? (
                <div className="space-y-4">
                  {availableForDownload.map((course) => (
                    <div key={course.id} className="border rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <h3 className="font-bold">{course.title}</h3>
                          <p className="text-sm text-gray-600">Par {course.instructor}</p>
                        </div>
                        <Badge variant="outline">{course.rating} ⭐</Badge>
                      </div>

                      <div className="grid grid-cols-3 gap-2 mb-3 text-xs text-gray-600">
                        <div>{course.size} GB</div>
                        <div>{course.lessons} leçons</div>
                        <div>{course.duration}h</div>
                      </div>

                      <Button className="w-full bg-green-600 hover:bg-green-700 flex items-center justify-center gap-2">
                        <Download className="w-4 h-4" />
                        Télécharger
                      </Button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="h-64 flex items-center justify-center text-gray-400">
                  <div className="text-center">
                    <WifiOff className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p>Connexion Internet requise</p>
                    <p className="text-sm">pour télécharger de nouveaux cours</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Sync Status */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <RefreshCw className="w-5 h-5 text-green-600" />
              Statut de Synchronisation
            </CardTitle>
            <CardDescription>
              Synchronisation automatique de votre progression
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Dernière synchronisation</p>
                <p className="font-bold">
                  {new Date(syncStatus.lastSync).toLocaleString("fr-FR")}
                </p>
              </div>
              <div className="p-4 bg-orange-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">En attente d'envoi</p>
                <p className="font-bold">{syncStatus.pendingUploads} éléments</p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">En attente de téléchargement</p>
                <p className="font-bold">{syncStatus.pendingDownloads} éléments</p>
              </div>
            </div>

            {isOnline && (
              <Button className="w-full mt-4 bg-green-600 hover:bg-green-700 flex items-center justify-center gap-2">
                <RefreshCw className="w-4 h-4" />
                Synchroniser maintenant
              </Button>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

