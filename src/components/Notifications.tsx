import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Bell, 
  AlertTriangle, 
  ShieldAlert, 
  CheckCircle, 
  Info,
  Gift,
  X, 
  Trash2,
  Check,
  Mail,
  User,
  FileText,
  Package,
  Star,
  ChevronRight,
  Filter,
  CheckCircle2
} from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { useApp } from '@/lib/context/AppContext';

const iconMapping = {
    Bell,
    AlertTriangle,
    ShieldAlert,
    CheckCircle,
    Info,
    Gift,
    Mail,
    User,
    FileText,
    Package,
    Star
};

const typeStyles = {
  success: { text: 'text-emerald-500', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20' },
  warning: { text: 'text-amber-500', bg: 'bg-amber-500/10', border: 'border-amber-500/20' },
  critical: { text: 'text-rose-500', bg: 'bg-rose-500/10', border: 'border-rose-500/20' },
  info: { text: 'text-primary', bg: 'bg-primary/10', border: 'border-primary/20' },
};
  
const getStyle = (type) => {
  return typeStyles[type] || { text: 'text-muted-foreground', bg: 'bg-muted/10', border: 'border-muted/20' };
};

const NotificationDetailModal = ({ notification, isOpen, onOpenChange }) => {
  const { toast } = useToast();
  if (!notification) return null;

  const Icon = iconMapping[notification.icon] || Bell;
  const style = getStyle(notification.type);

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="rounded-[2.5rem] border-primary/10 p-8">
        <DialogHeader>
          <div className="flex items-center gap-4 mb-4">
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${style.bg} border ${style.border}`}>
              <Icon className={`w-7 h-7 ${style.text}`} />
            </div>
            <div>
              <DialogTitle className="text-2xl font-extrabold font-montserrat tracking-tight">{notification.title}</DialogTitle>
              <p className={`text-[10px] font-bold uppercase tracking-widest ${style.text}`}>{notification.type}</p>
            </div>
          </div>
          <DialogDescription className="text-lg font-medium leading-relaxed text-foreground/80">
            {notification.message}
          </DialogDescription>
        </DialogHeader>

        {notification.details && (
          <div className="my-8 p-6 bg-white/5 rounded-[2rem] border border-white/5 space-y-4">
             <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground/60 mb-2">Dados do Alerta</p>
             {Object.entries(notification.details).map(([key, value]: [string, any]) => (
              <div key={key} className="flex justify-between items-center border-b border-white/5 pb-3 last:border-0 last:pb-0">
                <span className="text-sm font-bold text-muted-foreground capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                <span className="text-sm font-extrabold text-foreground font-montserrat">{value}</span>
              </div>
            ))}
          </div>
        )}

        <DialogFooter className="gap-3 mt-4">
          <Button variant="ghost" onClick={() => onOpenChange(false)} className="rounded-full px-8">Fechar</Button>
          <Button className="rounded-full px-10 shadow-lg shadow-primary/20">Processar Agora</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

const Notifications = () => {
  const { notifications, setNotifications } = useApp();
  const { toast } = useToast();
  const [filter, setFilter] = useState('all');
  const [selectedNotification, setSelectedNotification] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleMarkAsRead = (id) => {
    setNotifications(notifications.map(n => (n.id === id ? { ...n, read: true } : n)));
  };
  
  const handleDelete = (id) => {
    setNotifications(notifications.filter(n => n.id !== id));
    toast({ title: "🗑️ Removida" });
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
    toast({ title: "✅ Todas lidas" });
  };

  const filteredNotifications = notifications.filter(n => filter === 'all' ? true : !n.read);
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="space-y-10 pb-12">
      <NotificationDetailModal 
        notification={selectedNotification}
        isOpen={isModalOpen}
        onOpenChange={setIsModalOpen}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-6"
      >
        <div>
          <div className="flex items-center gap-4 mb-2">
            <h1 className="text-4xl font-extrabold tracking-[-0.05em] font-montserrat text-foreground">Central de Alertas</h1>
            {unreadCount > 0 && (
              <span className="px-3 py-1 bg-rose-500 text-white text-[10px] font-bold rounded-full shadow-lg shadow-rose-500/20">
                {unreadCount} NOVOS
              </span>
            )}
          </div>
          <p className="text-muted-foreground text-lg font-medium">Gestão de prioridades e eventos clínicos.</p>
        </div>

        <div className="flex items-center gap-3">
          <Button 
            variant="ghost" 
            onClick={markAllAsRead} 
            disabled={unreadCount === 0}
            className="rounded-full px-6 font-bold text-[10px] uppercase tracking-widest gap-2 bg-white/5 border border-white/5 hover:bg-emerald-500/10 hover:text-emerald-500"
          >
            <CheckCircle2 className="w-4 h-4" />
            Marcar todas como lidas
          </Button>
          <Button 
            variant="ghost" 
            onClick={() => setNotifications([])} 
            disabled={notifications.length === 0}
            className="rounded-full px-6 font-bold text-[10px] uppercase tracking-widest gap-2 bg-white/5 border border-white/5 hover:bg-rose-500/10 hover:text-rose-500"
          >
            <Trash2 className="w-4 h-4" />
            Limpar tudo
          </Button>
        </div>
      </motion.div>

      <div className="flex items-center gap-2 p-1.5 bg-card/20 backdrop-blur-xl border border-white/5 rounded-2xl w-fit">
        <Button
          variant="ghost"
          onClick={() => setFilter('all')}
          className={`rounded-xl px-6 h-10 font-bold text-xs transition-all ${filter === 'all' ? 'bg-primary text-primary-foreground shadow-lg' : 'text-muted-foreground hover:text-foreground'}`}
        >
          Todas
        </Button>
        <Button
          variant="ghost"
          onClick={() => setFilter('unread')}
          className={`rounded-xl px-6 h-10 font-bold text-xs transition-all flex gap-2 items-center ${filter === 'unread' ? 'bg-primary text-primary-foreground shadow-lg' : 'text-muted-foreground hover:text-foreground'}`}
        >
          Não Lidas
          {unreadCount > 0 && <span className={`px-2 py-0.5 rounded-md text-[9px] ${filter === 'unread' ? 'bg-white/20 text-white' : 'bg-rose-500 text-white'}`}>{unreadCount}</span>}
        </Button>
      </div>

      <div className="space-y-4 relative">
        <div className="absolute left-10 top-0 bottom-0 w-px bg-white/5 hidden md:block" />
        
        <AnimatePresence mode="popLayout">
          {filteredNotifications.map((n, index) => {
            const style = getStyle(n.type);
            const Icon = iconMapping[n.icon] || Bell;
            return (
              <motion.div
                key={n.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: index * 0.05 }}
                className={`group relative flex items-start gap-6 p-6 rounded-[2.5rem] transition-all duration-500 cursor-pointer ${n.read ? 'bg-card/20 opacity-60' : 'bg-card/40 backdrop-blur-xl border border-border/40 ring-1 ring-primary/5 shadow-2xl shadow-black/20 hover:border-primary/30'}`}
                onClick={() => { setSelectedNotification(n); setIsModalOpen(true); handleMarkAsRead(n.id); }}
              >
                <div className={`z-10 w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 ${style.bg} border ${style.border} group-hover:scale-110 transition-transform shadow-lg`}>
                  <Icon className={`w-5 h-5 ${style.text}`} />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="text-lg font-bold text-foreground font-montserrat truncate">{n.title}</h3>
                    {!n.read && <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />}
                  </div>
                  <p className="text-muted-foreground font-medium line-clamp-2 leading-relaxed">{n.message}</p>
                  <div className="flex items-center gap-4 mt-3">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/40">{n.time}</p>
                    <div className="w-1 h-1 rounded-full bg-white/10" />
                    <p className={`text-[9px] font-extrabold uppercase tracking-widest ${style.text}`}>{n.type}</p>
                  </div>
                </div>

                <div className="flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full hover:bg-rose-500/10 hover:text-rose-500" onClick={(e) => { e.stopPropagation(); handleDelete(n.id)}}>
                    <Trash2 className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full hover:bg-primary/10" onClick={(e) => { e.stopPropagation(); setSelectedNotification(n); setIsModalOpen(true); }}>
                    <ChevronRight className="w-5 h-5" />
                  </Button>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {filteredNotifications.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-24 h-24 bg-card/40 backdrop-blur-xl border border-white/5 rounded-full flex items-center justify-center mb-6 shadow-2xl">
              <CheckCircle className="w-12 h-12 text-muted-foreground/20" />
            </div>
            <h3 className="text-2xl font-bold font-montserrat text-foreground">Tudo em ordem!</h3>
            <p className="text-muted-foreground max-w-xs mx-auto mt-2">Você processou todos os alertas e notificações pendentes.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Notifications;