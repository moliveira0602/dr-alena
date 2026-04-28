import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import { Toaster } from '@/components/ui/toaster';
import { useApp } from '@/lib/context/AppContext';

import AIAssistant from '@/components/AIAssistant';

const MainLayout: React.FC = () => {
  const { user, setUser, notifications, addAppointment } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="flex-1 lg:ml-80 flex flex-col h-screen">
        <Header />
        <div className="flex-1 flex flex-col overflow-hidden">
          <main className="flex-1 p-8 lg:p-10 xl:p-12 overflow-y-auto">
            <div className="max-w-[1440px] mx-auto w-full h-full">
              <AnimatePresence mode="wait">
                <motion.div
                  key={location.pathname}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.35, ease: 'easeInOut' }}
                  className="h-full"
                >
                  <Outlet />
                </motion.div>
              </AnimatePresence>
            </div>
          </main>
          <div className="mt-8 mb-8 pt-8 border-t border-border px-8 text-sm text-muted-foreground flex flex-col md:flex-row items-center justify-between">
            <span>© {new Date().getFullYear()} Dr. Alena. Todos os direitos reservados.</span>
            <span>
              Desenvolvido por 
              <a href="https://etos.pt" target="_blank" rel="noreferrer" className="font-semibold text-primary hover:underline">Etos.pt</a>
            </span>
          </div>
        </div>
      </div>
      <Toaster />
      <AIAssistant />
    </div>
  );
};

export default MainLayout;
