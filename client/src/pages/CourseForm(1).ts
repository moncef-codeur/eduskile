import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Spinner } from "@/components/ui/spinner";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { X } from "lucide-react";

interface CourseFormProps {
  course?: {
    id: string;
    code: string;
    title: string;
    description: string | null;
    categoryId: string | null;
    thumbnailUrl: string | null;
    level: "beginner" | "intermediate" | "advanced";
    language: string;
    duration: string | null;
    price: string | null;
    isPublished: "yes" | "no";
    createdAt: Date;
    updatedAt: Date;
  };
  onClose: () => void;
}

export default function CourseForm({ course, onClose }: CourseFormProps) {
  const [formData, setFormData] = useState({
    code: course?.code || "",
    title: course?.title || "",
    description: course?.description || "",
    categoryId: course?.categoryId || "",
    level: course?.level || "beginner",
    language: course?.language || "fr",
    duration: course?.duration || "",
    price: course?.price || "",
    isPublished: course?.isPublished === "yes",
  });

  const { data: categories = [] } = trpc.categories.list.useQuery();
  const createMutation = trpc.courses.create.useMutation();
  const updateMutation = trpc.courses.update.useMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.code || !formData.title) {
      toast.error("Le code et le titre sont obligatoires");
      return;
    }

    try {
      if (course?.id) {
        // Mise à jour
        await updateMutation.mutateAsync({
          id: course.id,
          ...formData,
          isPublished: formData.isPublished ? "yes" : "no",
        });
        toast.success("Cours mis à jour avec succès");
      } else {
        // Création
        await createMutation.mutateAsync({
          ...formData,
          isPublished: formData.isPublished ? "yes" : "no",
        });
        toast.success("Cours créé avec succès");
      }

      onClose();
    } catch (err) {
      console.error("Error saving course:", err);
      toast.error(
        err instanceof Error ? err.message : "Erreur lors de l'enregistrement"
      );
    }
  };

  const isSubmitting = createMutation.isPending || updateMutation.isPending;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>
          {course ? "Modifier le cours" : "Créer un nouveau cours"}
        </CardTitle>
        <Button variant="ghost" size="sm" onClick={onClose}>
          <X className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="code">Code du cours *</Label>
              <Input
                id="code"
                value={formData.code}
                onChange={(e) =>
                  setFormData({ ...formData, code: e.target.value })
                }
                placeholder="ex: WEB-101"
                disabled={!!course}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="title">Titre *</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                placeholder="Titre du cours"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              placeholder="Description du cours"
              rows={4}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="category">Catégorie</Label>
              <Select
                value={formData.categoryId}
                onValueChange={(value) =>
                  setFormData({ ...formData, categoryId: value })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionner une catégorie" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat.id} value={cat.id}>
                      {cat.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="level">Niveau</Label>
              <Select
                value={formData.level}
                onValueChange={(value) =>
                  setFormData({
                    ...formData,
                    level: value as "beginner" | "intermediate" | "advanced",
                  })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="beginner">Débutant</SelectItem>
                  <SelectItem value="intermediate">Intermédiaire</SelectItem>
                  <SelectItem value="advanced">Avancé</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="duration">Durée</Label>
              <Input
                id="duration"
                value={formData.duration}
                onChange={(e) =>
                  setFormData({ ...formData, duration: e.target.value })
                }
                placeholder="ex: 40 heures"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="price">Prix</Label>
              <Input
                id="price"
                value={formData.price}
                onChange={(e) =>
                  setFormData({ ...formData, price: e.target.value })
                }
                placeholder="ex: 99.99"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Switch
                id="published"
                checked={formData.isPublished}
                onCheckedChange={(checked) =>
                  setFormData({ ...formData, isPublished: checked })
                }
              />
              <Label htmlFor="published" className="cursor-pointer">
                Publier ce cours
              </Label>
            </div>
          </div>

          <div className="flex gap-3 justify-end">
            <Button variant="outline" onClick={onClose} disabled={isSubmitting}>
              Annuler
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Spinner className="mr-2 h-4 w-4" />
                  Enregistrement...
                </>
              ) : course ? (
                "Mettre à jour"
              ) : (
                "Créer"
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

