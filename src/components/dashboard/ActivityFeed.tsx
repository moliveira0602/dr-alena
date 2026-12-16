import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Bell, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface ActivityItem {
  id: number;
  icon: any;
  iconColor: string;
  message: string;
  time: string;
}

interface ActivityFeedProps {
  activities: ActivityItem[];
}

const ActivityFeed: React.FC<ActivityFeedProps> = ({ activities }) => {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="bg-card/40 backdrop-blur-xl border border-border/40 rounded-[3rem] p-10 ring-1 ring-primary/5"
    >
      <div className="flex items-center justify-between mb-10">
        <div>
          <h2 className="text-2xl font-extrabold text-foreground font-montserrat tracking-tight flex items-center gap-3">
            <Bell className="w-6 h-6 text-primary" />
            Notificações
          </h2>
          <p className="text-sm text-muted-foreground mt-1 font-medium">Alertas críticos do sistema.</p>
        </div>
      </div>
      
      <div className="space-y-8 relative">
        <div className="absolute left-6 top-2 bottom-2 w-px bg-white/5" />
        
        {activities.length === 0 && <p className="text-sm text-muted-foreground">Sem notificações.</p>}
        {activities.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              className="flex items-start gap-5 cursor-pointer group relative z-10"
              onClick={() => navigate('/notifications')}
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-secondary/80 backdrop-blur-md border border-white/5 flex items-center justify-center group-hover:scale-110 group-hover:border-primary/30 transition-all shadow-lg shadow-black/20">
                <Icon className={`w-5 h-5 ${item.iconColor === 'text-yellow-500' ? 'text-amber-500' : (item.iconColor === 'text-destructive' ? 'text-rose-500' : 'text-primary')}`} />
              </div>
              <div className="flex-1">
                <p className="text-sm text-foreground font-bold font-montserrat group-hover:text-primary transition-colors leading-tight">{item.message}</p>
                <div className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground mt-1.5 flex items-center gap-2">
                   <div className="w-1 h-1 rounded-full bg-primary/40" />
                   {item.time}
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground/10 group-hover:text-primary group-hover:translate-x-1 transition-all" />
            </motion.div>
          );
        })}
      </div>

      <button 
        onClick={() => navigate('/notifications')}
        className="w-full mt-10 p-4 rounded-2xl bg-white/5 border border-white/5 text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground hover:bg-white/10 hover:text-primary transition-all"
      >
        Ver todas
      </button>
    </motion.div>
  );
};

export default ActivityFeed;
