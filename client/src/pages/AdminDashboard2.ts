import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";
import { trpc } from "@/lib/trpc";

export default function AdminDashboard() {
  const { data: stats, isLoading, error } = trpc.admin.getStats.useQuery();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <Spinner />
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>{error.message}</AlertDescription>
      </Alert>
    );
  }

  const statCards = [
    {
      title: "Cours",
      value: stats?.totalCourses || 0,
      description: "Nombre total de cours",
      color: "bg-blue-50 border-blue-200",
      textColor: "text-blue-600",
    },
    {
      title: "Catégories",
      value: stats?.totalCategories || 0,
      description: "Nombre total de catégories",
      color: "bg-green-50 border-green-200",
      textColor: "text-green-600",
    },
    {
      title: "Utilisateurs",
      value: stats?.totalUsers || 0,
      description: "Nombre total d'utilisateurs",
      color: "bg-purple-50 border-purple-200",
      textColor: "text-purple-600",
    },
    {
      title: "Inscriptions",
      value: stats?.totalEnrollments || 0,
      description: "Nombre total d'inscriptions",
      color: "bg-orange-50 border-orange-200",
      textColor: "text-orange-600",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Tableau de bord</h1>
        <p className="text-gray-500 mt-2">
          Bienvenue dans l'interface d'administration Eduskile
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card) => (
          <Card key={card.title} className={`border ${card.color}`}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                {card.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className={`text-3xl font-bold ${card.textColor}`}>
                {card.value}
              </div>
              <p className="text-xs text-gray-500 mt-1">{card.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Bienvenue</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-gray-700">
            Vous êtes connecté en tant qu'administrateur. Utilisez le menu de
            navigation pour gérer les cours, catégories, utilisateurs et
            inscriptions.
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-600">
            <li>
              <strong>Cours :</strong> Créez, modifiez et supprimez des cours
            </li>
            <li>
              <strong>Catégories :</strong> Organisez les cours par catégories
            </li>
            <li>
              <strong>Utilisateurs :</strong> Gérez les rôles et permissions
            </li>
            <li>
              <strong>Inscriptions :</strong> Gérez les inscriptions des
              utilisateurs
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}

