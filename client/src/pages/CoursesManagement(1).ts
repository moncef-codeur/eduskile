import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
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
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Edit2, Trash2, Plus } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import CourseForm from "@/components/admin/CourseForm";

interface Course {
  course: any;
  category: any | null;
}

export default function CoursesManagement() {
  const [showForm, setShowForm] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const { data: courses = [], isLoading } = trpc.courses.listAll.useQuery();
  const deleteCourseMutation = trpc.courses.delete.useMutation();

  const handleDelete = async () => {
    if (!deleteId) return;

    try {
      await deleteCourseMutation.mutateAsync({ id: deleteId });
      setDeleteId(null);
      toast.success("Cours supprimé avec succès");
    } catch (err) {
      console.error("Error deleting course:", err);
      toast.error("Erreur lors de la suppression du cours");
    }
  };

  const handleFormClose = () => {
    setShowForm(false);
    setSelectedCourse(null);
  };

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
          <h1 className="text-3xl font-bold tracking-tight">Gestion des cours</h1>
          <p className="text-gray-500 mt-2">
            Créez, modifiez et supprimez des cours
          </p>
        </div>
        <Button
          onClick={() => {
            setSelectedCourse(null);
            setShowForm(true);
          }}
          className="gap-2"
        >
          <Plus className="h-4 w-4" />
          Nouveau cours
        </Button>
      </div>

      {showForm && (
        <CourseForm
          course={selectedCourse?.course}
          onClose={handleFormClose}
        />
      )}

      <Card>
        <CardHeader>
          <CardTitle>Liste des cours ({courses.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {courses.length === 0 ? (
            <p className="text-gray-500 text-center py-8">
              Aucun cours trouvé. Créez un nouveau cours pour commencer.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Code</TableHead>
                    <TableHead>Titre</TableHead>
                    <TableHead>Catégorie</TableHead>
                    <TableHead>Niveau</TableHead>
                    <TableHead>Statut</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {courses.map((course) => (
                    <TableRow key={course.course.id}>
                      <TableCell className="font-mono text-sm">
                        {course.course.code}
                      </TableCell>
                      <TableCell className="font-medium">
                        {course.course.title}
                      </TableCell>
                      <TableCell>
                        {course.category?.name || "Non catégorisé"}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">
                          {course.course.level === "beginner"
                            ? "Débutant"
                            : course.course.level === "intermediate"
                              ? "Intermédiaire"
                              : "Avancé"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            course.course.isPublished === "yes"
                              ? "default"
                              : "secondary"
                          }
                        >
                          {course.course.isPublished === "yes"
                            ? "Publié"
                            : "Brouillon"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              setSelectedCourse(course);
                              setShowForm(true);
                            }}
                          >
                            <Edit2 className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setDeleteId(course.course.id)}
                          >
                            <Trash2 className="h-4 w-4 text-red-500" />
                          </Button>
                        </div>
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
            Êtes-vous sûr de vouloir supprimer ce cours ? Cette action est
            irréversible.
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

