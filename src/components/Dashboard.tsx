import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  Calendar, 
  AlertTriangle,
  Smile,
  Briefcase,
  DollarSign,
  Activity,
  Info,
  PartyPopper,
  BarChart3,
  ClipboardList
} from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { isToday, format, getYear } from 'date-fns';
import { pt } from 'date-fns/locale';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useApp } from '@/lib/context/AppContext';
import WelcomeSection from './dashboard/WelcomeSection';
import PerformanceCharts from './dashboard/PerformanceCharts';
import AppointmentsList from './dashboard/AppointmentsList';
import ActivityFeed from './dashboard/ActivityFeed';
import KpiCard from './dashboard/KpiCard';

const getPortugueseHolidays = (year) => {
  const easter = (y) => {
      const a = y % 19;
      const b = Math.floor(y / 100);
      const c = y % 100;
      const d = Math.floor(b / 4);
      const e = b % 4;
      const f = Math.floor((b + 8) / 25);
      const g = Math.floor((b - f + 1) / 3);
      const h = (19 * a + b - d - g + 15) % 30;
      const i = Math.floor(c / 4);
      const k = c % 4;
      const l = (32 + 2 * e + 2 * i - h - k) % 7;
      const m = Math.floor((a + 11 * h + 22 * l) / 451);
      const month = Math.floor((h + l - 7 * m + 114) / 31);
      const day = ((h + l - 7 * m + 114) % 31) + 1;
      return new Date(y, month - 1, day);
  };
  
  const easterDate = easter(year);
  
  return {
    '01-01': 'Ano Novo',
    [format(new Date(easterDate.getTime() - 2 * 24 * 60 * 60 * 1000), 'MM-dd')]: 'Sexta-feira Santa',
    [format(easterDate, 'MM-dd')]: 'Páscoa',
    '04-25': 'Dia da Liberdade',
    '05-01': 'Dia do Trabalhador',
    [format(new Date(easterDate.getTime() + 60 * 24 * 60 * 60 * 1000), 'MM-dd')]: 'Corpo de Deus',
    '06-10': 'Dia de Portugal',
    '08-15': 'Assunção de Nossa Senhora',
    '10-05': 'Implantação da República',
    '11-01': 'Dia de Todos os Santos',
    '12-01': 'Restauração da Independência',
    '12-08': 'Imaculada Conceição',
    '12-25': 'Natal',
  };
};

const Dashboard = () => {
  const { appointments, user, clients } = useApp();
  const navigate = useNavigate();
  const [currentDate, setCurrentDate] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentDate(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);
  
  const holidays = getPortugueseHolidays(getYear(currentDate));
  const holidayName = holidays[format(currentDate, 'MM-dd')];

  const kpis = [
    {
      title: 'Faturação do Mês',
      value: '€ 45.2K',
      goal: '€ 60K',
      progress: (45200 / 60000) * 100,
      target: 100,
      icon: DollarSign,
      color: 'hsl(var(--success))',
      tooltipText: 'Receita bruta gerada no mês atual.'
    },
    {
      title: 'Taxa de Ocupação',
      value: '82%',
      goal: '90%',
      progress: 82,
      target: 90,
      icon: Briefcase,
      color: 'hsl(var(--primary))',
      tooltipText: 'Percentual de horários agendados em relação ao total disponível.'
    },
    {
      title: 'Novos Clientes (Mês)',
      value: '23',
      goal: '30',
      progress: (23 / 30) * 100,
      target: 100,
      icon: Users,
      color: 'hsl(var(--info))',
      tooltipText: 'Número de clientes que realizaram o primeiro procedimento no mês.'
    },
    {
      title: 'Satisfação (NPS)',
      value: '9.2/10',
      goal: '9.5/10',
      progress: (9.2 / 10) * 100,
      target: 95,
      icon: Smile,
      color: 'hsl(var(--warning))',
      tooltipText: 'Net Promoter Score médio com base nas avaliações dos clientes.'
    }
  ];

  const upcomingAppointments = appointments
    .filter(app => isToday(app.date))
    .slice(0, 3)
    .map(app => ({...app, time: format(app.date, 'HH:mm')}));

  const activityFeedData = [
    {
      id: 1,
      type: 'critical',
      icon: AlertTriangle,
      iconColor: 'text-destructive',
      message: 'Stock de Botox abaixo do mínimo (2 unidades).',
      time: '5 min atrás'
    },
    {
      id: 2,
      type: 'warning',
      icon: Info,
      iconColor: 'text-warning',
      message: 'Cliente VIP (Fernanda Lima) sem agendamento há 3 meses.',
      time: '2h atrás'
    },
    {
      id: 3,
      type: 'activity',
      icon: Activity,
      iconColor: 'text-primary',
      message: 'Juliana Costa deixou uma avaliação 5 estrelas.',
      time: '1 dia atrás'
    },
  ];

  const revenueWeekly = [
    { name: 'Seg', value: 6.2 },
    { name: 'Ter', value: 7.0 },
    { name: 'Qua', value: 6.8 },
    { name: 'Qui', value: 7.5 },
    { name: 'Sex', value: 8.1 },
    { name: 'Sáb', value: 5.9 },
    { name: 'Dom', value: 4.2 },
  ];

  const occupancyWeekly = [
    { name: 'Seg', percent: 78 },
    { name: 'Ter', percent: 82 },
    { name: 'Qua', percent: 80 },
    { name: 'Qui', percent: 88 },
    { name: 'Sex', percent: 92 },
    { name: 'Sáb', percent: 70 },
    { name: 'Dom', percent: 60 },
  ];

  return (
    <div className="space-y-10">
      <WelcomeSection user={user} currentDate={currentDate} holidayName={holidayName} clients={clients} appointments={appointments} />

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
         {kpis.map((kpi, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.1 }}
            >
              <KpiCard 
                title={kpi.title}
                value={kpi.value}
                goal={kpi.goal}
                progress={kpi.progress}
                icon={kpi.icon}
                color={kpi.color}
                tooltipText={kpi.tooltipText}
                valueClass={
                  kpi.target !== undefined
                    ? (kpi.progress >= kpi.target
                        ? 'text-success'
                        : (kpi.progress >= kpi.target * 0.9
                            ? 'text-warning'
                            : 'text-destructive'))
                    : 'text-foreground'
                }
                onClick={() => navigate('/reports')}
              />
            </motion.div>
         ))}
      </div>

      <PerformanceCharts revenueWeekly={revenueWeekly} occupancyWeekly={occupancyWeekly} />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <AppointmentsList appointments={upcomingAppointments} />
        <ActivityFeed activities={activityFeedData} />
      </div>
    </div>
  );
};

export default Dashboard;