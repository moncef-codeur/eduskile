import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { Link } from "wouter";
import {
  Users, Star, MessageCircle, Calendar, MapPin, Globe, Plus,
  CheckCircle, Clock, Zap, Award, TrendingUp, Send, Heart, Eye
} from "lucide-react";

export default function PeerLearning() {
  const { user, isAuthenticated } = useAuth();
  const [selectedTab, setSelectedTab] = useState("mentors");

  // Récupérer les données de peer learning
  const { data: mentors } = trpc.peerLearning.getAllMentors.useQuery({ limit: 10 });
  const { data: studyGroups } = trpc.peerLearning.getStudyGroups.useQuery({ limit: 20 });
  const { data: forumQuestions } = trpc.peerLearning.getForumQuestions.useQuery({ limit: 20 });

  // Données mockées pour la démo
  const mockMentors = [
    {
      id: "mentor_1",
      userId: "user_1",
      bio: "Senior Developer avec 10 ans d'expérience en Full Stack",
      expertise: JSON.stringify(["React", "Node.js", "System Design"]),
      yearsOfExperience: 10,
      rating: "4.9",
      totalSessions: 156,
      hourlyRate: "50€",
      languages: JSON.stringify(["Français", "Anglais"]),
      isActive: "yes",
    },
    {
      id: "mentor_2",
      userId: "user_2",
      bio: "Data Scientist spécialisée en Machine Learning et IA",
      expertise: JSON.stringify(["Python", "Machine Learning", "TensorFlow"]),
      yearsOfExperience: 8,
      rating: "4.8",
      totalSessions: 142,
      hourlyRate: "60€",
      languages: JSON.stringify(["Français", "Anglais", "Espagnol"]),
      isActive: "yes",
    },
    {
      id: "mentor_3",
      userId: "user_3",
      bio: "Product Manager avec expérience startup et GAFAM",
      expertise: JSON.stringify(["Product Strategy", "Leadership", "Growth"]),
      yearsOfExperience: 12,
      rating: "4.7",
      totalSessions: 128,
      hourlyRate: "70€",
      languages: JSON.stringify(["Français", "Anglais"]),
      isActive: "yes",
    },
  ];

  const mockStudyGroups = [
    {
      id: "group_1",
      name: "Python Avancé - Groupe d'Étude",
      description: "Groupe pour maîtriser les concepts avancés de Python",
      topic: "Python",
      currentMembers: 8,
      maxMembers: 15,
      isPrivate: "no",
      isActive: "yes",
      createdAt: new Date("2025-10-15"),
    },
    {
      id: "group_2",
      name: "React & Next.js - Projet Collaboratif",
      description: "Construisons ensemble un projet React/Next.js",
      topic: "React",
      currentMembers: 12,
      maxMembers: 20,
      isPrivate: "no",
      isActive: "yes",
      createdAt: new Date("2025-10-10"),
    },
    {
      id: "group_3",
      name: "Préparation Entretiens Techniques",
      description: "Préparation collective aux entretiens techniques",
      topic: "Interview Prep",
      currentMembers: 15,
      maxMembers: 25,
      isPrivate: "no",
      isActive: "yes",
      createdAt: new Date("2025-09-20"),
    },
  ];

  const mockQuestions = [
    {
      id: "q_1",
      userId: "user_1",
      title: "Comment optimiser une requête SQL complexe ?",
      content: "J'ai une requête qui prend 5 secondes à s'exécuter. Comment l'optimiser ?",
      views: 234,
      upvotes: 45,
      answerCount: 8,
      isSolved: "yes",
      createdAt: new Date("2025-10-22"),
    },
    {
      id: "q_2",
      userId: "user_2",
      title: "Quelle est la meilleure architecture pour une app React scalable ?",
      content: "Je dois construire une app React pour 1M d'utilisateurs. Quels patterns utiliser ?",
      views: 567,
      upvotes: 89,
      answerCount: 12,
      isSolved: "yes",
      createdAt: new Date("2025-10-21"),
    },
    {
      id: "q_3",
      userId: "user_3",
      title: "Comment déboguer une fuite mémoire en Node.js ?",
      content: "Mon serveur Node.js consomme de plus en plus de mémoire. Comment identifier la cause ?",
      views: 345,
      upvotes: 56,
      answerCount: 6,
      isSolved: "no",
      createdAt: new Date("2025-10-20"),
    },
  ];

  const currentMentors = mentors || mockMentors;
  const currentGroups = studyGroups || mockStudyGroups;
  const currentQuestions = forumQuestions || mockQuestions;

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-white to-blue-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 text-white">
        <div className="container mx-auto px-4 py-12">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
                <Users className="w-10 h-10" />
                Peer Learning & Mentorat
              </h1>
              <p className="text-xl text-cyan-100">
                Apprenez ensemble avec des mentors experts et une communauté active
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
        {/* Tabs */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="mentors">Mentors</TabsTrigger>
            <TabsTrigger value="groups">Groupes d'Étude</TabsTrigger>
            <TabsTrigger value="forum">Forum</TabsTrigger>
          </TabsList>

          {/* Mentors Tab */}
          <TabsContent value="mentors" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Award className="w-5 h-5 text-cyan-600" />
                      Nos Mentors Experts
                    </CardTitle>
                    <CardDescription>
                      {currentMentors.length} mentors disponibles pour vous guider
                    </CardDescription>
                  </div>
                  <Button className="bg-cyan-600 hover:bg-cyan-700 flex items-center gap-2">
                    <Plus className="w-4 h-4" />
                    Devenir Mentor
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {currentMentors.map((mentor: any) => {
                    const expertise = mentor.expertise ? JSON.parse(mentor.expertise) : [];
                    const languages = mentor.languages ? JSON.parse(mentor.languages) : [];
                    
                    return (
                      <Card key={mentor.id} className="hover:shadow-lg transition-shadow">
                        <CardContent className="pt-6">
                          <div className="flex items-start justify-between mb-3">
                            <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                              {mentor.bio.charAt(0)}
                            </div>
                            <div className="flex items-center gap-1">
                              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                              <span className="font-bold">{mentor.rating}</span>
                            </div>
                          </div>

                          <h3 className="font-bold mb-1">Mentor Expert</h3>
                          <p className="text-sm text-gray-600 mb-3">{mentor.bio}</p>

                          <div className="space-y-3">
                            <div>
                              <p className="text-xs font-semibold text-gray-500 mb-1">Expertise</p>
                              <div className="flex flex-wrap gap-1">
                                {expertise.slice(0, 3).map((skill: string, idx: number) => (
                                  <Badge key={idx} variant="outline" className="text-xs">
                                    {skill}
                                  </Badge>
                                ))}
                              </div>
                            </div>

                            <div className="flex items-center justify-between text-sm">
                              <span className="text-gray-600 flex items-center gap-1">
                                <Clock className="w-4 h-4" />
                                {mentor.totalSessions} sessions
                              </span>
                              <span className="text-gray-600 flex items-center gap-1">
                                <Globe className="w-4 h-4" />
                                {languages.length} langues
                              </span>
                            </div>

                            <div className="pt-3 border-t">
                              <div className="flex items-center justify-between mb-3">
                                <span className="font-bold text-lg">{mentor.hourlyRate}</span>
                                <Badge className="bg-cyan-600">Disponible</Badge>
                              </div>
                              <Button className="w-full bg-cyan-600 hover:bg-cyan-700 flex items-center gap-2">
                                <Calendar className="w-4 h-4" />
                                Réserver une session
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Study Groups Tab */}
          <TabsContent value="groups" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="w-5 h-5 text-cyan-600" />
                      Groupes d'Étude Actifs
                    </CardTitle>
                    <CardDescription>
                      Rejoignez un groupe ou créez le vôtre
                    </CardDescription>
                  </div>
                  <Button className="bg-cyan-600 hover:bg-cyan-700 flex items-center gap-2">
                    <Plus className="w-4 h-4" />
                    Créer un groupe
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {currentGroups.map((group: any) => (
                    <div key={group.id} className="border rounded-lg p-4 hover:bg-cyan-50 transition-colors">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <h3 className="font-bold text-lg">{group.name}</h3>
                          <p className="text-sm text-gray-600 mt-1">{group.description}</p>
                        </div>
                        <Badge className="bg-cyan-600">{group.topic}</Badge>
                      </div>

                      <div className="flex items-center justify-between mb-4 text-sm text-gray-600">
                        <span className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          {group.currentMembers}/{group.maxMembers} membres
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          Créé il y a {Math.floor((Date.now() - new Date(group.createdAt).getTime()) / (1000 * 60 * 60 * 24))} jours
                        </span>
                      </div>

                      <div className="flex gap-2">
                        <Button size="sm" className="bg-cyan-600 hover:bg-cyan-700 flex-1">
                          Rejoindre le groupe
                        </Button>
                        <Button size="sm" variant="outline">
                          Voir détails
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Forum Tab */}
          <TabsContent value="forum" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <MessageCircle className="w-5 h-5 text-cyan-600" />
                      Forum Communautaire
                    </CardTitle>
                    <CardDescription>
                      Posez vos questions et aidez les autres
                    </CardDescription>
                  </div>
                  <Button className="bg-cyan-600 hover:bg-cyan-700 flex items-center gap-2">
                    <Plus className="w-4 h-4" />
                    Poser une question
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {currentQuestions.map((question: any) => (
                    <div key={question.id} className="border rounded-lg p-4 hover:bg-cyan-50 transition-colors">
                      <div className="flex items-start gap-4">
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-2">
                            <h3 className="font-bold text-lg hover:text-cyan-600 cursor-pointer">
                              {question.title}
                            </h3>
                            {question.isSolved === "yes" && (
                              <Badge className="bg-green-500 flex items-center gap-1">
                                <CheckCircle className="w-3 h-3" />
                                Résolu
                              </Badge>
                            )}
                          </div>

                          <p className="text-sm text-gray-600 mb-3">{question.content}</p>

                          <div className="flex items-center gap-4 text-sm text-gray-500">
                            <span className="flex items-center gap-1">
                              <Eye className="w-4 h-4" />
                              {question.views} vues
                            </span>
                            <span className="flex items-center gap-1">
                              <Heart className="w-4 h-4" />
                              {question.upvotes} votes
                            </span>
                            <span className="flex items-center gap-1">
                              <MessageCircle className="w-4 h-4" />
                              {question.answerCount} réponses
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}


