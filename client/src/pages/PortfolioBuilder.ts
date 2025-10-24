import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { Link } from "wouter";
import {
  Award, Briefcase, Code, ExternalLink, Github, Linkedin, Mail,
  MapPin, Phone, Globe, Edit, Eye, Share2, Download, Plus,
  Calendar, Building, GraduationCap
} from "lucide-react";

export default function PortfolioBuilder() {
  const { user, isAuthenticated } = useAuth();
  const [isEditing, setIsEditing] = useState(false);

  // Récupérer le portfolio de l'utilisateur
  const { data: portfolio } = trpc.portfolio.getMyPortfolio.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  // Données mockées pour la démo
  const mockPortfolio = {
    id: "portfolio_1",
    slug: "sarah-martin",
    title: "Sarah Martin - Développeuse Full Stack",
    bio: "Passionnée par le développement web moderne et l'intelligence artificielle. 5 ans d'expérience dans la création d'applications web performantes et scalables.",
    avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    coverImageUrl: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&h=400&fit=crop",
    skills: JSON.stringify(["React", "TypeScript", "Node.js", "Python", "Docker", "AWS", "PostgreSQL", "MongoDB"]),
    socialLinks: JSON.stringify({
      github: "https://github.com/sarahmartin",
      linkedin: "https://linkedin.com/in/sarahmartin",
      email: "sarah.martin@example.com",
      website: "https://sarahmartin.dev"
    }),
    isPublic: "yes",
    viewCount: 1247,
    projects: [
      {
        id: "1",
        title: "Plateforme E-commerce",
        description: "Application e-commerce complète avec panier, paiement et gestion des commandes",
        imageUrl: "https://images.unsplash.com/photo-1557821552-17105176677c?w=600&h=400&fit=crop",
        projectUrl: "https://demo-ecommerce.com",
        githubUrl: "https://github.com/sarahmartin/ecommerce",
        technologies: JSON.stringify(["React", "Node.js", "PostgreSQL", "Stripe"]),
        category: "web",
        featured: "yes"
      },
      {
        id: "2",
        title: "Dashboard Analytics",
        description: "Tableau de bord analytique en temps réel avec visualisations interactives",
        imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
        projectUrl: "https://demo-analytics.com",
        githubUrl: "https://github.com/sarahmartin/analytics",
        technologies: JSON.stringify(["React", "D3.js", "Python", "FastAPI"]),
        category: "data",
        featured: "yes"
      },
      {
        id: "3",
        title: "Application Mobile Fitness",
        description: "App de suivi d'entraînement avec plans personnalisés et statistiques",
        imageUrl: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600&h=400&fit=crop",
        projectUrl: "https://demo-fitness.com",
        githubUrl: "https://github.com/sarahmartin/fitness",
        technologies: JSON.stringify(["React Native", "Firebase", "TensorFlow"]),
        category: "mobile",
        featured: "no"
      }
    ],
    experiences: [
      {
        id: "1",
        company: "TechCorp Solutions",
        position: "Lead Developer",
        description: "Direction technique d'une équipe de 5 développeurs. Architecture et développement de solutions cloud-native.",
        location: "Paris, France",
        startDate: new Date("2022-01-01"),
        endDate: null,
        isCurrent: "yes"
      },
      {
        id: "2",
        company: "StartupXYZ",
        position: "Full Stack Developer",
        description: "Développement d'applications web et mobiles. Mise en place de l'infrastructure DevOps.",
        location: "Lyon, France",
        startDate: new Date("2020-03-01"),
        endDate: new Date("2021-12-31"),
        isCurrent: "no"
      }
    ],
    certifications: [
      {
        id: "1",
        title: "Développement Web Avancé",
        issuer: "Eduskile",
        issueDate: new Date("2024-12-01"),
        credentialUrl: "https://eduskile.cloud/certificates/123"
      },
      {
        id: "2",
        title: "AWS Solutions Architect",
        issuer: "Amazon Web Services",
        issueDate: new Date("2024-06-15"),
        credentialUrl: "https://aws.amazon.com/certification/123"
      }
    ]
  };

  const portfolioData = portfolio || mockPortfolio;
  const skills = portfolioData.skills ? JSON.parse(portfolioData.skills) : [];
  const socialLinks = portfolioData.socialLinks ? JSON.parse(portfolioData.socialLinks) : {};

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 text-white">
        <div className="container mx-auto px-4 py-12">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
                <Award className="w-10 h-10" />
                Portfolio Builder Automatique
              </h1>
              <p className="text-xl text-blue-100">
                Créez votre portfolio professionnel en quelques clics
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
        {/* Actions Bar */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="flex items-center gap-1">
              <Eye className="w-4 h-4" />
              {portfolioData.viewCount} vues
            </Badge>
            <Badge className={portfolioData.isPublic === "yes" ? "bg-green-500" : "bg-gray-500"}>
              {portfolioData.isPublic === "yes" ? "Public" : "Privé"}
            </Badge>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="flex items-center gap-2">
              <Eye className="w-4 h-4" />
              Prévisualiser
            </Button>
            <Button variant="outline" className="flex items-center gap-2">
              <Share2 className="w-4 h-4" />
              Partager
            </Button>
            <Button variant="outline" className="flex items-center gap-2">
              <Download className="w-4 h-4" />
              Télécharger PDF
            </Button>
            <Button className="bg-blue-600 flex items-center gap-2">
              <Edit className="w-4 h-4" />
              Modifier
            </Button>
          </div>
        </div>

        {/* Portfolio Preview */}
        <div className="space-y-6">
          {/* Cover & Profile */}
          <Card className="overflow-hidden">
            <div className="h-48 bg-gradient-to-r from-blue-500 to-cyan-500 relative">
              {portfolioData.coverImageUrl && (
                <img
                  src={portfolioData.coverImageUrl || ""}
                  alt="Cover"
                  className="w-full h-full object-cover"
                />
              )}
            </div>
            <CardContent className="relative pt-16">
              <div className="absolute -top-16 left-8">
                <div className="w-32 h-32 rounded-full border-4 border-white bg-white overflow-hidden shadow-xl">
                  <img
                    src={portfolioData.avatarUrl || ""}
                    alt="Avatar"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="ml-44">
                <h2 className="text-3xl font-bold mb-2">{portfolioData.title}</h2>
                <p className="text-gray-600 mb-4">{portfolioData.bio}</p>
                <div className="flex flex-wrap gap-3">
                  {socialLinks.email && (
                    <a href={`mailto:${socialLinks.email}`} className="flex items-center gap-2 text-blue-600 hover:underline">
                      <Mail className="w-4 h-4" />
                      Email
                    </a>
                  )}
                  {socialLinks.github && (
                    <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-blue-600 hover:underline">
                      <Github className="w-4 h-4" />
                      GitHub
                    </a>
                  )}
                  {socialLinks.linkedin && (
                    <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-blue-600 hover:underline">
                      <Linkedin className="w-4 h-4" />
                      LinkedIn
                    </a>
                  )}
                  {socialLinks.website && (
                    <a href={socialLinks.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-blue-600 hover:underline">
                      <Globe className="w-4 h-4" />
                      Website
                    </a>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Skills */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Code className="w-5 h-5 text-blue-600" />
                Compétences
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill: string, index: number) => (
                  <Badge key={index} variant="outline" className="text-base py-2 px-4">
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Projects */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Code className="w-5 h-5 text-blue-600" />
                  Projets ({portfolioData.projects?.length || 0})
                </CardTitle>
                <Button size="sm" variant="outline" className="flex items-center gap-2">
                  <Plus className="w-4 h-4" />
                  Ajouter un projet
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {portfolioData.projects?.map((project: any) => {
                  const techs = project.technologies ? JSON.parse(project.technologies) : [];
                  return (
                    <Card key={project.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                      <div className="h-48 bg-gray-200 overflow-hidden">
                        <img
                          src={project.imageUrl}
                          alt={project.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <CardContent className="pt-4">
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="font-bold text-lg">{project.title}</h3>
                          {project.featured === "yes" && (
                            <Badge className="bg-yellow-500">Vedette</Badge>
                          )}
                        </div>
                        <p className="text-gray-600 text-sm mb-3">{project.description}</p>
                        <div className="flex flex-wrap gap-1 mb-3">
                          {techs.map((tech: string, idx: number) => (
                            <Badge key={idx} variant="outline" className="text-xs">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                        <div className="flex gap-2">
                          {project.projectUrl && (
                            <a href={project.projectUrl} target="_blank" rel="noopener noreferrer">
                              <Button size="sm" variant="outline" className="flex items-center gap-1">
                                <ExternalLink className="w-3 h-3" />
                                Demo
                              </Button>
                            </a>
                          )}
                          {project.githubUrl && (
                            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                              <Button size="sm" variant="outline" className="flex items-center gap-1">
                                <Github className="w-3 h-3" />
                                Code
                              </Button>
                            </a>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Experience */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-blue-600" />
                  Expérience professionnelle
                </CardTitle>
                <Button size="sm" variant="outline" className="flex items-center gap-2">
                  <Plus className="w-4 h-4" />
                  Ajouter une expérience
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {portfolioData.experiences?.map((exp: any) => (
                  <div key={exp.id} className="flex gap-4 border-l-2 border-blue-500 pl-4">
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-bold text-lg">{exp.position}</h3>
                          <p className="text-blue-600 flex items-center gap-2">
                            <Building className="w-4 h-4" />
                            {exp.company}
                          </p>
                        </div>
                        {exp.isCurrent === "yes" && (
                          <Badge className="bg-green-500">Actuel</Badge>
                        )}
                      </div>
                      <p className="text-gray-600 mb-2">{exp.description}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {new Date(exp.startDate).toLocaleDateString("fr-FR", { month: "short", year: "numeric" })}
                          {" - "}
                          {exp.endDate ? new Date(exp.endDate).toLocaleDateString("fr-FR", { month: "short", year: "numeric" }) : "Présent"}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {exp.location}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Certifications */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-blue-600" />
                  Certifications ({portfolioData.certifications?.length || 0})
                </CardTitle>
                <Button size="sm" variant="outline" className="flex items-center gap-2">
                  <Plus className="w-4 h-4" />
                  Ajouter une certification
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {portfolioData.certifications?.map((cert: any) => (
                  <Card key={cert.id} className="bg-gradient-to-br from-blue-50 to-cyan-50">
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <h3 className="font-bold mb-1">{cert.title}</h3>
                          <p className="text-sm text-gray-600">{cert.issuer}</p>
                          <p className="text-xs text-gray-500 mt-1">
                            {new Date(cert.issueDate).toLocaleDateString("fr-FR", { month: "long", year: "numeric" })}
                          </p>
                        </div>
                        <Award className="w-8 h-8 text-blue-600" />
                      </div>
                      {cert.credentialUrl && (
                        <a href={cert.credentialUrl} target="_blank" rel="noopener noreferrer">
                          <Button size="sm" variant="outline" className="w-full mt-3 flex items-center gap-2">
                            <ExternalLink className="w-3 h-3" />
                            Voir le certificat
                          </Button>
                        </a>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

