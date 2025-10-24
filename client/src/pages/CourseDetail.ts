import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useRoute, Link } from "wouter";
import { BookOpen, Clock, TrendingUp, CheckCircle2, PlayCircle, Award, ArrowLeft } from "lucide-react";
import { toast } from "sonner";

export default function CourseDetail() {
  const [, params] = useRoute("/courses/:id");
  const courseId = params?.id;
  const { user, isAuthenticated } = useAuth();

  // Récupérer les détails du cours
  const { data: course, isLoading } = trpc.courses.getById.useQuery(
    { id: courseId || "" },
    { enabled: !!courseId }
  );

  // Mutation pour s'inscrire au cours
  const enrollMutation = trpc.enrollments.enroll.useMutation({
    onSuccess: (data: any) => {
      if (data.alreadyEnrolled) {
        toast.info("Vous êtes déjà inscrit à cette formation");
      } else {
        toast.success("Inscription réussie ! Vous pouvez maintenant commencer la formation");
      }
    },
    onError: (error: any) => {
      toast.error("Erreur lors de l'inscription : " + error.message);
    },
  });

  const handleEnroll = () => {
    if (!isAuthenticated) {
      toast.error("Veuillez vous connecter pour vous inscrire");
      return;
    }
    if (courseId) {
      enrollMutation.mutate({ courseId });
    }
  };

  const getLevelLabel = (level: string) => {
    switch (level) {
      case "beginner":
        return "Débutant";
      case "intermediate":
        return "Intermédiaire";
      case "advanced":
        return "Avancé";
      default:
        return level;
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <Skeleton className="h-8 w-32 mb-8" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Skeleton className="h-64 w-full mb-6" />
              <Skeleton className="h-10 w-3/4 mb-4" />
              <Skeleton className="h-20 w-full" />
            </div>
            <div>
              <Skeleton className="h-96 w-full" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <BookOpen className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2">Formation introuvable</h2>
          <p className="text-muted-foreground mb-4">
            La formation que vous recherchez n'existe pas ou a été supprimée.
          </p>
          <Button asChild>
            <Link href="/courses">
              <a>Retour au catalogue</a>
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  const totalLessons = course.chapters?.reduce((acc: number, chapter: any) => acc + (chapter.lessons?.length || 0), 0) || 0;

  return (
    <div className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <div className="border-b bg-muted/30">
        <div className="container mx-auto px-4 py-4">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/courses">
              <a className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Retour au catalogue
              </a>
            </Link>
          </Button>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contenu principal */}
          <div className="lg:col-span-2">
            {/* Image de couverture */}
            <div className="relative h-64 bg-muted rounded-lg mb-6 overflow-hidden">
              {course.thumbnailUrl ? (
                <img
                  src={course.thumbnailUrl}
                  alt={course.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <BookOpen className="h-24 w-24 text-muted-foreground" />
                </div>
              )}
            </div>

            {/* Titre et badges */}
            <div className="mb-6">
              <div className="flex gap-2 mb-4">
                <Badge variant="outline">{course.level && getLevelLabel(course.level)}</Badge>
                <Badge variant="secondary">{course.language || "FR"}</Badge>
              </div>
              <h1 className="text-3xl font-bold mb-4">{course.title}</h1>
              <p className="text-lg text-muted-foreground">{course.description}</p>
            </div>

            {/* Informations clés */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5 text-primary" />
                    <CardTitle className="text-sm">Chapitres</CardTitle>
                  </div>
                  <CardDescription className="text-2xl font-bold">
                    {course.chapters?.length || 0}
                  </CardDescription>
                </CardHeader>
              </Card>
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2">
                    <PlayCircle className="h-5 w-5 text-primary" />
                    <CardTitle className="text-sm">Leçons</CardTitle>
                  </div>
                  <CardDescription className="text-2xl font-bold">{totalLessons}</CardDescription>
                </CardHeader>
              </Card>
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-primary" />
                    <CardTitle className="text-sm">Durée</CardTitle>
                  </div>
                  <CardDescription className="text-2xl font-bold">
                    {course.duration || "N/A"}
                  </CardDescription>
                </CardHeader>
              </Card>
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2">
                    <Award className="h-5 w-5 text-primary" />
                    <CardTitle className="text-sm">Certificat</CardTitle>
                  </div>
                  <CardDescription className="text-2xl font-bold">Oui</CardDescription>
                </CardHeader>
              </Card>
            </div>

            {/* Contenu du cours */}
            <Card>
              <CardHeader>
                <CardTitle>Contenu de la formation</CardTitle>
                <CardDescription>
                  {course.chapters?.length || 0} chapitre{(course.chapters?.length || 0) > 1 ? "s" : ""} • {totalLessons} leçon{totalLessons > 1 ? "s" : ""}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {course.chapters && course.chapters.length > 0 ? (
                  <Accordion type="single" collapsible className="w-full">
                    {course.chapters.map((chapter: any, index: number) => (
                      <AccordionItem key={chapter.id} value={`chapter-${index}`}>
                        <AccordionTrigger>
                          <div className="flex items-center gap-2">
                            <span className="font-semibold">{chapter.title}</span>
                            <Badge variant="outline" className="ml-2">
                              {chapter.lessons?.length || 0} leçon{(chapter.lessons?.length || 0) > 1 ? "s" : ""}
                            </Badge>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent>
                          {chapter.description && (
                            <p className="text-sm text-muted-foreground mb-4">{chapter.description}</p>
                          )}
                          {chapter.lessons && chapter.lessons.length > 0 ? (
                            <ul className="space-y-2">
                              {chapter.lessons.map((lesson: any) => (
                                <li key={lesson.id} className="flex items-center gap-2 text-sm">
                                  <PlayCircle className="h-4 w-4 text-primary" />
                                  <span>{lesson.title}</span>
                                  {lesson.duration && (
                                    <span className="text-muted-foreground ml-auto">{lesson.duration}</span>
                                  )}
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p className="text-sm text-muted-foreground">Aucune leçon disponible</p>
                          )}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                ) : (
                  <p className="text-muted-foreground">Aucun contenu disponible pour cette formation</p>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div>
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle>Commencer la formation</CardTitle>
                <CardDescription>
                  Inscrivez-vous pour accéder à tout le contenu
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Bouton d'essai gratuit */}
                <Button
                  className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                  size="lg"
                  asChild
                >
                  <Link href="/courses/FR-001/lesson/lesson-1">
                    <a className="flex items-center gap-2">
                      <PlayCircle className="h-5 h-5" />
                      Essayer gratuitement (5 min)
                    </a>
                  </Link>
                </Button>

                {isAuthenticated ? (
                  <Button
                    className="w-full"
                    size="lg"
                    onClick={handleEnroll}
                    disabled={enrollMutation.isPending}
                  >
                    {enrollMutation.isPending ? "Inscription..." : "S'inscrire maintenant"}
                  </Button>
                ) : (
                  <Button className="w-full" size="lg" asChild>
                    <a href="/api/auth/login">Se connecter pour s'inscrire</a>
                  </Button>
                )}

                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-600" />
                    <span>Accès illimité à vie</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-600" />
                    <span>Certificat de réussite</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-600" />
                    <span>Support instructeur</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-600" />
                    <span>Accès mobile et desktop</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

