import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import Dashboard from '@/components/Dashboard';
import Clients from '@/components/Clients';
import Calendar from '@/components/Calendar';
import Treatments from '@/components/Treatments';
import Finance from '@/components/Finance';
import Stock from '@/components/Stock';
import Forms from '@/components/Forms';
import Reports from '@/components/Reports';
import Settings from '@/components/Settings';
import Notifications from '@/components/Notifications';
import Login from '@/components/Login';
import Landing from '@/components/Landing';
import Contact from '@/components/Contact';
import { Toaster } from '@/components/ui/toaster';
import { pt } from 'date-fns/locale';
import ClientPortalLogin from '@/components/ClientPortalLogin';
import ClientPortal from '@/components/ClientPortal';

const initialUsersData = {
  'dr.saude@clinica.com': {
    name: 'Dr. Saúde',
    specialty: 'Medicina Geral e Familiar',
    email: 'dr.saude@clinica.com',
    phone: '+351 912 345 678',
    bio: 'Médico de clínica geral e de família, focado em cuidado integral e prevenção.',
    avatar: 'https://horizons-cdn.hostinger.com/48bf9171-0541-44a3-a056-f50209f4fea7/294e6c6a280153f8591d5a23d71e9c34.png',
    role: 'Admin'
  },
  'superadmin@clinica.com': {
    name: 'Super Admin',
    specialty: 'Suporte Técnico',
    email: 'superadmin@clinica.com',
    phone: '+351 911 111 111',
    bio: 'Acesso total para gestão e suporte da plataforma.',
    avatar: 'https://i.pravatar.cc/150?u=superadmin',
    role: 'Super Admin'
  },
  'joao.pereira@clinica.com': {
    name: 'Dr. João Pereira',
    specialty: 'Profissional',
    email: 'joao.pereira@clinica.com',
    phone: '+351 922 222 222',
    bio: 'Profissional de saúde com foco em clínica geral.',
    avatar: 'https://images.unsplash.com/photo-1597589022928-bb3d854129a3',
    role: 'Profissional'
  },
  'carla.souza@clinica.com': {
    name: 'Carla Souza', 
    specialty: 'Recepcionista',
    email: 'carla.souza@clinica.com', 
    phone: '+351 933 333 333',
    bio: 'Responsável pelo agendamento e atendimento ao cliente.',
    role: 'Recepcionista', 
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2' 
  },
  'ana.costa@clinica.com': {
    name: 'Dra. Ana Costa', 
    specialty: 'Profissional',
    email: 'ana.costa@clinica.com', 
    phone: '+351 944 444 444',
    bio: 'Especialista em tratamentos corporais e dermatologia.',
    role: 'Profissional', 
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956' 
  },
};

const initialNotificationsData = [
  { id: 1, type: 'critical', icon: 'ShieldAlert', title: 'Pagamento Atrasado', message: 'O pagamento de €800,00 da cliente Ana Carolina está atrasado.', time: '30 min atrás', read: false, details: { client: 'Ana Carolina', value: '€800,00', invoiceId: 'FAT-2025-08-123', dueDate: '10/09/2025' } },
  { id: 2, type: 'warning', icon: 'AlertTriangle', title: 'Stock Baixo', message: 'O stock de Botox está com apenas 2 unidades restantes.', time: '2 horas atrás', read: false, details: { product: 'Botox (50 Unidades)', currentStock: 2, minStock: 5, supplier: 'PharmaEstetic' } },
  { id: 3, type: 'info', icon: 'Gift', title: 'Aniversariante do Dia', message: 'Hoje é aniversário da cliente Fernanda Lima. Que tal enviar um voucher?', time: '4 horas atrás', read: false, details: { client: 'Fernanda Lima', age: 34, lastVisit: '15/06/2025' } },
  { id: 4, type: 'success', icon: 'CheckCircle', title: 'Pagamento Recebido', message: 'Pagamento de €1.200,00 de Juliana Costa foi confirmado.', time: '1 dia atrás', read: true, details: { client: 'Juliana Costa', value: '€1.200,00', invoiceId: 'FAT-2025-09-101', paymentMethod: 'Cartão de Crédito' } },
  { id: 5, type: 'warning', icon: 'AlertTriangle', title: 'Cliente a Aguardar', message: 'Mariana Santos está a aguardar na receção há 10 minutos.', time: '1 dia atrás', read: true, details: { client: 'Mariana Santos', appointmentTime: '14:30', professional: 'Dr. João Pereira' } },
  { id: 6, type: 'critical', icon: 'ShieldAlert', title: 'Consentimento Não Assinado', message: 'A consulta de Beatriz Almeida em 1h não possui consentimento assinado.', time: '1 dia atrás', read: false, details: { client: 'Beatriz Almeida', appointmentTime: '16:00', procedure: 'Preenchimento Labial' } },
  { id: 7, type: 'info', icon: 'Info', title: 'Nova Avaliação', message: 'Juliana Costa deixou uma avaliação de 5 estrelas.', time: '2 dias atrás', read: true, details: { client: 'Juliana Costa', rating: 5, comment: 'Adorei o resultado! O Dr. Saúde é um excelente profissional. Recomendo a todos!' } },
];

