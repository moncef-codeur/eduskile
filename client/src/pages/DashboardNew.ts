import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { 
  BookOpen, Award, TrendingUp, Clock, PlayCircle, Target, Flame, 
  Trophy, Star, Zap, Calendar, BarChart3, TrendingDown, CheckCircle2
} from "lucide-react";
import { LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function DashboardNew() {
  const { user } = useAuth();

  // Récupérer les cours de l'utilisateur
  const { data: enrolledCourses, isLoading: coursesLoading } = trpc.enrollments.getMyCourses.useQuery();

  // Récupérer les certificats
  const { data: certificates, isLoading: certificatesLoading } = trpc.certificates.getMyCertificates.useQuery();

  const completedCourses = enrolledCourses?.filter((item: any) => item.enrollment.completedAt) || [];
  const inProgressCourses = enrolledCourses?.filter((item: any) => !item.enrollment.completedAt) || [];

  // Données simulées pour les graphiques
  const progressData = [
    { name: 'Lun', heures: 2, completed: 1 },
    { name: 'Mar', heures: 3, completed: 2 },
    { name: 'Mer', heures: 1.5, completed: 1 },
    { name: 'Jeu', heures: 4, completed: 3 },
    { name: 'Ven', heures: 2.5, completed: 2 },
    { name: 'Sam', heures: 5, completed: 4 },
    { name: 'Dim', heures: 3, completed: 2 },
  ];

  const categoryData = [
    { name: 'Développement', value: 40, color: '#3b82f6' },
    { name: 'Design', value: 25, color: '#8b5cf6' },
    { name: 'Marketing', value: 20, color: '#ec4899' },
    { name: 'Business', value: 15, color: '#f59e0b' },
  ];

  const badges = [
    { id: 1, name: 'Premier pas', description: 'Première formation commencée', icon: Star, earned: true, color: 'text-yellow-500' },
    { id: 2, name: 'Assidu', description: '7 jours consécutifs', icon: Flame, earned: true, color: 'text-orange-500' },
    { id: 3, name: 'Expert', description: '5 formations complétées', icon: Trophy, earned: false, color: 'text-purple-500' },
    { id: 4, name: 'Rapide', description: 'Formation en moins de 7 jours', icon: Zap, earned: true, color: 'text-blue-500' },
    { id: 5, name: 'Perfectionniste', description: '100% sur 3 quiz', icon: Target, earned: false, color: 'text-green-500' },
    { id: 6, name: 'Marathonien', description: '50 heures d\'apprentissage', icon: TrendingUp, earned: false, color: 'text-indigo-500' },
  ];

  const totalHours = 42;
  const streak = 7;
  const averageScore = 87;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header avec gradient */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 py-12">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2">Bonjour, {user?.name || user?.email?.split('@')[0]} ! 👋</h1>
              <p className="text-blue-100 text-lg">Continuez votre parcours d'apprentissage</p>
            </div>
            <div className="hidden md:flex items-center gap-6">
              <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <Flame className="h-8 w-8 mx-auto mb-2 text-orange-300" />
                <div className="text-3xl font-bold">{streak}</div>
                <div className="text-sm text-blue-100">jours de suite</div>
              </div>
              <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <Clock className="h-8 w-8 mx-auto mb-2 text-blue-300" />
                <div className="text-3xl font-bold">{totalHours}h</div>
                <div className="text-sm text-blue-100">d'apprentissage</div>
              </div>
              <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <Trophy className="h-8 w-8 mx-auto mb-2 text-yellow-300" />
                <div className="text-3xl font-bold">{averageScore}%</div>
                <div className="text-sm text-blue-100">score moyen</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Statistiques principales */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8 -mt-16">
          <Card className="border-none shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-gray-600">En cours</CardTitle>
                <div className="bg-blue-100 p-2 rounded-lg">
                  <BookOpen className="h-5 w-5 text-blue-600" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">{inProgressCourses.length}</div>
              <p className="text-sm text-gray-500 mt-1">formations actives</p>
            </CardContent>
          </Card>

          <Card className="border-none shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-gray-600">Terminées</CardTitle>
                <div className="bg-green-100 p-2 rounded-lg">
                  <CheckCircle2 className="h-5 w-5 text-green-600" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">{completedCourses.length}</div>
              <p className="text-sm text-gray-500 mt-1">formations complétées</p>
            </CardContent>
          </Card>

          <Card className="border-none shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-gray-600">Certificats</CardTitle>
                <div className="bg-purple-100 p-2 rounded-lg">
                  <Award className="h-5 w-5 text-purple-600" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">{certificates?.length || 0}</div>
              <p className="text-sm text-gray-500 mt-1">obtenus</p>
            </CardContent>
          </Card>

          <Card className="border-none shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-gray-600">Badges</CardTitle>
                <div className="bg-yellow-100 p-2 rounded-lg">
                  <Star className="h-5 w-5 text-yellow-600" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">{badges.filter(b => b.earned).length}/{badges.length}</div>
              <p className="text-sm text-gray-500 mt-1">débloqués</p>
            </CardContent>
          </Card>
        </div>

        {/* Graphiques et activité */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Graphique de progression */}
          <Card className="border-none shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-blue-600" />
                Activité de la semaine
              </CardTitle>
              <CardDescription>Heures d'apprentissage et leçons complétées</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={progressData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="name" stroke="#888" />
                  <YAxis stroke="#888" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#fff', border: '1px solid #e0e0e0', borderRadius: '8px' }}
                  />
                  <Legend />
                  <Bar dataKey="heures" fill="#3b82f6" name="Heures" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="completed" fill="#8b5cf6" name="Leçons" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Répartition par catégorie */}
          <Card className="border-none shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-purple-600" />
                Répartition des formations
              </CardTitle>
              <CardDescription>Par catégorie d'apprentissage</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Badges et récompenses */}
        <Card className="border-none shadow-lg mb-8">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-yellow-600" />
                  Badges et récompenses
                </CardTitle>
                <CardDescription>Débloquez des badges en progressant dans vos formations</CardDescription>
              </div>
              <Badge variant="secondary" className="text-lg px-4 py-2">
                {badges.filter(b => b.earned).length}/{badges.length}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {badges.map((badge) => (
                <div
                  key={badge.id}
                  className={`relative p-4 rounded-xl border-2 transition-all ${
                    badge.earned
                      ? 'bg-gradient-to-br from-white to-gray-50 border-gray-200 hover:shadow-lg'
                      : 'bg-gray-50 border-gray-200 opacity-50'
                  }`}
                >
                  <div className="text-center">
                    <div className={`mx-auto w-16 h-16 rounded-full flex items-center justify-center mb-3 ${
                      badge.earned ? 'bg-gradient-to-br from-yellow-100 to-orange-100' : 'bg-gray-200'
                    }`}>
                      <badge.icon className={`h-8 w-8 ${badge.earned ? badge.color : 'text-gray-400'}`} />
                    </div>
                    <h4 className="font-semibold text-sm mb-1">{badge.name}</h4>
                    <p className="text-xs text-gray-500">{badge.description}</p>
                    {badge.earned && (
                      <CheckCircle2 className="absolute top-2 right-2 h-5 w-5 text-green-500" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Formations en cours */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Formations en cours</h2>
              <p className="text-gray-600 mt-1">Continuez là où vous vous êtes arrêté</p>
            </div>
            <Button asChild className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
              <Link href="/courses">
                <a>Parcourir le catalogue</a>
              </Link>
            </Button>
          </div>

          {coursesLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="border-none shadow-lg">
                  <CardHeader>
                    <Skeleton className="h-40 w-full mb-4 rounded-xl" />
                    <Skeleton className="h-6 w-3/4 mb-2" />
                    <Skeleton className="h-4 w-full" />
                  </CardHeader>
                </Card>
              ))}
            </div>
          ) : inProgressCourses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {inProgressCourses.map((item: any) => {
                const course = item.course;
                const enrollment = item.enrollment;
                const progress = parseInt(enrollment.progress || "0");

                return (
                  <Card key={enrollment.id} className="border-none shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 group">
                    <CardHeader>
                      {/* Thumbnail */}
                      <div className="relative h-48 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl mb-4 overflow-hidden">
                        {course?.thumbnailUrl ? (
                          <img
                            src={course.thumbnailUrl}
                            alt={course.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <BookOpen className="h-16 w-16 text-gray-400" />
                          </div>
                        )}
                        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold">
                          {progress}%
                        </div>
                      </div>

                      <CardTitle className="line-clamp-2 text-lg">{course?.title}</CardTitle>
                      <CardDescription className="line-clamp-2">
                        {course?.description || "Aucune description"}
                      </CardDescription>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      {/* Progression */}
                      <div className="space-y-2">
                        <Progress value={progress} className="h-2" />
                        <div className="flex items-center justify-between text-sm text-gray-600">
                          <span>{progress}% complété</span>
                          <span>{course?.duration || '-'}</span>
                        </div>
                      </div>

                      <Button asChild className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                        <Link href={`/learn/${course?.id}`}>
                          <a className="flex items-center gap-2">
                            <PlayCircle className="h-4 w-4" />
                            Continuer la formation
                          </a>
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          ) : (
            <Card className="border-none shadow-lg">
              <CardContent className="flex flex-col items-center justify-center py-16">
                <div className="bg-gradient-to-br from-blue-100 to-purple-100 p-6 rounded-full mb-6">
                  <BookOpen className="h-16 w-16 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold mb-2 text-gray-900">Aucune formation en cours</h3>
                <p className="text-gray-600 mb-6 text-center max-w-md">
                  Commencez votre parcours d'apprentissage en vous inscrivant à une formation
                </p>
                <Button asChild size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                  <Link href="/courses">
                    <a>Explorer les formations</a>
                  </Link>
                </Button>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Certificats */}
        {certificates && certificates.length > 0 && (
          <div>
            <div className="mb-6">
              <h2 className="text-3xl font-bold text-gray-900">Mes certificats</h2>
              <p className="text-gray-600 mt-1">Vos accomplissements et certifications</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {certificates.map((item: any) => (
                <Card key={item.certificate.id} className="border-none shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 bg-gradient-to-br from-white to-yellow-50">
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="bg-gradient-to-br from-yellow-400 to-orange-500 p-3 rounded-xl">
                        <Award className="h-6 w-6 text-white" />
                      </div>
                      <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white border-none">
                        Certificat
                      </Badge>
                    </div>
                    <CardTitle className="line-clamp-2">{item.course?.title}</CardTitle>
                    <CardDescription>
                      Obtenu le {new Date(item.certificate.issuedAt || "").toLocaleDateString("fr-FR")}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="outline" className="w-full border-2 hover:bg-yellow-50">
                      Télécharger le certificat
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

