import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { TrendingUp, PieChart as PieIcon, ArrowRight } from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip as ChartTooltip,
  BarChart,
  Bar,
  AreaChart,
  Area,
  Cell
} from 'recharts';

interface ChartData {
  name: string;
  value?: number;
  percent?: number;
}

interface PerformanceChartsProps {
  revenueWeekly: ChartData[];
  occupancyWeekly: ChartData[];
  isDemo: boolean;
}

const PerformanceCharts: React.FC<PerformanceChartsProps> = ({ revenueWeekly, occupancyWeekly, isDemo }) => {
  const navigate = useNavigate();

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="p-4 bg-card/90 backdrop-blur-xl border border-primary/10 rounded-2xl shadow-2xl ring-1 ring-primary/5">
          <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground mb-1">{label}</p>
          <p className="text-lg font-extrabold text-foreground font-montserrat">
            {payload[0].name === 'value' ? `€${payload[0].value}k` : isDemo ? `${payload[0].value}%` : `${payload[0].value} consultas`}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="bg-card/20 backdrop-blur-xl border border-border/40 rounded-[3rem] p-10 ring-1 ring-primary/5"
    >
      <div className="flex items-center justify-between mb-12">
        <div>
          <h2 className="text-2xl font-extrabold text-foreground font-montserrat tracking-tight flex items-center gap-3">
            <TrendingUp className="w-6 h-6 text-primary" />
            Performance Analítica
          </h2>
          <p className="text-sm text-muted-foreground mt-1 font-medium">Métricas de rentabilidade e ocupação semanal.</p>
        </div>
        <Button 
          onClick={() => navigate('/reports')} 
          variant="ghost" 
          className="text-primary hover:bg-primary/10 rounded-full px-6 font-bold text-xs uppercase tracking-widest gap-2"
        >
          Análise Completa
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="p-8 rounded-[2.5rem] bg-card/40 border border-white/5 ring-1 ring-white/5">
          <div className="flex items-center justify-between mb-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground">Fluxo de Receita (€k)</p>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary" />
              <span className="text-[11px] font-bold uppercase tracking-widest">Semanal</span>
            </div>
          </div>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueWeekly}>
                <defs>
                  <linearGradient id="colorRevDash" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsla(var(--border), 0.1)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10, fontWeight: 700 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10, fontWeight: 700 }} />
                <ChartTooltip content={<CustomTooltip />} cursor={{ stroke: 'hsl(var(--primary))', strokeWidth: 2, strokeDasharray: '5 5' }} />
                <Area type="monotone" dataKey="value" stroke="hsl(var(--primary))" strokeWidth={4} fillOpacity={1} fill="url(#colorRevDash)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="p-8 rounded-[2.5rem] bg-card/40 border border-white/5 ring-1 ring-white/5">
          <div className="flex items-center justify-between mb-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground">{isDemo ? 'Capacidade Operacional (%)' : 'Consultas por Dia'}</p>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="text-[11px] font-bold uppercase tracking-widest">{isDemo ? 'Utilização' : 'Esta semana'}</span>
            </div>
          </div>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={occupancyWeekly}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsla(var(--border), 0.1)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10, fontWeight: 700 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10, fontWeight: 700 }} />
                <ChartTooltip content={<CustomTooltip />} cursor={{ fill: 'hsla(var(--primary), 0.05)' }} />
                <Bar dataKey="percent" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} barSize={24}>
                   {occupancyWeekly.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={!isDemo || (entry.percent && entry.percent > 85) ? 'hsl(var(--primary))' : 'hsl(var(--primary) / 0.4)'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default PerformanceCharts;
