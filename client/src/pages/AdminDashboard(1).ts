import React, { useEffect, useState } from 'react';
import { trpc } from '../utils/trpc';
import AdminLayout from '../components/AdminLayout';
import { BarChart3, Users, BookOpen, TrendingUp } from 'lucide-react';

interface DashboardStats {
  totalCourses: number;
  totalUsers: number;
  totalEnrollments: number;
  totalCategories: number;
}

export const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats>({
    totalCourses: 0,
    totalUsers: 0,
    totalEnrollments: 0,
    totalCategories: 0,
  });
  const [loading, setLoading] = useState(true);

  // Récupérer les statistiques
  const coursesQuery = trpc.admin.courses.list.useQuery();
  const usersQuery = trpc.admin.users.list.useQuery();
  const enrollmentsQuery = trpc.admin.enrollments.list.useQuery();
  const categoriesQuery = trpc.admin.categories.list.useQuery();

  useEffect(() => {
    if (
      coursesQuery.data &&
      usersQuery.data &&
      enrollmentsQuery.data &&
      categoriesQuery.data
    ) {
      setStats({
        totalCourses: coursesQuery.data.length,
        totalUsers: usersQuery.data.length,
        totalEnrollments: enrollmentsQuery.data.length,
        totalCategories: categoriesQuery.data.length,
      });
      setLoading(false);
    }
  }, [coursesQuery.data, usersQuery.data, enrollmentsQuery.data, categoriesQuery.data]);

  const StatCard: React.FC<{
    title: string;
    value: number | string;
    icon: React.ReactNode;
    color: string;
  }> = ({ title, value, icon, color }) => (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm font-medium">{title}</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">{value}</p>
        </div>
        <div className={`${color} p-3 rounded-lg`}>{icon}</div>
      </div>
    </div>
  );

  return (
    <AdminLayout title="Tableau de bord">
      <div className="max-w-7xl mx-auto">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Formations"
            value={stats.totalCourses}
            icon={<BookOpen className="w-6 h-6 text-white" />}
            color="bg-blue-500"
          />
          <StatCard
            title="Catégories"
            value={stats.totalCategories}
            icon={<BarChart3 className="w-6 h-6 text-white" />}
            color="bg-green-500"
          />
          <StatCard
            title="Utilisateurs"
            value={stats.totalUsers}
            icon={<Users className="w-6 h-6 text-white" />}
            color="bg-purple-500"
          />
          <StatCard
            title="Inscriptions"
            value={stats.totalEnrollments}
            icon={<TrendingUp className="w-6 h-6 text-white" />}
            color="bg-orange-500"
          />
        </div>

        {/* Welcome Section */}
        <div className="bg-white rounded-lg shadow p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Bienvenue dans le back-office</h2>
          <p className="text-gray-600 mb-4">
            Gérez votre plateforme de formation en ligne. Créez des formations, gérez les utilisateurs,
            et suivez les inscriptions.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <a
              href="/admin/formations"
              className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg transition"
            >
              Créer une formation
            </a>
            <a
              href="/admin/users"
              className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-lg transition"
            >
              Gérer les utilisateurs
            </a>
            <a
              href="/admin/categories"
              className="bg-purple-500 hover:bg-purple-600 text-white font-semibold py-2 px-4 rounded-lg transition"
            >
              Gérer les catégories
            </a>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow p-8">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Actions rapides</h3>
          <div className="space-y-3">
            <a
              href="/admin/formations"
              className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition"
            >
              <p className="font-semibold text-gray-900">Voir toutes les formations</p>
              <p className="text-sm text-gray-600">Gérez vos formations existantes</p>
            </a>
            <a
              href="/admin/users"
              className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition"
            >
              <p className="font-semibold text-gray-900">Gérer les utilisateurs</p>
              <p className="text-sm text-gray-600">Voir et modifier les utilisateurs</p>
            </a>
            <a
              href="/admin/enrollments"
              className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition"
            >
              <p className="font-semibold text-gray-900">Voir les inscriptions</p>
              <p className="text-sm text-gray-600">Gérez les inscriptions aux formations</p>
            </a>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;

