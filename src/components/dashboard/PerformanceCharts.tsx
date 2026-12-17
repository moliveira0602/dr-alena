import React from 'react';
import { ResponsiveContainer, BarChart, Bar, CartesianGrid, XAxis, YAxis, Tooltip as ChartTooltip } from 'recharts';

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

const euros = (n: number) => new Intl.NumberFormat('pt-PT', { style: 'currency', currency: 'EUR' }).format(n);

const Chart = ({ data, dataKey, color, tickColor, format }) => (
  <div className="h-52">
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ left: -16, top: 4 }}>
        <CartesianGrid vertical={false} stroke={tickColor} strokeOpacity={0.15} />
        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: tickColor, fontSize: 11 }} />
        <YAxis axisLine={false} tickLine={false} tick={{ fill: tickColor, fontSize: 11 }} allowDecimals={false} />
        <ChartTooltip
          cursor={{ fill: tickColor, fillOpacity: 0.08 }}
          formatter={(v: number) => [format(v), '']}
          separator=""
          contentStyle={{ borderRadius: 12, border: '1px solid hsl(var(--border))', fontSize: 13 }}
          labelStyle={{ color: 'hsl(var(--foreground))', fontWeight: 600 }}
          itemStyle={{ color: 'hsl(var(--foreground))' }}
        />
        <Bar dataKey={dataKey} fill={color} radius={[6, 6, 6, 6]} maxBarSize={28} />
      </BarChart>
    </ResponsiveContainer>
  </div>
);

const PerformanceCharts: React.FC<PerformanceChartsProps> = ({ revenueWeekly, occupancyWeekly, isDemo }) => {
  const total = revenueWeekly.reduce((sum, d) => sum + (d.value || 0), 0) * 1000;

  return (
    <>
      <section className="rounded-2xl p-5 bg-primary text-primary-foreground shadow-sm">
        <h2 className="text-sm font-semibold">Receita desta semana (milhares de €)</h2>
        <p className="text-2xl font-bold tracking-tight mt-1 mb-4 tabular-nums">{euros(total)}</p>
        <Chart data={revenueWeekly} dataKey="value" color="#fff" tickColor="#dbe9f6" format={(v) => euros(v * 1000)} />
      </section>

      <section className="rounded-2xl p-5 bg-card shadow-sm">
        <h2 className="text-sm font-semibold mb-4">{isDemo ? 'Taxa de ocupação por dia (%)' : 'Consultas por dia'}</h2>
        <Chart
          data={occupancyWeekly}
          dataKey="percent"
          color="hsl(var(--primary))"
          tickColor="hsl(var(--muted-foreground))"
          format={(v) => (isDemo ? `${v}%` : v === 1 ? '1 consulta' : `${v} consultas`)}
        />
      </section>
    </>
  );
};

export default PerformanceCharts;
