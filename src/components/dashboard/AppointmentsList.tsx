import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight, User, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface Appointment {
  id: string;
  client: string;
  type: string;
  status: string;
  time?: string;
}

interface AppointmentsListProps {
  appointments: Appointment[];
}

const AppointmentsList: React.FC<AppointmentsListProps> = ({ appointments }) => {
  const navigate = useNavigate();

  const statusStyles: Record<string, string> = {
    'Confirmado': 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
    'Agendado': 'bg-amber-500/10 text-amber-500 border-amber-500/20',
    'Realizado': 'bg-primary/10 text-primary border-primary/20',
    'Cancelado': 'bg-rose-500/10 text-rose-500 border-rose-500/20',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="lg:col-span-2 bg-card/40 backdrop-blur-xl border border-border/40 rounded-[3rem] p-10 ring-1 ring-primary/5"
    >
      <div className="flex items-center justify-between mb-10">
        <div>
          <h2 className="text-2xl font-extrabold text-foreground font-montserrat tracking-tight flex items-center gap-3">
            <Calendar className="w-6 h-6 text-primary" />
            Agenda Hoje
          </h2>
          <p className="text-sm text-muted-foreground mt-1 font-medium">Fluxo imediato de pacientes.</p>
        </div>
        <Button 
          onClick={() => navigate('/calendar')}
          variant="ghost"
          className="text-primary hover:bg-primary/10 rounded-full px-6 font-bold text-xs uppercase tracking-widest gap-2"
        >
          Calendário Full
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
      
      <div className="space-y-4">
        {appointments.length > 0 ? appointments.map((appointment, index) => (
          <motion.div
            key={appointment.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + index * 0.1 }}
            className="flex items-center justify-between p-6 bg-secondary/30 border border-white/5 rounded-[2rem] hover:bg-white/5 hover:border-primary/20 transition-all duration-500 cursor-pointer group"
            onClick={() => navigate('/calendar')}
          >
            <div className="flex items-center gap-5">
              <Avatar className="w-14 h-14 border-2 border-primary/20 group-hover:scale-105 transition-transform">
                <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${appointment.client}`} />
                <AvatarFallback>{appointment.client.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <p className="text-lg font-bold text-foreground font-montserrat group-hover:text-primary transition-colors">{appointment.client}</p>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/60">{appointment.type}</p>
              </div>
            </div>
            <div className="flex items-center gap-8">
              <div className="text-right">
                <div className="flex items-center gap-2 text-xl font-extrabold text-foreground font-montserrat tracking-tighter">
                  <Clock className="w-4 h-4 text-primary/60" />
                  {appointment.time}
                </div>
                <span className={`inline-block mt-1 px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest border ${statusStyles[appointment.status] || 'bg-gray-400/10 text-gray-400'}`}>
                  {appointment.status}
                </span>
              </div>
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <ArrowRight className="w-5 h-5 text-primary" />
              </div>
            </div>
          </motion.div>
        )) : (
          <div className="flex flex-col items-center justify-center py-12 text-center">
             <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4">
                <Calendar className="w-8 h-8 text-muted-foreground/30" />
             </div>
             <p className="text-muted-foreground font-medium">Nenhum agendamento para hoje.</p>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default AppointmentsList;
