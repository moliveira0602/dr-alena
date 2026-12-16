import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { Toaster } from '@/components/ui/toaster';
import { useApp } from '@/lib/context/AppContext';

import AIAssistant from '@/components/AIAssistant';

const MainLayout: React.FC = () => {
  const { user, setUser, notifications, addAppointment } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <Dialog open={menuOpen} onOpenChange={setMenuOpen}>
        <DialogContent className="left-0 top-0 h-[100dvh] w-72 max-w-[85vw] translate-x-0 translate-y-0 gap-0 rounded-none p-0 sm:rounded-none lg:hidden data-[state=open]:slide-in-from-left data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-top-0 data-[state=closed]:slide-out-to-top-0 data-[state=open]:zoom-in-100 data-[state=closed]:zoom-out-100">
          <DialogTitle className="sr-only">Menu</DialogTitle>
          <DialogDescription className="sr-only">Navegação principal</DialogDescription>
          <Sidebar mobile onNavigate={() => setMenuOpen(false)} />
        </DialogContent>
      </Dialog>
      <div className="flex-1 min-w-0 lg:ml-80 flex flex-col h-[100dvh]">
        <Header onOpenMenu={() => setMenuOpen(true)} />
        <div className="flex-1 flex flex-col overflow-hidden">
          <main className="flex-1 p-4 sm:p-8 lg:p-10 xl:p-12 overflow-y-auto overflow-x-hidden">
            <div className="max-w-[1440px] mx-auto w-full min-h-full flex flex-col">
              <AnimatePresence mode="wait">
                <motion.div
                  key={location.pathname}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.35, ease: 'easeInOut' }}
                  className="flex-1"
                >
                  <Outlet />
                </motion.div>
              </AnimatePresence>
              <footer className="mt-12 pt-6 border-t border-border text-xs text-muted-foreground flex flex-col sm:flex-row items-center justify-between gap-2">
                <span>© {new Date().getFullYear()} Dr. Alena. Todos os direitos reservados.</span>
                <span className="pr-16">
                  Desenvolvido por{' '}
                  <a href="https://441.studio" target="_blank" rel="noreferrer" className="font-semibold text-primary hover:underline">441.Studio</a>
                </span>
              </footer>
            </div>
          </main>
        </div>
      </div>
      <Toaster />
      <AIAssistant />
    </div>
  );
};

export default MainLayout;
