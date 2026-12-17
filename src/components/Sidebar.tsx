import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, Calendar, Sparkles, BarChart3, Settings, Bell, DollarSign, Package, ClipboardList } from 'lucide-react';

import { useApp } from '@/lib/context/AppContext';

const sections = [
  {
    label: 'Clínica',
    items: [
      { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
      { label: 'Agenda', icon: Calendar, path: '/calendar' },
      { label: 'Clientes', icon: Users, path: '/clients' },
      { label: 'Tratamentos', icon: Sparkles, path: '/treatments' },
      { label: 'Formulários', icon: ClipboardList, path: '/forms' },
    ],
  },
  {
    label: 'Gestão',
    items: [
      { label: 'Financeiro', icon: DollarSign, path: '/finance' },
      { label: 'Stock', icon: Package, path: '/stock' },
      { label: 'Relatórios', icon: BarChart3, path: '/reports' },
    ],
  },
  {
    label: 'Sistema',
    items: [
      { label: 'Notificações', icon: Bell, path: '/notifications' },
      { label: 'Configurações', icon: Settings, path: '/settings' },
    ],
  },
];

const Sidebar = ({ mobile = false, onNavigate }: { mobile?: boolean; onNavigate?: () => void }) => {
  const { notifications } = useApp();
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <aside
      className={mobile
        ? 'flex h-full flex-col p-4'
        : 'fixed left-4 top-4 bottom-4 w-60 bg-card rounded-2xl shadow-sm z-50 p-4 hidden lg:flex flex-col'}
    >
      <NavLink to="/dashboard" onClick={onNavigate} className="px-2 pt-2 pb-5 self-start">
        <img src="/dr.alena.png" alt="Dr. Alena" className="h-9 w-auto object-contain" />
      </NavLink>

      <nav className="flex-grow overflow-y-auto space-y-5">
        {sections.map(section => (
          <div key={section.label}>
            <p className="px-3 mb-1 text-xs font-semibold text-muted-foreground">{section.label}</p>
            <ul className="space-y-0.5">
              {section.items.map(({ label, icon: Icon, path }) => (
                <li key={path}>
                  <NavLink
                    to={path}
                    onClick={onNavigate}
                    className={({ isActive }) => `flex items-center gap-3 h-10 px-3 rounded-xl text-sm font-medium transition-colors ${
                      isActive ? 'bg-primary text-primary-foreground' : 'text-foreground/80 hover:bg-secondary hover:text-foreground'
                    }`}
                  >
                    <Icon className="w-[18px] h-[18px] shrink-0" />
                    {label}
                    {path === '/notifications' && unreadCount > 0 && (
                      <span className="ml-auto min-w-5 h-5 px-1 rounded-full bg-destructive text-[11px] font-bold text-white flex items-center justify-center">
                        {unreadCount}
                      </span>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
