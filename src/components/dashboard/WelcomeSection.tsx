import React from 'react';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { pt } from 'date-fns/locale';
import { PartyPopper, Calendar, Users, ClipboardList, BarChart3, DollarSign, Activity, TrendingUp, Sparkles } from 'lucide-react';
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
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-[0.2em] mb-8 ring-1 ring-primary/20"
          >
            <Activity className="w-3.5 h-3.5" />
            Centro de Operações Clínicas
          </motion.div>
          
          <h1 className="text-6xl font-extrabold tracking-[-0.05em] mb-4 font-montserrat text-foreground">
            Visão Geral
          </h1>
          <p className="text-muted-foreground text-xl font-medium leading-relaxed max-w-lg">
            Bem-vinda de volta, <span className="text-primary font-extrabold">{user?.name}</span>. A sua clínica está a operar com <span className="text-foreground font-bold">excelência</span> hoje.
          </p>
          
          <div className="mt-10 flex items-center gap-10">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-bold mb-2">Estado Atual</p>
              <p className="text-xl font-extrabold text-foreground font-montserrat">
                {format(currentDate, "d 'de' MMMM", { locale: pt })}
              </p>
              <p className="text-xs capitalize font-bold text-primary/60 tracking-widest mt-0.5">
                {format(currentDate, 'eeee', { locale: pt })}
              </p>
            </div>
            
            <div className="w-[1px] h-12 bg-border/20" />
            
            {holidayName ? (
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-primary font-bold mb-2">Evento Especial</p>
                <div className="flex items-center gap-2 text-foreground font-bold text-lg">
                  <PartyPopper className="w-5 h-5 text-primary" />
                  <span>{holidayName}</span>
                </div>
              </div>
            ) : (
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-bold mb-2">Operação</p>
                <div className="flex items-center gap-2.5">
                   <div className="relative">
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping absolute inset-0" />
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 relative" />
                   </div>
                   <span className="text-sm font-bold text-foreground uppercase tracking-widest">Ativa & Estável</span>
                </div>
              </div>
            )}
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
                <p className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground mb-1">Pacientes Totais</p>
                <div className="flex items-end gap-2">
                  <p className="text-3xl font-extrabold text-foreground font-montserrat">{clients.length}</p>
                  <span className="text-[10px] font-bold text-success mb-1">+12%</span>
                </div>
              </div>
              
              <div className="p-6 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-md">
                <p className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground mb-1">Consultas Hoje</p>
                <div className="flex items-end gap-2">
                  <p className="text-3xl font-extrabold text-foreground font-montserrat">{appointments.filter(a => format(a.date, 'yyyy-MM-dd') === format(currentDate, 'yyyy-MM-dd')).length}</p>
                  <span className="text-[10px] font-bold text-primary/60 mb-1">Estável</span>
                </div>
              </div>

              <div className="col-span-2 p-6 rounded-[2rem] bg-gradient-to-br from-primary/10 to-transparent border border-primary/10 backdrop-blur-md flex items-center justify-between">
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground mb-1">Satisfação Média</p>
                  <p className="text-2xl font-extrabold text-foreground font-montserrat">9.8/10</p>
                </div>
                <div className="flex -space-x-3">
                  {clients.slice(0, 3).map((c, i) => (
                    <img key={i} src={c.avatar} className="w-8 h-8 rounded-full border-2 border-background object-cover" alt="" />
                  ))}
                  <div className="w-8 h-8 rounded-full border-2 border-background bg-secondary flex items-center justify-center text-[10px] font-bold text-muted-foreground">
                    +50
                  </div>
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
