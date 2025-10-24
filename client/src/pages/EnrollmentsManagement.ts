import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Trash2, Plus, X } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

interface Enrollment {
  enrollment: {
    id: string;
    userId: string;
    courseId: string;
    enrolledAt: Date | null;
    completedAt: Date | null;
    progress: string | null;
  };
  user: {
    id: string;
    name: string | null;
    email: string | null;
    loginMethod: string | null;
    role: "user" | "admin";
    createdAt: Date | null;
    lastSignedIn: Date | null;
  } | null;
  course: any | null;
}

interface User {
  id: string;
  name: string | null;
  email: string | null;
}

export default function EnrollmentsManagement() {
  const [showForm, setShowForm] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    userId: "",
    courseId: "",
  });

  const { data: enrollments = [], isLoading: enrollmentsLoading } =
    trpc.admin.listEnrollments.useQuery();
  const { data: allUsers = [], isLoading: usersLoading } =
    trpc.admin.listUsers.useQuery();
  const { data: allCourses = [], isLoading: coursesLoading } =
    trpc.courses.listAll.useQuery();

  const enrollMutation = trpc.admin.enrollUser.useMutation();
  const removeMutation = trpc.admin.removeEnrollment.useMutation();

  const users: User[] = allUsers.map((u) => ({
    id: u.id,
    name: u.name,
    email: u.email,
  }));

  const courses: any[] = allCourses.map((c) => ({
    id: c.course.id,
    code: c.course.code,
    title: c.course.title,
  }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.userId || !formData.courseId) {
      toast.error("Veuillez sélectionner un utilisateur et un cours");
      return;
    }

    try {
      await enrollMutation.mutateAsync({
        userId: formData.userId,
        courseId: formData.courseId,
      });

      toast.success("Utilisateur inscrit avec succès");
      setShowForm(false);
      setFormData({ userId: "", courseId: "" });
    } catch (err) {
      console.error("Error enrolling user:", err);
      toast.error(
        err instanceof Error ? err.message : "Erreur lors de l'inscription"
      );
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;

    try {
      await removeMutation.mutateAsync({ enrollmentId: deleteId });
      setDeleteId(null);
      toast.success("Inscription supprimée avec succès");
    } catch (err) {
      console.error("Error removing enrollment:", err);
      toast.error("Erreur lors de la suppression de l'inscription");
    }
  };

  const isLoading = enrollmentsLoading || usersLoading || coursesLoading;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Gestion des inscriptions
          </h1>
          <p className="text-gray-500 mt-2">
            Gérez les inscriptions des utilisateurs aux cours
          </p>
        </div>
        <Button onClick={() => setShowForm(true)} className="gap-2">
          <Plus className="h-4 w-4" />
          Nouvelle inscription
        </Button>
      </div>

      {showForm && (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Inscrire un utilisateur</CardTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowForm(false)}
            >
              <X className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="user">Utilisateur *</Label>
                <Select
                  value={formData.userId}
                  onValueChange={(value) =>
                    setFormData({ ...formData, userId: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner un utilisateur" />
                  </SelectTrigger>
                  <SelectContent>
                    {users.map((user) => (
                      <SelectItem key={user.id} value={user.id}>
                        {user.name || user.email || user.id}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="course">Cours *</Label>
                <Select
                  value={formData.courseId}
                  onValueChange={(value) =>
                    setFormData({ ...formData, courseId: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner un cours" />
                  </SelectTrigger>
                  <SelectContent>
                    {courses.map((course: any) => (
                      <SelectItem key={course.id} value={course.id}>
                        {course.code} - {course.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex gap-3 justify-end">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowForm(false)}
                >
                  Annuler
                </Button>
                <Button type="submit">Inscrire</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Liste des inscriptions ({enrollments.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {enrollments.length === 0 ? (
            <p className="text-gray-500 text-center py-8">
              Aucune inscription trouvée.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Utilisateur</TableHead>
                    <TableHead>Cours</TableHead>
                    <TableHead>Progression</TableHead>
                    <TableHead>Inscrit le</TableHead>
                    <TableHead>Statut</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {enrollments.map((enrollment) => (
                    <TableRow key={enrollment.enrollment.id}>
                      <TableCell className="font-medium">
                        {enrollment.user?.name ||
                          enrollment.user?.email ||
                          "N/A"}
                      </TableCell>
                      <TableCell>
                        {enrollment.course?.title || "N/A"}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="w-16 bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-blue-600 h-2 rounded-full"
                              style={{
                                width: `${parseInt(enrollment.enrollment.progress || "0") || 0}%`,
                              }}
                            />
                          </div>
                          <span className="text-sm">
                            {enrollment.enrollment.progress || "0"}%
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm">
                        {enrollment.enrollment.enrolledAt
                          ? new Date(
                              enrollment.enrollment.enrolledAt
                            ).toLocaleDateString("fr-FR")
                          : "N/A"}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            enrollment.enrollment.completedAt
                              ? "default"
                              : "secondary"
                          }
                        >
                          {enrollment.enrollment.completedAt
                            ? "Complété"
                            : "En cours"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() =>
                            setDeleteId(enrollment.enrollment.id)
                          }
                        >
                          <Trash2 className="h-4 w-4 text-red-500" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogTitle>Confirmer la suppression</AlertDialogTitle>
          <AlertDialogDescription>
            Êtes-vous sûr de vouloir supprimer cette inscription ? Cette action
            est irréversible.
          </AlertDialogDescription>
          <div className="flex gap-3 justify-end">
            <AlertDialogCancel>Annuler</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-red-600">
              Supprimer
            </AlertDialogAction>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

