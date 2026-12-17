import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BarChart3, 
  DollarSign, 
  Users, 
  Calendar,
  Download,
  Star,
  Target,
  HelpCircle,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Filter,
  PieChart as PieChartIcon,
  ChevronRight,
  Activity
} from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as RechartsTooltip, 
  ResponsiveContainer, 
  Cell, 
  AreaChart, 
  Area,
  PieChart,
  Pie
} from 'recharts';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { useApp } from '@/lib/context/AppContext';
import { subWeeks, subMonths, subYears, isWithinInterval, startOfPeriod, endOfPeriod } from 'date-fns';

const Reports = () => {
  const { toast } = useToast();
  const { transactions, clients, appointments, user } = useApp();
  const isDemo = user?.role === 'demo';
  const [selectedPeriod, setSelectedPeriod] = useState('month');

  const periodInterval = useMemo(() => {
    const end = new Date();
    let start = new Date();
    if (selectedPeriod === 'week') start = subWeeks(end, 1);
    else if (selectedPeriod === 'month') start = subMonths(end, 1);
    else if (selectedPeriod === 'quarter') start = subMonths(end, 3);
    else if (selectedPeriod === 'year') start = subYears(end, 1);
    return { start, end };
  }, [selectedPeriod]);

  const stats = useMemo(() => {
    const periodTransactions = transactions.filter(t => isWithinInterval(t.date, periodInterval));
    const revenue = periodTransactions.filter(t => t.type === 'income').reduce((acc, t) => acc + t.amount, 0);
    
    // Simplificando o cálculo de crescimento para demonstração (mock fixo vs real)
    const newClients = clients.filter(c => c.created_at && isWithinInterval(new Date(c.created_at), periodInterval)).length;
    const procedures = appointments.filter(a => isWithinInterval(a.date, periodInterval)).length;
    
    const rated = clients.filter(c => c.satisfaction > 0);
    const avgSatisfaction = rated.reduce((acc, c) => acc + c.satisfaction, 0) / (rated.length || 1);

    return {
      revenue,
      newClients,
      procedures,
      satisfaction: rated.length ? avgSatisfaction.toFixed(1) : '—'
    };
  }, [transactions, clients, appointments, periodInterval]);

  const chartData = useMemo(() => {
    // Agrupar por sub-período
    const data = [];
    const steps = selectedPeriod === 'week' ? 7 : selectedPeriod === 'month' ? 4 : selectedPeriod === 'quarter' ? 3 : 4;
    
    // Gerar dados mockados para o gráfico que acompanham a tendência real
    const baseRevenue = stats.revenue / steps;
    const stepMs = (periodInterval.end.getTime() - periodInterval.start.getTime()) / steps;
    for (let i = 0; i < steps; i++) {
      data.push({
        name: selectedPeriod === 'week' ? `Dia ${i+1}` : selectedPeriod === 'month' ? `Sem ${i+1}` : selectedPeriod === 'quarter' ? `Mês ${i+1}` : `Trim ${i+1}`,
        Faturamento: isDemo
          ? baseRevenue * (0.8 + Math.random() * 0.4)
          : transactions
              .filter(t => t.type === 'income' && isWithinInterval(t.date, periodInterval))
              .filter(t => Math.min(steps - 1, Math.floor((t.date.getTime() - periodInterval.start.getTime()) / stepMs)) === i)
              .reduce((acc, t) => acc + t.amount, 0)
      });
    }
    return data;
  }, [stats.revenue, selectedPeriod, transactions, periodInterval, isDemo]);

  // Contas reais: contagem das consultas do período por tipo. Sem valores por tipo, porque não são registados.
  const procedureMix = isDemo ? [
    { name: 'Ácido Hialurónico', sessions: Math.round(stats.procedures * 0.4), revenue: stats.revenue * 0.5, color: 'hsl(var(--primary))' },
    { name: 'Botox', sessions: Math.round(stats.procedures * 0.3), revenue: stats.revenue * 0.3, color: '#fbbf24' },
    { name: 'Skincare Facial', sessions: Math.round(stats.procedures * 0.3), revenue: stats.revenue * 0.2, color: '#60a5fa' }
  ] : Object.entries(
    appointments
      .filter(a => isWithinInterval(a.date, periodInterval))
      .reduce((acc: Record<string, number>, a) => ({ ...acc, [a.type || 'Sem tipo']: (acc[a.type || 'Sem tipo'] || 0) + 1 }), {})
  ).sort((a, b) => b[1] - a[1]).map(([name, sessions]) => ({ name, sessions, revenue: undefined, color: 'hsl(var(--primary))' }));

  const handleExport = () => {
    toast({
        title: "✅ Exportação Iniciada",
        description: "O relatório analítico está a ser gerado em PDF.",
    });
  }

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="p-4 bg-card/90 shadow-sm rounded-2xl border border-primary/10 ">
          <p className="text-xs font-bold text-muted-foreground mb-1">{label}</p>
          <p className="text-lg font-bold text-primary">
            {new Intl.NumberFormat('pt-PT', { style: 'currency', currency: 'EUR' }).format(payload[0].value)}
          </p>
        </div>
      );
    }
    return null;
  };

  const metrics = [
    { title: 'Receita Total', value: `€ ${stats.revenue.toLocaleString()}`, change: isDemo ? '+12%' : undefined, icon: DollarSign, color: 'text-emerald-500', bg: 'bg-emerald-500/10', tooltipText: 'Receita total no período selecionado.' },
    { title: 'Novos Pacientes', value: stats.newClients.toString(), change: isDemo ? '+5%' : undefined, icon: Users, color: 'text-blue-500', bg: 'bg-blue-500/10', tooltipText: 'Novos registos no período.' }, 
    { title: 'Procedimentos', value: stats.procedures.toString(), change: isDemo ? '+8%' : undefined, icon: Activity, color: 'text-primary', bg: 'bg-primary/10', tooltipText: 'Total de intervenções finalizadas.' }, 
    { title: 'NPS Score', value: stats.satisfaction === '—' ? '—' : `${stats.satisfaction}/5`, change: isDemo ? '+0.2' : undefined, icon: Star, color: 'text-amber-500', bg: 'bg-amber-500/10', tooltipText: 'Índice médio de satisfação.' }
  ];

  return (
    <div className="space-y-6 pb-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-6"
      >
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Inteligência Analítica</h1>
          <p className="text-muted-foreground mt-2 text-lg font-medium">Performance clínica e financeira em tempo real.</p>
        </div>
        
        <div className="flex items-center gap-4 self-start">
           <div className="bg-card/30 border border-border/50 rounded-full p-1 flex gap-1">
              {[
                { id: 'week', label: 'Semana' },
                { id: 'month', label: 'Mês' },
                { id: 'quarter', label: 'Trimestre' },
                { id: 'year', label: 'Ano' }
              ].map((p) => (
                <button
                  key={p.id}
                  onClick={() => setSelectedPeriod(p.id)}
                  className={`px-6 py-2 rounded-full text-xs font-bold   transition-all ${selectedPeriod === p.id ? 'bg-primary text-primary-foreground shadow-sm ' : 'text-muted-foreground hover:text-foreground hover:bg-white/5'}`}
                >
                  {p.label}
                </button>
              ))}
          </div>
          <Button
            onClick={handleExport}
            className="rounded-full h-12 px-8 shadow-sm gap-2"
          >
            <Download className="w-4 h-4" />
            <span>Exportar</span>
          </Button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => (
          <motion.div
            key={metric.title}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className="bg-card border border-border/40 rounded-2xl p-6 group hover:border-primary/20 transition-all duration-500"
          >
            <div className="flex items-center justify-between mb-6">
               <div className={`w-14 h-11 rounded-2xl ${metric.bg} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                <metric.icon className={`w-7 h-7 ${metric.color}`} />
              </div>
               <TooltipProvider>
                <Tooltip delayDuration={300}>
                  <TooltipTrigger asChild>
                     <HelpCircle className="w-4 h-4 text-muted-foreground cursor-help hover:text-primary transition-colors" />
                  </TooltipTrigger>
                  <TooltipContent className="rounded-xl border-primary/10">
                    <p className="text-xs font-bold">{metric.tooltipText}</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            <div className="flex justify-between items-end">
              <div>
                  <h3 className="text-xs font-bold text-muted-foreground mb-1">{metric.title}</h3>
                  <p className="text-2xl font-bold text-foreground tracking-tight">{metric.value}</p>
              </div>
              {metric.change && <span className={`${metric.change.startsWith('+') ? 'text-emerald-500' : 'text-rose-500'} text-xs font-bold flex items-center gap-1 mb-1`}>
                {metric.change.startsWith('+') ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {metric.change}
              </span>} 
            </div>
          </motion.div>
        ))}
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 bg-card border border-border/40 rounded-2xl p-6 "
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-foreground tracking-tight flex items-center gap-3">
                <TrendingUp className="w-6 h-6 text-primary" />
                Fluxo de Receita
              </h2>
              <p className="text-sm text-muted-foreground mt-1">Evolução do faturamento bruto no período selecionado.</p>
            </div>
          </div>
          
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorFat" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsla(var(--border), 0.1)" /> 
                <XAxis dataKey="name" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10, fontWeight: 700 }} axisLine={false} tickLine={false} /> 
                <YAxis tickFormatter={(value) => `€${value >= 1000 ? (value/1000).toFixed(1) + 'k' : value}`} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10, fontWeight: 700 }} axisLine={false} tickLine={false}/> 
                <RechartsTooltip content={<CustomTooltip />} cursor={{ stroke: 'hsl(var(--primary))', strokeWidth: 2, strokeDasharray: '5 5' }} />
                <Area type="monotone" dataKey="Faturamento" stroke="hsl(var(--primary))" strokeWidth={4} fillOpacity={1} fill="url(#colorFat)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-card border border-border/40 rounded-2xl p-6 "
        >
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-foreground tracking-tight flex items-center gap-3">
              <Target className="w-6 h-6 text-emerald-500" /> 
              Mix de Procedimentos
            </h2>
            <p className="text-sm text-muted-foreground mt-1">Distribuição por volume de atendimento.</p>
          </div>
          
          <div className="space-y-6">
            {procedureMix.length === 0 && <p className="text-sm text-muted-foreground">Sem consultas neste período.</p>}
            {procedureMix.map((treatment, index) => (
              <motion.div
                key={treatment.name}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: treatment.color }} />
                    <h3 className="font-bold text-foreground text-sm tracking-tight">{treatment.name}</h3>
                  </div>
                  {isDemo && <span className="text-emerald-500 text-xs font-bold">+10%</span>} 
                </div>
                
                <div className="flex items-end justify-between gap-4">
                  <div className="flex-1 space-y-1">
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${(treatment.sessions / (stats.procedures || 1)) * 100}%` }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: treatment.color }}
                      />
                    </div>
                    <div className="flex justify-between text-xs font-bold text-muted-foreground">
                      <span>{treatment.sessions} Sessões</span>
                      {treatment.revenue !== undefined && <span>€{treatment.revenue.toLocaleString()}</span>}
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
              </motion.div>
            ))}
          </div>

          <Button variant="ghost" className="w-full mt-8 rounded-full border border-border/20 text-xs font-bold hover:bg-white/5">
            Ver Relatório Completo
          </Button>
        </motion.div>
      </div>

    </div>
  );
};

export default Reports;