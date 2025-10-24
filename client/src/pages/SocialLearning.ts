import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import {
  Users, MessageCircle, Heart, Share2, TrendingUp, Award,
  BookOpen, Video, Calendar, Globe, Star, ThumbsUp
} from "lucide-react";

export default function SocialLearning() {
  const [selectedTab, setSelectedTab] = useState("feed");

  // Données mockées pour la démo
  const socialFeed = [
    {
      id: "1",
      user: { name: "Marie Dubois", avatar: "MD", level: 15 },
      action: "a complété le cours",
      course: "React Hooks Avancés",
      timestamp: "Il y a 2 heures",
      likes: 24,
      comments: 5,
      shares: 3,
    },
    {
      id: "2",
      user: { name: "Thomas Martin", avatar: "TM", level: 22 },
      action: "a obtenu le badge",
      badge: "Expert JavaScript",
      timestamp: "Il y a 4 heures",
      likes: 45,
      comments: 8,
      shares: 6,
    },
    {
      id: "3",
      user: { name: "Sophie Laurent", avatar: "SL", level: 18 },
      action: "a partagé un projet",
      project: "Application de gestion de tâches",
      timestamp: "Il y a 6 heures",
      likes: 67,
      comments: 12,
      shares: 15,
    },
  ];

  const liveStudySessions = [
    {
      id: "1",
      title: "Étude de groupe : Algorithmes de tri",
      host: "Jean Dupont",
      participants: 12,
      maxParticipants: 20,
      startTime: "19:00",
      duration: "2h",
      topic: "Algorithms",
    },
    {
      id: "2",
      title: "Code Review : Projet React",
      host: "Emma Wilson",
      participants: 8,
      maxParticipants: 15,
      startTime: "20:30",
      duration: "1h30",
      topic: "React",
    },
    {
      id: "3",
      title: "Préparation entretien technique",
      host: "Lucas Bernard",
      participants: 15,
      maxParticipants: 25,
      startTime: "18:00",
      duration: "3h",
      topic: "Interview Prep",
    },
  ];

  const leaderboard = [
    { rank: 1, name: "Alice Chen", points: 15420, avatar: "AC", streak: 45 },
    { rank: 2, name: "Bob Smith", points: 14890, avatar: "BS", streak: 38 },
    { rank: 3, name: "Clara Dubois", points: 14230, avatar: "CD", streak: 42 },
    { rank: 4, name: "David Lee", points: 13750, avatar: "DL", streak: 35 },
    { rank: 5, name: "Emma Martin", points: 13120, avatar: "EM", streak: 40 },
  ];

  const stats = {
    connections: 234,
    studyGroups: 12,
    contributions: 89,
    reputation: 1250,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 py-12">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
                <Users className="w-10 h-10" />
                Social Learning
              </h1>
              <p className="text-xl text-blue-100">
                Apprenez en communauté et partagez vos connaissances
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
                  <p className="text-sm text-gray-500">Connexions</p>
                  <p className="text-2xl font-bold text-blue-600">{stats.connections}</p>
                </div>
                <Users className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Groupes d'étude</p>
                  <p className="text-2xl font-bold text-indigo-600">{stats.studyGroups}</p>
                </div>
                <BookOpen className="w-8 h-8 text-indigo-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Contributions</p>
                  <p className="text-2xl font-bold text-purple-600">{stats.contributions}</p>
                </div>
                <Share2 className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Réputation</p>
                  <p className="text-2xl font-bold text-orange-600">{stats.reputation}</p>
                </div>
                <Award className="w-8 h-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Social Feed */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="w-5 h-5 text-blue-600" />
                  Fil d'Actualité
                </CardTitle>
                <CardDescription>
                  Activités récentes de votre communauté
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {socialFeed.map((post) => (
                    <div key={post.id} className="border rounded-lg p-4 hover:bg-blue-50 transition-colors">
                      <div className="flex items-start gap-3 mb-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full flex items-center justify-center text-white font-bold">
                          {post.user.avatar}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-bold">{post.user.name}</span>
                            <Badge className="bg-blue-600">Niveau {post.user.level}</Badge>
                          </div>
                          <p className="text-sm text-gray-600">
                            {post.action}{" "}
                            <span className="font-semibold text-blue-600">
                              {post.course || post.badge || post.project}
                            </span>
                          </p>
                          <p className="text-xs text-gray-400 mt-1">{post.timestamp}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <button className="flex items-center gap-1 hover:text-red-600">
                          <Heart className="w-4 h-4" />
                          {post.likes}
                        </button>
                        <button className="flex items-center gap-1 hover:text-blue-600">
                          <MessageCircle className="w-4 h-4" />
                          {post.comments}
                        </button>
                        <button className="flex items-center gap-1 hover:text-green-600">
                          <Share2 className="w-4 h-4" />
                          {post.shares}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Live Study Sessions */}
            <Card className="mt-8">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Video className="w-5 h-5 text-blue-600" />
                  Sessions d'Étude en Direct
                </CardTitle>
                <CardDescription>
                  Rejoignez une session collaborative
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {liveStudySessions.map((session) => (
                    <div key={session.id} className="border rounded-lg p-4 bg-gradient-to-r from-blue-50 to-indigo-50">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <h3 className="font-bold">{session.title}</h3>
                          <p className="text-sm text-gray-600">Animé par {session.host}</p>
                        </div>
                        <Badge className="bg-blue-600">{session.topic}</Badge>
                      </div>

                      <div className="grid grid-cols-3 gap-3 mb-3 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {session.startTime}
                        </div>
                        <div className="flex items-center gap-1">
                          <Video className="w-4 h-4" />
                          {session.duration}
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          {session.participants}/{session.maxParticipants}
                        </div>
                      </div>

                      <Button className="w-full bg-blue-600 hover:bg-blue-700">
                        Rejoindre la session
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Leaderboard */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-blue-600" />
                  Top Contributeurs
                </CardTitle>
                <CardDescription>
                  Classement de la semaine
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {leaderboard.map((user) => (
                    <div
                      key={user.rank}
                      className={`flex items-center gap-3 p-3 rounded-lg ${
                        user.rank <= 3 ? "bg-gradient-to-r from-yellow-50 to-orange-50" : "bg-gray-50"
                      }`}
                    >
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                          user.rank === 1
                            ? "bg-yellow-400 text-yellow-900"
                            : user.rank === 2
                            ? "bg-gray-300 text-gray-700"
                            : user.rank === 3
                            ? "bg-orange-300 text-orange-900"
                            : "bg-blue-200 text-blue-700"
                        }`}
                      >
                        {user.rank}
                      </div>
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                        {user.avatar}
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-sm">{user.name}</p>
                        <p className="text-xs text-gray-600">{user.points.toLocaleString()} points</p>
                      </div>
                      {user.rank <= 3 && <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Actions Rapides</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button className="w-full bg-blue-600 hover:bg-blue-700 flex items-center justify-center gap-2">
                  <Users className="w-4 h-4" />
                  Créer un groupe
                </Button>
                <Button variant="outline" className="w-full flex items-center justify-center gap-2">
                  <Video className="w-4 h-4" />
                  Lancer une session
                </Button>
                <Button variant="outline" className="w-full flex items-center justify-center gap-2">
                  <Share2 className="w-4 h-4" />
                  Partager un projet
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

