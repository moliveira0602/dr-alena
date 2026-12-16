import React from 'react';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { pt } from 'date-fns/locale';
import { PartyPopper, Calendar, Users, ClipboardList, BarChart3, DollarSign, TrendingUp, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { User } from '@/lib/context/AppContext';

interface WelcomeSectionProps {
  user: User | null;
  currentDate: Date;
  holidayName?: string;
  clients: any[];
  appointments: any[];
}

const WelcomeSection: React.FC<WelcomeSectionProps> = ({ user, currentDate, holidayName, clients, appointments }) => {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card/40 backdrop-blur-xl border border-border/40 rounded-[3rem] p-12 overflow-hidden ring-1 ring-primary/5 relative group"
    >

      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative">
        <div className="z-10">
          
          <h1 className="text-6xl font-extrabold tracking-[-0.05em] mb-4 font-montserrat text-foreground">
            Visão Geral
          </h1>
          <p className="text-muted-foreground text-xl font-medium leading-relaxed max-w-lg">
            Olá, <span className="text-primary font-extrabold">{user?.name}</span>. Este é o resumo da sua clínica.
          </p>
          
          <div className="mt-10 flex items-center gap-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground font-bold mb-2">Estado Atual</p>
              <p className="text-xl font-extrabold text-foreground font-montserrat">
                {format(currentDate, "d 'de' MMMM", { locale: pt })}
              </p>
              <p className="text-xs capitalize font-bold text-primary/60 tracking-widest mt-0.5">
                {format(currentDate, 'eeee', { locale: pt })}
              </p>
            </div>
            
            {holidayName && <div className="w-[1px] h-12 bg-border/20" />}
            
            {holidayName ? (
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-primary font-bold mb-2">Evento Especial</p>
                <div className="flex items-center gap-2 text-foreground font-bold text-lg">
                  <PartyPopper className="w-5 h-5 text-primary" />
                  <span>{holidayName}</span>
                </div>
              </div>
            ) : null}
          </div>
          
          <div className="mt-12 flex flex-wrap gap-5">
            <Button onClick={() => navigate('/calendar')} className="rounded-full px-12 h-14 text-sm font-bold shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all gap-2">
              <Calendar className="w-4 h-4" />
              Agendar Paciente
            </Button>
            <Button onClick={() => navigate('/reports')} variant="outline" className="rounded-full px-12 h-14 text-sm font-bold border-border/40 hover:bg-white/5 transition-all gap-2">
              <TrendingUp className="w-4 h-4 text-primary" />
              Relatório de Valor
            </Button>
          </div>
        </div>
        
        <div className="hidden lg:block">
          <div className="relative h-80 w-full flex items-center justify-center">

            

            
            <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
              <div className="p-6 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-md">
                <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground mb-1">Pacientes Totais</p>
                <div className="flex items-end gap-2">
                  <p className="text-3xl font-extrabold text-foreground font-montserrat">{clients.length}</p>
                </div>
              </div>
              
              <div className="p-6 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-md">
                <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground mb-1">Consultas Hoje</p>
                <div className="flex items-end gap-2">
                  <p className="text-3xl font-extrabold text-foreground font-montserrat">{appointments.filter(a => format(a.date, 'yyyy-MM-dd') === format(currentDate, 'yyyy-MM-dd')).length}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default WelcomeSection;
