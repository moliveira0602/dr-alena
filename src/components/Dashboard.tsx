import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, Calendar, AlertTriangle, Smile, Briefcase, DollarSign, Activity, Info, BarChart3 } from 'lucide-react';
import { format, getYear, isSameMonth, isSameDay, startOfWeek, addDays } from 'date-fns';
import { pt } from 'date-fns/locale';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useApp } from '@/lib/context/AppContext';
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
  const { appointments, user, clients, transactions, notifications } = useApp();
  const isDemo = user?.role === 'demo';
  const navigate = useNavigate();
  const [currentDate, setCurrentDate] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentDate(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);
  
  const holidays = getPortugueseHolidays(getYear(currentDate));
  const holidayName = holidays[format(currentDate, 'MM-dd')];

  const sampleKpis = [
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

  const sampleActivities = [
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

  const sampleRevenue = [
    { name: 'Seg', value: 6.2 },
    { name: 'Ter', value: 7.0 },
    { name: 'Qua', value: 6.8 },
    { name: 'Qui', value: 7.5 },
    { name: 'Sex', value: 8.1 },
    { name: 'Sáb', value: 5.9 },
    { name: 'Dom', value: 4.2 },
  ];

  const sampleOccupancy = [
    { name: 'Seg', percent: 78 },
    { name: 'Ter', percent: 82 },
    { name: 'Qua', percent: 80 },
    { name: 'Qui', percent: 88 },
    { name: 'Sex', percent: 92 },
    { name: 'Sáb', percent: 70 },
    { name: 'Dom', percent: 60 },
  ];

  const paidIncome = transactions.filter(t => t.type === 'income' && t.status === 'paid');
  const euros = (n: number) => new Intl.NumberFormat('pt-PT', { style: 'currency', currency: 'EUR' }).format(n);
  const rated = clients.filter(c => c.satisfaction > 0);
  const realKpis = [
    { title: 'Faturação do Mês', value: euros(paidIncome.filter(t => isSameMonth(t.date, currentDate)).reduce((sum, t) => sum + Number(t.amount), 0)), icon: DollarSign, color: 'hsl(var(--success))', tooltipText: 'Receita recebida no mês atual.' },
    { title: 'Consultas (Mês)', value: String(appointments.filter(a => isSameMonth(a.date, currentDate)).length), icon: Briefcase, color: 'hsl(var(--primary))', tooltipText: 'Agendamentos no mês atual.' },
    { title: 'Clientes', value: String(clients.length), icon: Users, color: 'hsl(var(--info))', tooltipText: 'Total de clientes registados.' },
    { title: 'Satisfação Média', value: rated.length ? (rated.reduce((sum, c) => sum + Number(c.satisfaction), 0) / rated.length).toFixed(1) : '—', icon: Smile, color: 'hsl(var(--warning))', tooltipText: 'Média das avaliações registadas.' },
  ];
  const kpis: any[] = isDemo ? sampleKpis : realKpis;

  const weekStart = startOfWeek(currentDate, { weekStartsOn: 1 });
  const week = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'].map((name, i) => ({ name, day: addDays(weekStart, i) }));
  const revenueWeekly = isDemo ? sampleRevenue : week.map(({ name, day }) => ({
    name,
    value: paidIncome.filter(t => isSameDay(t.date, day)).reduce((sum, t) => sum + Number(t.amount), 0) / 1000,
  }));
  const occupancyWeekly = isDemo ? sampleOccupancy : week.map(({ name, day }) => ({
    name,
    percent: appointments.filter(a => isSameDay(a.date, day)).length,
  }));
  const activityFeedData = isDemo ? sampleActivities : notifications.slice(0, 3).map(n => ({
    id: n.id,
    icon: n.type === 'critical' ? AlertTriangle : Info,
    iconColor: n.type === 'critical' ? 'text-destructive' : 'text-primary',
    message: n.message,
    time: n.time,
  }));

  const todayCount = appointments.filter(a => isSameDay(a.date, currentDate)).length;
  const dateLabel = format(currentDate, "EEEE, d 'de' MMMM", { locale: pt });

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Visão geral</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Olá, {user?.name}. {dateLabel.charAt(0).toUpperCase() + dateLabel.slice(1)}
            {holidayName && ` · ${holidayName}`} · {todayCount === 1 ? '1 consulta hoje' : `${todayCount} consultas hoje`}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => navigate('/reports')} className="rounded-full bg-card gap-2">
            <BarChart3 className="w-4 h-4" /> Relatórios
          </Button>
          <Button onClick={() => navigate('/calendar')} className="rounded-full gap-2">
            <Calendar className="w-4 h-4" /> Agendar paciente
          </Button>
        </div>
      </div>
      {isDemo && <p className="text-sm text-muted-foreground">Modo demonstração: indicadores e gráficos com dados de exemplo.</p>}

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_20rem] items-start">
        <div className="space-y-4 min-w-0">
          <div className="grid grid-cols-2 2xl:grid-cols-4 gap-4">
            {kpis.map((kpi, index) => (
              <KpiCard
                key={kpi.title}
                title={kpi.title}
                value={kpi.value}
                goal={kpi.goal}
                progress={kpi.progress}
                icon={kpi.icon}
                tooltipText={kpi.tooltipText}
                highlight={index === 0}
                onClick={() => navigate('/reports')}
              />
            ))}
          </div>
          <PerformanceCharts revenueWeekly={revenueWeekly} occupancyWeekly={occupancyWeekly} isDemo={isDemo} />
        </div>

        <div className="space-y-4 min-w-0">
          <AppointmentsList appointments={appointments} today={currentDate} />
          <ActivityFeed activities={activityFeedData} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
