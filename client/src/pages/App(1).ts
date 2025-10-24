import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { lazy, Suspense } from "react";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Loading from "./components/Loading";
import Home from "./pages/HomeNew";
import CourseCatalog from "./pages/courses/CourseCatalog";
import CourseDetail from "./pages/courses/CourseDetail";
import Dashboard from "./pages/user/DashboardNew";
import AdminLayout from "./pages/admin/AdminLayout";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import CoursesManagement from "./pages/admin/CoursesManagement";
import CategoriesManagement from "./pages/admin/CategoriesManagement";
import UsersManagement from "./pages/admin/UsersManagement";
import EnrollmentsManagement from "./pages/admin/EnrollmentsManagement";
import ProtectedAdminRoute from "./components/ProtectedAdminRoute";
import Pricing from "./pages/Pricing";
import About from "./pages/About";
import Certificate from "./pages/Certificate";
import CourseLesson from "./pages/courses/CourseLesson";
import CourseDemo from "./pages/CourseDemo";
import FAQ from "./pages/FAQ";
import Innovations from "./pages/Innovations";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";

// Lazy load innovation pages for better performance
const InnovationsHub = lazy(() => import("./pages/innovations/InnovationsHub"));
const Gamification = lazy(() => import("./pages/innovations/Gamification"));
const PortfolioBuilder = lazy(() => import("./pages/innovations/PortfolioBuilder"));
const VirtualLabs = lazy(() => import("./pages/innovations/VirtualLabs"));
const AIAdaptive = lazy(() => import("./pages/innovations/AIAdaptive"));
const PeerLearning = lazy(() => import("./pages/innovations/PeerLearning"));
const CareerServices = lazy(() => import("./pages/innovations/CareerServices"));
const Microlearning = lazy(() => import("./pages/innovations/Microlearning"));
const AIFeedback = lazy(() => import("./pages/innovations/AIFeedback"));
const PersonalizedPaths = lazy(() => import("./pages/innovations/PersonalizedPaths"));
const SocialLearning = lazy(() => import("./pages/innovations/SocialLearning"));
const OfflineLearning = lazy(() => import("./pages/innovations/OfflineLearning"));
const VRLearning = lazy(() => import("./pages/innovations/VRLearning"));
const Demo = lazy(() => import("./pages/Demo"));
const ARDemo = lazy(() => import("./pages/innovations/ARDemo"));
const Checkout = lazy(() => import("./pages/Checkout"));

function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/courses"} component={CourseCatalog} />
      <Route path={"/courses/:id"} component={CourseDetail} />
      <Route path={"/courses/:courseId/lesson/:lessonId"} component={CourseLesson} />
      <Route path={"demo"} component={CourseDemo} />
      <Route path={"/dashboard"} component={Dashboard} />
      <Route path={"/pricing"} component={Pricing} />
      <Route path={"/checkout/:planId"} component={Checkout} />
      <Route path={"/about"} component={About} />
      <Route path={"/certificate/:id"} component={Certificate} />
        <Route path="/faq" component={FAQ} />
      <Route path="/innovations" component={InnovationsHub} />
      <Route path="/innovations/gamification" component={Gamification} />
      <Route path="/innovations/portfolio" component={PortfolioBuilder} />
      <Route path="/innovations/virtual-labs" component={VirtualLabs} />
      <Route path="/innovations/ai-adaptive" component={AIAdaptive} />
      <Route path="/innovations/peer-learning" component={PeerLearning} />
      <Route path="/innovations/career-services" component={CareerServices} />
      <Route path="/innovations/microlearning" component={Microlearning} />
      <Route path="/innovations/ai-feedback" component={AIFeedback} />
      <Route path="/innovations/personalized-paths" component={PersonalizedPaths} />
      <Route path="/innovations/social-learning" component={SocialLearning} />
      <Route path="/innovations/offline-learning" component={OfflineLearning} />
      <Route path="/innovations/vr-learning" component={VRLearning} />
      <Route path="/demo" component={Demo} />     <Route path="/innovations/ar-demo" component={ARDemo} />
      <Route path={"/privacy"} component={Privacy} />
      <Route path={"/terms"} component={Terms} />
      
      {/* Admin routes */}
      <Route path={"/admin/login"} component={AdminLogin} />
      
      <Route path={"/admin/dashboard"}>
        {() => (
          <ProtectedAdminRoute>
            <AdminLayout>
              <AdminDashboard />
            </AdminLayout>
          </ProtectedAdminRoute>
        )}
      </Route>
      <Route path={"/admin/courses"}>
        {() => (
          <ProtectedAdminRoute>
            <AdminLayout>
              <CoursesManagement />
            </AdminLayout>
          </ProtectedAdminRoute>
        )}
      </Route>
      <Route path={"/admin/categories"}>
        {() => (
          <ProtectedAdminRoute>
            <AdminLayout>
              <CategoriesManagement />
            </AdminLayout>
          </ProtectedAdminRoute>
        )}
      </Route>
      <Route path={"/admin/users"}>
        {() => (
          <ProtectedAdminRoute>
            <AdminLayout>
              <UsersManagement />
            </AdminLayout>
          </ProtectedAdminRoute>
        )}
      </Route>
      <Route path={"/admin/enrollments"}>
        {() => (
          <ProtectedAdminRoute>
            <AdminLayout>
              <EnrollmentsManagement />
            </AdminLayout>
          </ProtectedAdminRoute>
        )}
      </Route>
      
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Suspense fallback={<Loading fullScreen text="Chargement de la page..." />}>
            <Router />
          </Suspense>
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;