const ProtectedRoute = ({ user, children }) => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!user) {
      navigate('/', { state: { from: location } });
    }
  }, [user, navigate, location]);
  return user ? children : null;
};

const ClientProtectedRoute = ({ children }) => {
  const navigate = useNavigate();
  const isClientAuthenticated = sessionStorage.getItem('clientAuthenticated') === 'true';

  useEffect(() => {
    if (!isClientAuthenticated) {
      navigate('/portal');
    }
  }, [isClientAuthenticated, navigate]);

  return isClientAuthenticated ? children : null;
};

const MainLayout = ({ user, setUser, appointments, setAppointments, addAppointment, notifications, setNotifications, users, setUsers, clientPortalPassword, setClientPortalPassword }) => {
  const [activeSection, setActiveSection] = useState('dashboard');
  const unreadCount = notifications.filter(n => !n.read).length;

  const addClient = () => {
    setActiveSection('clients');
    window.dispatchEvent(new CustomEvent('openAddClientModal'));
  };

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return <Dashboard appointments={appointments} setActiveSection={setActiveSection} user={user} />;
      case 'clients':
        return <Clients />;
      case 'calendar':
        return <Calendar appointments={appointments} setAppointments={setAppointments} addAppointment={addAppointment} />;
      case 'treatments':
        return <Treatments />;
      case 'stock':
        return <Stock setActiveSection={setActiveSection} setNotifications={setNotifications}/>;
      case 'finance':
        return <Finance setActiveSection={setActiveSection} />;
      case 'forms':
        return <Forms setActiveSection={setActiveSection} />;
      case 'reports':
        return <Reports />;
      case 'settings':
        return <Settings user={user} setUser={setUser} users={users} setUsers={setUsers} clientPortalPassword={clientPortalPassword} setClientPortalPassword={setClientPortalPassword} />;
      case 'notifications':
        return <Notifications notifications={notifications} setNotifications={setNotifications} />;
      default:
        return <Dashboard appointments={appointments} setActiveSection={setActiveSection} user={user} />;
    }
  };

  return (
    <>
      <div className="flex min-h-screen bg-background">
        <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} unreadCount={unreadCount} />
        <div className="flex-1 lg:ml-72 flex flex-col h-screen">
          <Header addAppointment={addAppointment} addClient={addClient} user={user} setUser={setUser} />
          <div className="flex-1 flex flex-col overflow-hidden">
            <main className="flex-1 p-8 lg:p-10 xl:p-12 overflow-y-auto">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSection}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.35, ease: 'easeInOut' }}
                  className="h-full"
                >
                  {renderContent()}
                </motion.div>
              </AnimatePresence>
            </main>
            <div className="mt-8 mb-8 pt-8 border-t border-border px-8 text-sm text-muted-foreground flex flex-col md:flex-row items-center justify-between">
              <span>© 2025 Dr. Alena. Todos os direitos reservados.</span>
              <span>
                Desenvolvido por 
                <a href="https://etos.pt" target="_blank" rel="noreferrer" className="font-semibold text-primary hover:underline">Etos.pt</a>
              </span>
            </div>
          </div>
        </div>
        <Toaster />
      </div>
    </>
  );
};

