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
  HelpCircle,
  PartyPopper,
  BarChart3,
  ClipboardList,
  Package
} from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { Progress } from '@/components/ui/progress';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { isToday, format, getYear } from 'date-fns';
import { pt } from 'date-fns/locale';
import { Button } from '@/components/ui/button';
// Removemos a ilustração estática para substituir por ícones flutuantes relacionados
import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip as ChartTooltip,
  BarChart,
  Bar
} from 'recharts';

const KpiCard = ({ title, value, goal, progress, icon: Icon, color, tooltipText, onClick, valueClass }) => (
  <motion.div
    className="metric-card rounded-2xl p-6 card-hover cursor-pointer flex flex-col justify-between"
    onClick={onClick}
    whileHover={{ y: -5, transition: { duration: 0.2 } }}
  >
    <div>
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-muted-foreground text-sm font-medium flex items-center">
          {title}
           <TooltipProvider>
            <Tooltip delayDuration={300}>
              <TooltipTrigger asChild>
                <HelpCircle className="w-3.5 h-3.5 ml-1.5 text-gray-400 cursor-help" />
              </TooltipTrigger>
              <TooltipContent>
                <p>{tooltipText}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </h3>
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center`} style={{ backgroundColor: `${color}20` }}>
          <Icon className="w-5 h-5" style={{ color: color }} />
        </div>
      </div>
      <p className={`text-3xl font-bold mt-1 ${valueClass || 'text-foreground'}`}>{value}</p>
      {goal && <p className="text-xs text-muted-foreground mt-1">Meta: {goal}</p>}
    </div>
    {progress !== undefined && (
      <div className="mt-4">
        <Progress value={progress} className="h-1.5" style={{backgroundColor: `${color}30`}}>
           <motion.div
              className="h-full"
              style={{ backgroundColor: color, width: `${progress}%` }}
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
            />
        </Progress>
      </div>
    )}
  </motion.div>
);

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

const Dashboard = ({ appointments, setActiveSection, user }) => {
  const { toast } = useToast();
  const [currentDate, setCurrentDate] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentDate(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);
  
  const formattedDate = format(currentDate, 'dd-MM-yyyy');
  const holidays = getPortugueseHolidays(getYear(currentDate));
  const holidayName = holidays[format(currentDate, 'MM-dd')];

  const handleFeatureClick = () => {
    toast({
      title: "🚧 Esta funcionalidade ainda não foi implementada—mas não se preocupe! Pode solicitá-la no seu próximo prompt! 🚀"
    });
  };

  const kpis = [
    {
      title: 'Faturação do Mês',
      value: '€ 45.2K',
      goal: '€ 60K',
      progress: (45200 / 60000) * 100,
      target: 100,
      icon: DollarSign,
      color: 'hsl(var(--success))', // Usando a nova cor semântica
      tooltipText: 'Receita bruta gerada no mês atual.'
    },
    {
      title: 'Taxa de Ocupação',
      value: '82%',
      goal: '90%',
      progress: 82,
      target: 90,
      icon: Briefcase,
      color: 'hsl(var(--primary))', // Usando a nova cor semântica
      tooltipText: 'Percentual de horários agendados em relação ao total disponível.'
    },
    {
      title: 'Novos Clientes (Mês)',
      value: '23',
      goal: '30',
      progress: (23 / 30) * 100,
      target: 100,
      icon: Users,
      color: 'hsl(var(--info))', // Usando a nova cor semântica
      tooltipText: 'Número de clientes que realizaram o primeiro procedimento no mês.'
    },
    {
      title: 'Satisfação (NPS)',
      value: '9.2/10',
      goal: '9.5/10',
      progress: (9.2 / 10) * 100,
      target: 95,
      icon: Smile,
      color: 'hsl(var(--warning))', // Usando a nova cor semântica
      tooltipText: 'Net Promoter Score médio com base nas avaliações dos clientes.'
    }
  ];

  const upcomingAppointments = appointments
    .filter(app => isToday(app.date))
    .slice(0, 3)
    .map(app => ({...app, time: format(app.date, 'HH:mm')}));

  const activityFeed = [
    {
      id: 1,
      type: 'critical',
      icon: AlertTriangle,
      iconColor: 'text-destructive', // Usando a nova cor semântica
      message: 'Stock de Botox abaixo do mínimo (2 unidades).',
      time: '5 min atrás'
    },
    {
      id: 2,
      type: 'warning',
      icon: Info,
      iconColor: 'text-warning', // Usando a nova cor semântica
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
  
  const statusColorMap = {
    'Confirmado': 'bg-success',
    'Agendado': 'bg-warning',
    'Realizado': 'bg-primary', // Adicionado para consistência
    'Cancelado': 'bg-destructive', // Adicionado para consistência
  }

  // Dados de performance (exemplo semanal)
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
      {/* Herói ilustrado do Dashboard */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="metric-card rounded-2xl p-8 overflow-hidden"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-3xl font-bold gradient-text">Visão Geral</h1>
            <p className="text-muted-foreground mt-2 text-lg">Bem-vindo(a) de volta, {user.name}!</p>
            <div className="mt-4">
              <p className="text-sm capitalize text-muted-foreground">
                {format(currentDate, 'eeee', { locale: pt })}
              </p>
              <p className="text-lg font-semibold text-foreground">
                {format(currentDate, "d 'de' MMMM", { locale: pt })}
              </p>
              {holidayName && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 text-sm text-primary mt-2"
                >
                  <PartyPopper className="w-4 h-4" />
                  <span>Hoje é feriado de {holidayName}!</span>
                </motion.div>
              )}
            </div>
            <div className="mt-6 flex gap-3">
              <Button onClick={() => setActiveSection('calendar')} variant="default" className="shadow">Ver agenda</Button>
              <Button onClick={() => setActiveSection('reports')} variant="outline">Ver relatórios</Button>
            </div>
          </div>
          <div className="hidden lg:block">
            <div className="relative h-64">
              {/* Ícones flutuando lentamente sem fundo */}
              <motion.div
                className="absolute top-6 left-8 p-3 rounded-xl bg-secondary border border-border shadow-sm"
                animate={{ y: [0, -6, 0, 6, 0] }}
                transition={{ duration: 10, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
              >
                <Calendar className="w-6 h-6 text-primary" />
              </motion.div>
              <motion.div
                className="absolute top-12 right-10 p-3 rounded-xl bg-secondary border border-border shadow-sm"
                animate={{ y: [0, 6, 0, -6, 0] }}
                transition={{ duration: 11, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut', delay: 0.3 }}
              >
                <Users className="w-6 h-6 text-info" />
              </motion.div>
              <motion.div
                className="absolute bottom-10 left-12 p-3 rounded-xl bg-secondary border border-border shadow-sm"
                animate={{ y: [0, -5, 0, 5, 0] }}
                transition={{ duration: 12, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut', delay: 0.6 }}
              >
                <ClipboardList className="w-6 h-6 text-warning" />
              </motion.div>
              <motion.div
                className="absolute bottom-6 right-16 p-3 rounded-xl bg-secondary border border-border shadow-sm"
                animate={{ y: [0, 5, 0, -5, 0] }}
                transition={{ duration: 10.5, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut', delay: 0.9 }}
              >
                <BarChart3 className="w-6 h-6 text-success" />
              </motion.div>
              <motion.div
                className="absolute top-24 left-1/2 -translate-x-1/2 p-3 rounded-xl bg-secondary border border-border shadow-sm"
                animate={{ y: [0, -4, 0, 4, 0] }}
                transition={{ duration: 13, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut', delay: 1.2 }}
              >
                <DollarSign className="w-6 h-6 text-primary" />
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>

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
                onClick={() => setActiveSection('reports')}
              />
            </motion.div>
         ))}
      </div>

      {/* Visão de Performance com gráficos reais */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="metric-card rounded-2xl p-8"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-foreground">Visão de Performance</h2>
          <Button onClick={() => setActiveSection('reports')} variant="link" className="text-primary">Ver relatórios</Button>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-secondary rounded-xl p-4">
            <p className="text-sm text-muted-foreground mb-2">Receita semanal (x €1.000)</p>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={revenueWeekly} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.08)" />
                  <XAxis dataKey="name" tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                  <YAxis tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                  <ChartTooltip cursor={{ stroke: 'rgba(0,0,0,0.12)' }} />
                  <Line type="monotone" dataKey="value" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="bg-secondary rounded-xl p-4">
            <p className="text-sm text-muted-foreground mb-2">Capacidade semanal (%)</p>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={occupancyWeekly} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.08)" />
                  <XAxis dataKey="name" tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                  <YAxis tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                  <ChartTooltip cursor={{ fill: 'rgba(0,0,0,0.05)' }} />
                  <Bar dataKey="percent" fill="hsl(var(--success))" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </motion.div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 metric-card rounded-2xl p-8"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-foreground flex items-center">
              <Calendar className="w-5 h-5 mr-3 text-muted-foreground" />
              Agenda do Dia
            </h2>
            <Button 
              onClick={() => setActiveSection('calendar')}
              variant="link"
              className="text-primary"
            >
              Ver agenda completa
            </Button>
          </div>
          
          <div className="space-y-4">
            {upcomingAppointments.length > 0 ? upcomingAppointments.map((appointment, index) => (
              <motion.div
                key={appointment.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="flex items-center justify-between p-4 bg-secondary rounded-xl hover:bg-accent transition-all cursor-pointer"
                onClick={() => setActiveSection('calendar')}
              >
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <img className="w-12 h-12 rounded-full object-cover" alt={appointment.client} src="https://images.unsplash.com/photo-1669334177298-c6dc4120a10a" />
                    <span className={`absolute bottom-0 right-0 block h-3 w-3 rounded-full ${statusColorMap[appointment.status] || 'bg-gray-400'} ring-2 ring-background`}></span>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{appointment.client}</p>
                    <p className="text-sm text-muted-foreground">{appointment.type}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-foreground">{appointment.time}</p>
                  <span className="text-xs font-medium text-muted-foreground">{appointment.status}</span>
                </div>
              </motion.div>
            )) : <p className="text-muted-foreground text-center py-8">Nenhum agendamento para hoje.</p>}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="metric-card rounded-2xl p-8"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-foreground flex items-center">
              <Activity className="w-5 h-5 mr-3 text-muted-foreground" />
              Atividades
            </h2>
          </div>
          
          <div className="space-y-6">
            {activityFeed.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="flex items-start space-x-4 cursor-pointer group"
                  onClick={() => setActiveSection('notifications')}
                >
                  <div className="mt-1 p-2 bg-secondary rounded-full">
                    <Icon className={`w-4 h-4 ${item.iconColor === 'text-yellow-500' ? 'text-warning' : item.iconColor}`} />
                  </div>
                  <div>
                    <p className="text-sm text-foreground font-medium group-hover:text-primary transition-colors">{item.message}</p>
                    <p className="text-xs text-muted-foreground mt-1">{item.time}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;