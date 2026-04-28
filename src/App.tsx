import React, { useEffect, ReactNode, lazy, Suspense } from 'react';
import { Helmet } from 'react-helmet';
import { Routes, Route, useNavigate, useLocation, Navigate } from 'react-router-dom';
import { useApp } from '@/lib/context/AppContext';
import { Loader2 } from 'lucide-react';

// Lazy Loading de Componentes para Performance
const MainLayout = lazy(() => import('@/components/MainLayout'));
const Dashboard = lazy(() => import('@/components/Dashboard'));
const Clients = lazy(() => import('@/components/Clients'));
const Calendar = lazy(() => import('@/components/Calendar'));
const Treatments = lazy(() => import('@/components/Treatments'));
const Finance = lazy(() => import('@/components/Finance'));
const Stock = lazy(() => import('@/components/Stock'));
const Forms = lazy(() => import('@/components/Forms'));
const Reports = lazy(() => import('@/components/Reports'));
const Settings = lazy(() => import('@/components/Settings'));
const Notifications = lazy(() => import('@/components/Notifications'));
const Login = lazy(() => import('@/components/Login'));
const Landing = lazy(() => import('@/components/Landing'));
const Contact = lazy(() => import('@/components/Contact'));
const ClientPortalLogin = lazy(() => import('@/components/ClientPortalLogin'));
const ClientPortal = lazy(() => import('@/components/ClientPortal'));
const Signup = lazy(() => import('@/components/Signup'));

// Loading Fallback
const PageLoader = () => (
  <div className="flex items-center justify-center min-h-screen bg-background">
    <Loader2 className="w-10 h-10 animate-spin text-primary" />
  </div>
);

interface ProtectedRouteProps {
  children: ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { user } = useApp();
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  return <>{children}</>;
};

const ClientProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const isClientAuthenticated = sessionStorage.getItem('clientAuthenticated') === 'true';

  if (!isClientAuthenticated) {
    return <Navigate to="/portal" replace />;
  }

  return <>{children}</>;
};

function App() {
  const location = useLocation();
  const { handleLogin, users } = useApp();

  useEffect(() => {
    try {
      if (location.hash) {
        requestAnimationFrame(() => {
          const el = document.getElementById(location.hash.slice(1));
          if (el) {
            el.scrollIntoView({ behavior: 'instant', block: 'start' });
          } else {
            window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
          }
        });
      } else {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      }
    } catch {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.hash]);

  return (
    <>
      <Helmet>
        {/* SEO Básico */}
        <title>Dr. Alena — Gestão Médica de Alta Performance</title>
        <meta name="description" content="A plataforma definitiva para gestão de clínicas de medicina geral e familiar. Gestão de pacientes, faturação e agenda num único ecossistema inteligente." />
        <meta name="keywords" content="gestão médica, software clínica, medicina de família, crm médico, portugal, dralena" />
        <link rel="canonical" href="https://dralena.online" />
        <meta name="theme-color" content="#0f172a" />

        {/* OpenGraph (Facebook / LinkedIn) */}
        <meta property="og:title" content="Dr. Alena — Gestão Médica Inteligente" />
        <meta property="og:description" content="Redefina a eficiência da sua clínica com tecnologia de ponta e interface premium." />
        <meta property="og:url" content="https://dralena.online" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://dralena.online/og-image.png" />
        <meta property="og:site_name" content="Dr. Alena" />

        {/* Twitter Cards */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Dr. Alena — Gestão Médica Inteligente" />
        <meta name="twitter:description" content="O software de gestão que a sua clínica merece." />
        <meta name="twitter:image" content="https://dralena.online/og-image.png" />

        <link rel="icon" type="image/png" href="/favicon.png" />
      </Helmet>
      
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* Rotas Públicas */}
          <Route path="/" element={<Landing />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login onLogin={handleLogin} users={users} />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/portal" element={<ClientPortalLogin />} />
          
          {/* Portal do Cliente */}
          <Route path="/portal/exames" element={
            <ClientProtectedRoute>
              <ClientPortal />
            </ClientProtectedRoute>
          } />
          
          {/* Rotas Privadas (Dashboard) */}
          <Route path="/" element={
            <ProtectedRoute>
              <MainLayout />
            </ProtectedRoute>
          }>
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="clients" element={<Clients />} />
            <Route path="calendar" element={<Calendar />} />
            <Route path="treatments" element={<Treatments />} />
            <Route path="stock" element={<Stock />} />
            <Route path="finance" element={<Finance />} />
            <Route path="forms" element={<Forms />} />
            <Route path="reports" element={<Reports />} />
            <Route path="notifications" element={<Notifications />} />
            <Route path="settings" element={<Settings />} />
            
            {/* Redirecionar /* para dashboard se autenticado */}
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Route>
        </Routes>
      </Suspense>
    </>
  );
}

export default App;