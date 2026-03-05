import React from 'react';
import { motion } from 'framer-motion';
import { LayoutDashboard, Users, Calendar, Sparkles, BarChart3, Settings, Bell, DollarSign, Package, ClipboardList } from 'lucide-react';

const Sidebar = ({ activeSection, setActiveSection, unreadCount }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'clients', label: 'Clientes', icon: Users },
    { id: 'calendar', label: 'Agenda', icon: Calendar },
    { id: 'treatments', label: 'Tratamentos', icon: Sparkles },
    { id: 'stock', label: 'Stock', icon: Package },
    { id: 'finance', label: 'Financeiro', icon: DollarSign },
    { id: 'forms', label: 'Formulários', icon: ClipboardList },
    { id: 'reports', label: 'Relatórios', icon: BarChart3 },
    { id: 'notifications', label: 'Notificações', icon: Bell },
    { id: 'settings', label: 'Configurações', icon: Settings },
  ];

  const handleNavigation = (section) => {
    if (section === 'automations' || section === 'team') {
      setActiveSection('settings');
      setTimeout(() => {
        const settingsComponent = document.getElementById('settings-component');
        if (settingsComponent) {
            const tabButton = settingsComponent.querySelector(`button[data-tab-id="${section}"]`);
            if(tabButton) tabButton.click();
        }
      }, 50);
    } else {
      setActiveSection(section);
    }
  };


  return (
    <motion.aside
      initial={{ x: -300 }}
      animate={{ x: 0 }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
      className="fixed left-0 top-0 h-full w-72 sidebar-gradient border-r z-50 p-8 hidden lg:flex flex-col"
    >
      <div className="flex items-center justify-center mb-8">
      <img src="/dr.alena.png" alt="Dr. Alena Logo" className="h-14 md:h-16 w-auto object-contain" />
      </div>

      <div className="flex-grow overflow-y-auto -mr-4 pr-4">
        <nav className="space-y-3">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            
            return (
              <motion.button
                key={item.id}
                onClick={() => handleNavigation(item.id)}
                className={`w-full flex items-center space-x-4 px-4 py-3 rounded-xl transition-all duration-300 relative ${
                  isActive 
                    ? 'text-primary-foreground' 
                    : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {isActive && (
                  <motion.div
                    layoutId="active-pill"
                    className="absolute inset-0 bg-primary rounded-lg"
                    style={{ borderRadius: 12 }}
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 30
                    }}
                  />
                )}
                <Icon className="w-5 h-5 z-10" />
                <span className="font-semibold z-10">{item.label}</span>
                {item.id === 'notifications' && unreadCount > 0 && (
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-2.5 h-2.5 bg-red-500 rounded-full notification-dot ml-auto z-10"
                  ></motion.div>
                )}
              </motion.button>
            );
          })}
        </nav>
      </div>
    </motion.aside>
  );
};

export default Sidebar;