function App() {
  const location = useLocation();
  const [user, setUser] = useState(() => {
    const savedUser = sessionStorage.getItem('crmUser');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [users, setUsers] = useState(() => {
    const savedUsers = localStorage.getItem('crmUsers');
    return savedUsers ? JSON.parse(savedUsers) : initialUsersData;
  });

  const [clientPortalPassword, setClientPortalPassword] = useState(() => {
    return localStorage.getItem('clientPortalPassword') || 'cliente2025';
  });

  useEffect(() => {
    localStorage.setItem('crmUsers', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('clientPortalPassword', clientPortalPassword);
  }, [clientPortalPassword]);

  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem('crmNotifications');
    return saved ? JSON.parse(saved) : initialNotificationsData;
  });

  useEffect(() => {
    localStorage.setItem('crmNotifications', JSON.stringify(notifications));
  }, [notifications]);

  const handleLogin = (userData) => {
    setUser(userData);
    sessionStorage.setItem('crmUser', JSON.stringify(userData));
  };
  
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === 'crmUser' && e.newValue) {
        setUser(JSON.parse(e.newValue));
      }
      if (e.key === 'crmUsers' && e.newValue) {
        setUsers(JSON.parse(e.newValue));
      }
      if (e.key === 'clientPortalPassword' && e.newValue) {
        setClientPortalPassword(e.newValue);
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const [appointments, setAppointments] = useState(() => {
    const savedAppointments = localStorage.getItem('crmAppointments');
    const initialAppointments = [
      { id: '1', date: new Date(2025, 8, 15, 9, 0), client: 'Ana Carolina', type: 'Procedimento', status: 'Confirmado' },
      { id: '2', date: new Date(2025, 8, 15, 10, 30), client: 'Mariana Santos', type: 'Procedimento', status: 'Agendado' },
      { id: '3', date: new Date(2025, 8, 15, 14, 0), client: 'Juliana Costa', type: 'Retorno', status: 'Confirmado' },
      { id: '4', date: new Date(2025, 8, 16, 16, 30), client: 'Fernanda Lima', type: 'Avaliação', status: 'Realizado' },
      { id: '5', date: new Date(2025, 8, 17, 17, 30), client: 'Beatriz Almeida', type: 'Procedimento', status: 'Cancelado' },
    ];
    if (savedAppointments) {
      return JSON.parse(savedAppointments).map(app => ({...app, date: new Date(app.date)}));
    }
    return initialAppointments;
  });

  useEffect(() => {
    localStorage.setItem('crmAppointments', JSON.stringify(appointments));
  }, [appointments]);

  // Sempre rola ao topo ao mudar de rota
  useEffect(() => {
    try {
      // Se existir hash na rota, mantém a intenção de topo
      if (location.hash) {
        // Aguarda render para evitar layout shift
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

  const addAppointment = (newAppointment) => {
    setAppointments(prev => [...prev, newAppointment].sort((a,b) => a.date - b.date));
  };

  return (
    <>
      <Helmet>
        <title>Dr. Alena</title>
        <meta name="description" content="CRM para gestão de clínicas de medicina geral e familiar, por Dr. Alena. Minimalista, tecnológico e confiável." />
        <link rel="icon" type="image/png" href="/favicon.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800&family=Playfair+Display:wght@700&display=swap" rel="stylesheet" />
      </Helmet>
      
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login onLogin={handleLogin} users={users} />} />
        <Route path="/portal" element={<ClientPortalLogin />} />
        <Route path="/portal/exames" element={
          <ClientProtectedRoute>
            <ClientPortal />
          </ClientProtectedRoute>
        } />
        <Route path="/*" element={
          <ProtectedRoute user={user}>
            <MainLayout 
              user={user} 
              setUser={setUser}
              users={users}
              setUsers={setUsers}
              appointments={appointments}
              setAppointments={setAppointments}
              addAppointment={addAppointment}
              notifications={notifications}
              setNotifications={setNotifications}
              clientPortalPassword={clientPortalPassword}
              setClientPortalPassword={setClientPortalPassword}
            />
          </ProtectedRoute>
        } />
      </Routes>
    </>
  );
}

export default App;