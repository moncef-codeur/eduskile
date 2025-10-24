import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";
import { useEffect, useState } from "react";
import { Spinner } from "@/components/ui/spinner";

interface ProtectedAdminRouteProps {
  children: React.ReactNode;
}

/**
 * Composant pour protéger les routes admin
 * Redirige vers la page de connexion si l'utilisateur n'est pas authentifié ou n'a pas le rôle admin
 */
export default function ProtectedAdminRoute({
  children,
}: ProtectedAdminRouteProps) {
  const { user, isAuthenticated } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [, navigate] = useLocation();

  useEffect(() => {
    if (isLoading) return;

    // Rediriger vers la connexion si pas authentifié
    if (!isAuthenticated) {
      navigate("/admin/login");
      return;
    }

    // Rediriger vers l'accueil si pas admin
    if (user?.role !== "admin") {
      navigate("/");
      return;
    }
  }, [isAuthenticated, isLoading, user, navigate]);

  // Afficher un spinner pendant le chargement
  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Spinner />
      </div>
    );
  }

  // Afficher un message d'erreur si pas authentifié
  if (!isAuthenticated) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Redirection vers la connexion...</p>
          <Spinner />
        </div>
      </div>
    );
  }

  // Afficher un message d'erreur si pas admin
  if (user?.role !== "admin") {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Accès refusé. Redirection...</p>
          <Spinner />
        </div>
      </div>
    );
  }

  // Afficher le contenu protégé
  return <>{children}</>;
}

