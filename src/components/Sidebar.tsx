import React from 'react';
import { motion } from 'framer-motion';
import { NavLink, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, Calendar, Sparkles, BarChart3, Settings, Bell, DollarSign, Package, ClipboardList } from 'lucide-react';

import { useApp } from '@/lib/context/AppContext';

const Sidebar = ({ mobile = false, onNavigate }: { mobile?: boolean; onNavigate?: () => void }) => {
  const { notifications } = useApp();
  const location = useLocation();
  const unreadCount = notifications.filter(n => !n.read).length;
  
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { id: 'clients', label: 'Clientes', icon: Users, path: '/clients' },
    { id: 'calendar', label: 'Agenda', icon: Calendar, path: '/calendar' },
    { id: 'treatments', label: 'Tratamentos', icon: Sparkles, path: '/treatments' },
    { id: 'stock', label: 'Stock', icon: Package, path: '/stock' },
    { id: 'finance', label: 'Financeiro', icon: DollarSign, path: '/finance' },
    { id: 'forms', label: 'Formulários', icon: ClipboardList, path: '/forms' },
    { id: 'reports', label: 'Relatórios', icon: BarChart3, path: '/reports' },
    { id: 'notifications', label: 'Notificações', icon: Bell, path: '/notifications' },
    { id: 'settings', label: 'Configurações', icon: Settings, path: '/settings' },
  ];

  return (
    <motion.aside
      initial={mobile ? false : { x: -300 }}
      animate={{ x: 0 }}
      transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
      className={mobile ? "flex h-full flex-col p-6" : "fixed left-4 top-4 bottom-4 w-72 bg-card border rounded-3xl z-50 p-6 hidden lg:flex flex-col shadow-2xl shadow-primary/5 ring-1 ring-primary/5"}
    >
      <div className="flex items-center justify-center mb-10 mt-2">
        <NavLink to="/dashboard">
          <img src="/dr.alena.png" alt="Dr. Alena Logo" className="h-12 w-auto object-contain" />
        </NavLink>
      </div>

      <div className="flex-grow overflow-y-auto -mr-2 pr-2 custom-scrollbar">
        <nav className="space-y-1.5">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <NavLink
                key={item.id}
                to={item.path}
                onClick={onNavigate}
                className={`w-full flex items-center space-x-4 px-5 py-3 rounded-full transition-all duration-300 relative group ${
                  isActive 
                    ? 'text-primary-foreground' 
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId={mobile ? 'active-pill-mobile' : 'active-pill'}
                    className="absolute inset-0 bg-primary rounded-full shadow-lg shadow-primary/20"
                    transition={{
                      type: "spring",
                      stiffness: 400,
                      damping: 35
                    }}
                  />
                )}
                <Icon className={`w-5 h-5 z-10 transition-transform group-hover:scale-110 ${isActive ? 'scale-110' : ''}`} />
                <span className="font-semibold z-10 text-sm tracking-tight">{item.label}</span>
                {item.id === 'notifications' && unreadCount > 0 && (
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-5 h-5 bg-destructive text-[11px] text-white flex items-center justify-center rounded-full ml-auto z-10 font-bold"
                  >
                    {unreadCount}
                  </motion.div>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>
    </motion.aside>
  );
};

export default Sidebar;