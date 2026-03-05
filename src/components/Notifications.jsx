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
  Star
} from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';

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
  success: { colorClasses: 'text-success bg-success/10 border-success' },
  warning: { colorClasses: 'text-warning bg-warning/10 border-warning' }, // Usando a nova cor semântica
  critical: { colorClasses: 'text-destructive bg-destructive/10 border-destructive' }, // Usando a nova cor semântica
  info: { colorClasses: 'text-info bg-info/10 border-info' }, // Usando a nova cor semântica
};
  
const getStyle = (type) => {
  return typeStyles[type] || { colorClasses: 'text-muted-foreground bg-muted/10 border-muted' }; // Usando a nova cor semântica
};

const NotificationDetailModal = ({ notification, isOpen, onOpenChange }) => {
  const { toast } = useToast();
  if (!notification) return null;

  const Icon = iconMapping[notification.icon] || Bell;
  const style = getStyle(notification.type);

  const handleActionClick = (message) => {
    toast({ title: message });
    onOpenChange(false);
  };

  const renderDetails = () => {
    if (!notification.details) return <p>Não há detalhes adicionais para esta notificação.</p>;

    return (
      <div className="space-y-3 text-sm">
        {Object.entries(notification.details).map(([key, value]) => (
          <div key={key} className="flex justify-between">
            <span className="font-medium text-muted-foreground capitalize">{key.replace(/([A-Z])/g, ' $1')}:</span>
            <span className="font-semibold text-foreground">{value}</span>
          </div>
        ))}
      </div>
    );
  };

  const renderActions = () => {
    switch (notification.type) {
      case 'critical':
        if (notification.title.includes('Pagamento')) {
          return <Button onClick={() => handleActionClick("A ver fatura...")}><FileText className="w-4 h-4 mr-2" />Ver Fatura</Button>;
        }
        if (notification.title.includes('Consentimento')) {
          return <Button onClick={() => handleActionClick("A enviar link de consentimento...")}><Mail className="w-4 h-4 mr-2" />Enviar Link</Button>;
        }
        return null;
      case 'warning':
        if (notification.title.includes('Stock')) {
          return <Button onClick={() => handleActionClick("A criar pedido de compra...")}><Package className="w-4 h-4 mr-2" />Criar Pedido</Button>;
        }
        return <Button onClick={() => handleActionClick("A ver perfil do cliente...")}><User className="w-4 h-4 mr-2" />Ver Cliente</Button>;
      case 'info':
        if (notification.title.includes('Aniversariante')) {
          return <Button onClick={() => handleActionClick("A enviar voucher...")}><Gift className="w-4 h-4 mr-2" />Enviar Voucher</Button>;
        }
        if (notification.title.includes('Avaliação')) {
          return <Button onClick={() => handleActionClick("A ver avaliação...")}><Star className="w-4 h-4 mr-2" />Ver Avaliação</Button>;
        }
        return null;
      default:
        return null;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${style.colorClasses.split(' ')[1]}`}>
              <Icon className={`w-5 h-5 ${style.colorClasses.split(' ')[0]}`} />
            </div>
            {notification.title}
          </DialogTitle>
          <DialogDescription>{notification.message}</DialogDescription>
        </DialogHeader>
        <div className="my-4">{renderDetails()}</div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Fechar</Button>
          {renderActions()}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

const Notifications = ({ notifications, setNotifications }) => {
  const { toast } = useToast();
  const [filter, setFilter] = useState('all');
  const [selectedNotification, setSelectedNotification] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleNotificationClick = (notification) => {
    setSelectedNotification(notification);
    setIsModalOpen(true);
    handleMarkAsRead(notification.id);
  };

  const handleMarkAsRead = (id) => {
    setNotifications(
      notifications.map(n => (n.id === id ? { ...n, read: true } : n))
    );
  };
  
  const handleDelete = (id) => {
    setNotifications(notifications.filter(n => n.id !== id));
    toast({ title: "Notificação removida." });
  }

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
    toast({ title: "Todas as notificações marcadas como lidas." });
  };
  
  const clearAll = () => {
    setNotifications([]);
    toast({ title: "Todas as notificações foram limpas." });
  };

  const filteredNotifications = notifications.filter(notification => {
    if (filter === 'unread') return !notification.read;
    return true;
  });

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <>
      <NotificationDetailModal 
        notification={selectedNotification}
        isOpen={isModalOpen}
        onOpenChange={setIsModalOpen}
      />
      <div className="space-y-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <div>
            <h1 className="text-3xl font-bold gradient-text flex items-center">
              Notificações
              {unreadCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="ml-3 bg-destructive text-white text-sm font-bold w-7 h-7 flex items-center justify-center rounded-full" // Usando a nova cor semântica
                >
                  {unreadCount}
                </motion.span>
              )}
            </h1>
            <p className="text-muted-foreground mt-1">Acompanhe alertas e atualizações importantes</p>
          </div>
          <div className="flex items-center space-x-3">
            <motion.button
              whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              onClick={markAllAsRead}
              disabled={unreadCount === 0}
              className="bg-secondary border border-input text-foreground px-4 py-2 rounded-xl font-medium flex items-center space-x-2 hover:bg-accent transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Check className="w-4 h-4" />
              <span>Marcar como lidas</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              onClick={clearAll}
              disabled={notifications.length === 0}
              className="bg-destructive/10 border border-destructive/20 text-destructive px-4 py-2 rounded-xl font-medium flex items-center space-x-2 hover:bg-destructive/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed" // Usando a nova cor semântica
            >
              <Trash2 className="w-4 h-4" />
              <span>Limpar todas</span>
            </motion.button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="metric-card rounded-2xl p-4"
        >
          <div className="flex items-center space-x-2">
            <Button
              variant={filter === 'all' ? 'secondary' : 'ghost'}
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${filter === 'all' ? 'bg-primary/10 text-primary' : 'text-muted-foreground'}`}
            >
              Todas
            </Button>
            <Button
              variant={filter === 'unread' ? 'secondary' : 'ghost'}
              onClick={() => setFilter('unread')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all ${filter === 'unread' ? 'bg-primary/10 text-primary' : 'text-muted-foreground'}`}
            >
              <span>Não Lidas</span>
              {unreadCount > 0 && <span className="bg-destructive text-white text-xs font-semibold w-5 h-5 flex items-center justify-center rounded-full">{unreadCount}</span>} {/* Usando a nova cor semântica */}
            </Button>
          </div>
        </motion.div>

        <div className="space-y-4">
          <AnimatePresence>
            {filteredNotifications.map((notification, index) => {
              const style = getStyle(notification.type);
              const Icon = iconMapping[notification.icon] || Bell;
              return (
                <motion.div
                  key={notification.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20, transition: { duration: 0.2 } }}
                  transition={{ delay: index * 0.05, type: 'spring', stiffness: 300, damping: 25 }}
                  className={`group relative metric-card rounded-2xl p-4 card-hover border-l-4 cursor-pointer ${style.colorClasses} ${!notification.read ? 'bg-card' : 'bg-secondary'}`}
                  onClick={() => handleNotificationClick(notification)}
                >
                  <div className="flex items-start space-x-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${style.colorClasses.split(' ')[1]}`}>
                      <Icon className={`w-5 h-5 ${style.colorClasses.split(' ')[0]}`} />
                    </div>
                    
                    <div className="flex-1">
                      <h3 className={`font-bold ${!notification.read ? 'text-foreground' : 'text-muted-foreground'}`}>
                        {notification.title}
                      </h3>
                      <p className={`text-sm mt-1 mb-2 ${!notification.read ? 'text-foreground' : 'text-muted-foreground'}`}>
                        {notification.message}
                      </p>
                      <span className="text-xs text-muted-foreground">{notification.time}</span>
                    </div>

                    <div className="flex flex-col items-center space-y-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      {!notification.read && (
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={(e) => { e.stopPropagation(); handleMarkAsRead(notification.id)}}>
                          <Check className="w-4 h-4 text-success" />
                        </Button>
                      )}
                      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={(e) => { e.stopPropagation(); handleDelete(notification.id)}}>
                        <X className="w-4 h-4 text-destructive" />
                      </Button>
                    </div>
                    {!notification.read && <div className="absolute top-3 right-3 w-2.5 h-2.5 bg-primary rounded-full group-hover:opacity-0 transition-opacity"></div>}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {filteredNotifications.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <Bell className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground text-lg font-medium">Tudo em ordem!</p>
            <p className="text-muted-foreground text-sm mt-1">Não há notificações para exibir.</p>
          </motion.div>
        )}
      </div>
    </>
  );
};

export default Notifications;