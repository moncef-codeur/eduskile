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
  Briefcase, FileText, Zap, Target, CheckCircle, MapPin, DollarSign,
  Building, Users, TrendingUp, Send, Heart, ExternalLink, Download
} from "lucide-react";

export default function CareerServices() {
  const { user, isAuthenticated } = useAuth();
  const [selectedTab, setSelectedTab] = useState("resume");

  // Récupérer les données de career services
  const { data: resume } = trpc.careerServices.getMyResume.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  const { data: jobOffers } = trpc.careerServices.getJobOffers.useQuery({ limit: 20 });
  const { data: applications } = trpc.careerServices.getMyApplications.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  const { data: jobMatches } = trpc.careerServices.getMyJobMatches.useQuery(
    { limit: 10 },
    { enabled: isAuthenticated }
  );

  // Données mockées pour la démo
  const mockResume = {
    id: "resume_1",
    userId: "user_1",
    title: "Développeur Full Stack Senior",
    summary: "Développeur passionné avec 8 ans d'expérience en création d'applications web scalables",
    skills: JSON.stringify(["React", "Node.js", "TypeScript", "PostgreSQL", "Docker", "AWS"]),
    aiScore: "87",
    aiSuggestions: JSON.stringify([
      "Ajouter plus de projets concrets",
      "Détailler vos réalisations avec chiffres",
      "Inclure vos certifications"
    ]),
    isPublic: "yes",
  };

  const mockJobOffers = [
    {
      id: "job_1",
      companyName: "TechCorp Solutions",
      title: "Senior Full Stack Developer",
      location: "Paris, France",
      type: "full-time",
      remote: "hybrid",
      salary: "60-75k€",
      requiredSkills: JSON.stringify(["React", "Node.js", "PostgreSQL"]),
      experienceLevel: "senior",
      postedAt: new Date("2025-10-22"),
    },
    {
      id: "job_2",
      companyName: "StartupXYZ",
      title: "Lead Frontend Engineer",
      location: "Lyon, France",
      type: "full-time",
      remote: "yes",
      salary: "55-70k€",
      requiredSkills: JSON.stringify(["React", "TypeScript", "Next.js"]),
      experienceLevel: "senior",
      postedAt: new Date("2025-10-21"),
    },
    {
      id: "job_3",
      companyName: "CloudServices Inc",
      title: "DevOps Engineer",
      location: "Remote",
      type: "full-time",
      remote: "yes",
      salary: "50-65k€",
      requiredSkills: JSON.stringify(["Docker", "Kubernetes", "AWS"]),
      experienceLevel: "mid",
      postedAt: new Date("2025-10-20"),
    },
  ];

  const mockApplications = [
    {
      id: "app_1",
      jobId: "job_1",
      status: "interview",
      appliedAt: new Date("2025-10-15"),
      jobTitle: "Senior Full Stack Developer",
      company: "TechCorp Solutions",
    },
    {
      id: "app_2",
      jobId: "job_2",
      status: "reviewing",
      appliedAt: new Date("2025-10-18"),
      jobTitle: "Lead Frontend Engineer",
      company: "StartupXYZ",
    },
    {
      id: "app_3",
      jobId: "job_3",
      status: "pending",
      appliedAt: new Date("2025-10-20"),
      jobTitle: "DevOps Engineer",
      company: "CloudServices Inc",
    },
  ];

  const mockJobMatches = [
    {
      id: "match_1",
      jobId: "job_1",
      matchScore: "95",
      matchReasons: JSON.stringify(["Toutes les compétences requises", "Expérience senior", "Localisation préférée"]),
      status: "applied",
    },
    {
      id: "match_2",
      jobId: "job_2",
      matchScore: "88",
      matchReasons: JSON.stringify(["Excellente correspondance React/TypeScript", "Télétravail disponible"]),
      status: "viewed",
    },
    {
      id: "match_3",
      jobId: "job_4",
      matchScore: "82",
      matchReasons: JSON.stringify(["Compétences DevOps en développement", "Croissance potentielle"]),
      status: "suggested",
    },
  ];

  const currentResume = resume || mockResume;
  const currentJobs = jobOffers || mockJobOffers;
  const currentApplications = applications || mockApplications;
  const currentMatches = jobMatches || mockJobMatches;

  const skills = currentResume.skills ? JSON.parse(currentResume.skills as string) : [];
  const suggestions = currentResume.aiSuggestions ? JSON.parse(currentResume.aiSuggestions as string) : [];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-gray-500";
      case "reviewing":
        return "bg-blue-500";
      case "interview":
        return "bg-green-500";
      case "rejected":
        return "bg-red-500";
      case "accepted":
        return "bg-green-600";
      default:
        return "bg-gray-500";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "pending":
        return "En attente";
      case "reviewing":
        return "En examen";
      case "interview":
        return "Entretien";
      case "rejected":
        return "Rejetée";
      case "accepted":
        return "Acceptée";
      default:
        return status;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 text-white">
        <div className="container mx-auto px-4 py-12">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
                <Briefcase className="w-10 h-10" />
                Services Carrière
              </h1>
              <p className="text-xl text-orange-100">
                Trouvez l'emploi idéal et préparez-vous pour réussir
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
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="resume">CV Intelligent</TabsTrigger>
            <TabsTrigger value="matches">Job Matching</TabsTrigger>
            <TabsTrigger value="applications">Candidatures</TabsTrigger>
            <TabsTrigger value="jobs">Offres d'Emploi</TabsTrigger>
          </TabsList>

          {/* Resume Tab */}
          <TabsContent value="resume" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="w-5 h-5 text-orange-600" />
                      Votre CV Intelligent
                    </CardTitle>
                    <CardDescription>
                      Optimisé par IA pour maximiser vos chances
                    </CardDescription>
                  </div>
                  <Button className="bg-orange-600 hover:bg-orange-700 flex items-center gap-2">
                    <Download className="w-4 h-4" />
                    Télécharger
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* CV Score */}
                <div className="bg-gradient-to-r from-orange-50 to-red-50 p-6 rounded-lg">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="font-bold text-lg">Score CV</h3>
                      <p className="text-sm text-gray-600">Évaluation par IA</p>
                    </div>
                    <div className="text-right">
                      <p className="text-4xl font-bold text-orange-600">{currentResume.aiScore}</p>
                      <p className="text-sm text-gray-600">/100</p>
                    </div>
                  </div>
                  <Progress value={parseInt(currentResume.aiScore || "0")} className="h-3" />
                </div>

                {/* Resume Content */}
                <div>
                  <h3 className="font-bold text-lg mb-2">{currentResume.title}</h3>
                  <p className="text-gray-700 mb-4">{currentResume.summary}</p>

                  <div className="mb-6">
                    <h4 className="font-semibold mb-3">Compétences</h4>
                    <div className="flex flex-wrap gap-2">
                      {skills.map((skill: string, idx: number) => (
                        <Badge key={idx} className="bg-orange-600">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                {/* AI Suggestions */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h4 className="font-bold mb-3 flex items-center gap-2">
                    <Zap className="w-5 h-5 text-blue-600" />
                    Suggestions IA pour améliorer votre CV
                  </h4>
                  <ul className="space-y-2">
                    {suggestions.map((suggestion: string, idx: number) => (
                      <li key={idx} className="flex items-start gap-2 text-sm">
                        <span className="text-blue-600 font-bold mt-0.5">•</span>
                        <span>{suggestion}</span>
                      </li>
                    ))}
                  </ul>
                  <Button size="sm" className="mt-4 bg-blue-600 hover:bg-blue-700">
                    Appliquer les suggestions
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Job Matching Tab */}
          <TabsContent value="matches" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-orange-600" />
                  Offres Recommandées pour Vous
                </CardTitle>
                <CardDescription>
                  Basées sur votre profil et vos compétences
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {currentMatches.map((match: any) => {
                    const matchScore = parseInt(match.matchScore);
                    const reasons = match.matchReasons ? JSON.parse(match.matchReasons) : [];
                    
                    return (
                      <div key={match.id} className="border rounded-lg p-4 hover:shadow-lg transition-shadow">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <h3 className="font-bold text-lg">Offre d'emploi</h3>
                            <p className="text-sm text-gray-600">Correspondance excellente</p>
                          </div>
                          <div className="text-right">
                            <p className="text-3xl font-bold text-orange-600">{matchScore}%</p>
                            <p className="text-xs text-gray-500">Match</p>
                          </div>
                        </div>

                        <Progress value={matchScore} className="h-2 mb-3" />

                        <div className="mb-3">
                          <p className="text-sm font-semibold text-gray-700 mb-1">Pourquoi cette correspondance :</p>
                          <ul className="text-sm text-gray-600 space-y-1">
                            {reasons.map((reason: string, idx: number) => (
                              <li key={idx} className="flex items-center gap-2">
                                <CheckCircle className="w-3 h-3 text-green-600" />
                                {reason}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <Button className="w-full bg-orange-600 hover:bg-orange-700">
                          Voir l'offre complète
                        </Button>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Applications Tab */}
          <TabsContent value="applications" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Send className="w-5 h-5 text-orange-600" />
                  Mes Candidatures
                </CardTitle>
                <CardDescription>
                  Suivi de vos candidatures en cours
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {currentApplications.map((app: any) => (
                    <div key={app.id} className="border rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="font-bold">{app.jobTitle}</h3>
                          <p className="text-sm text-gray-600 flex items-center gap-1">
                            <Building className="w-4 h-4" />
                            {app.company}
                          </p>
                        </div>
                        <Badge className={getStatusColor(app.status)}>
                          {getStatusLabel(app.status)}
                        </Badge>
                      </div>

                      <p className="text-xs text-gray-500 mb-3">
                        Candidature envoyée le {new Date(app.appliedAt).toLocaleDateString("fr-FR")}
                      </p>

                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="flex-1">
                          Voir l'offre
                        </Button>
                        <Button size="sm" variant="outline" className="flex-1">
                          Retirer
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Job Offers Tab */}
          <TabsContent value="jobs" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-orange-600" />
                  Offres d'Emploi
                </CardTitle>
                <CardDescription>
                  {currentJobs.length} offres disponibles
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {currentJobs.map((job: any) => {
                    const skills = job.requiredSkills ? JSON.parse(job.requiredSkills) : [];
                    
                    return (
                      <div key={job.id} className="border rounded-lg p-4 hover:bg-orange-50 transition-colors">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <h3 className="font-bold text-lg">{job.title}</h3>
                            <p className="text-sm text-gray-600 flex items-center gap-2">
                              <Building className="w-4 h-4" />
                              {job.companyName}
                            </p>
                          </div>
                          <Badge className="bg-orange-600">{job.type}</Badge>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-3 text-sm">
                          <div className="flex items-center gap-1 text-gray-600">
                            <MapPin className="w-4 h-4" />
                            {job.location}
                          </div>
                          <div className="flex items-center gap-1 text-gray-600">
                            <DollarSign className="w-4 h-4" />
                            {job.salary}
                          </div>
                          <div className="flex items-center gap-1 text-gray-600">
                            <Users className="w-4 h-4" />
                            {job.remote === "yes" ? "Remote" : job.remote === "hybrid" ? "Hybrid" : "On-site"}
                          </div>
                          <div className="text-gray-600">
                            Posté il y a {Math.floor((Date.now() - new Date(job.postedAt).getTime()) / (1000 * 60 * 60 * 24))} jours
                          </div>
                        </div>

                        <div className="mb-3">
                          <p className="text-xs font-semibold text-gray-700 mb-1">Compétences requises :</p>
                          <div className="flex flex-wrap gap-1">
                            {skills.map((skill: string, idx: number) => (
                              <Badge key={idx} variant="outline" className="text-xs">
                                {skill}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div className="flex gap-2">
                          <Button size="sm" className="flex-1 bg-orange-600 hover:bg-orange-700">
                            Postuler
                          </Button>
                          <Button size="sm" variant="outline" className="flex-1">
                            Plus d'infos
                          </Button>
                        </div>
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

