import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart3, 
  DollarSign, 
  Users, 
  Calendar,
  Download,
  Star,
  Target,
  HelpCircle,
} from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Cell } from 'recharts';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

const allData = {
  month: {
    metrics: [
      { title: 'Faturação Total', value: '€ 45.280', change: '+18%', icon: DollarSign, color: 'from-success to-success', tooltipText: 'Receita total no mês atual.' },
      { title: 'Novos Clientes', value: '23', change: '+12%', icon: Users, color: 'from-info to-info', tooltipText: 'Clientes que realizaram o primeiro procedimento no mês.' }, 
      { title: 'Consultas Realizadas', value: '156', change: '+8%', icon: Calendar, color: 'from-primary to-primary', tooltipText: 'Total de consultas e procedimentos finalizados no mês.' }, 
      { title: 'Satisfação Média', value: '4.8/5', change: '+0.2', icon: Star, color: 'from-warning to-warning', tooltipText: 'Nota média das avaliações de satisfação no mês.' }
    ],
    chartData: [
      { name: 'Sem 1', Faturamento: 10000 }, { name: 'Sem 2', Faturamento: 12000 },
      { name: 'Sem 3', Faturamento: 11500 }, { name: 'Sem 4', Faturamento: 11780 }
    ],
    treatmentStats: [
      { name: 'Ácido Hialurónico', sessions: 45, revenue: 18000, growth: '+15%' },
      { name: 'Botox', sessions: 38, revenue: 12800, growth: '+22%' },
      { name: 'Preenchimento Labial', sessions: 28, revenue: 8400, growth: '+18%' },
      { name: 'Programa Perda de Peso', sessions: 15, revenue: 4500, growth: '+25%' },
      { name: 'Skincare Facial', sessions: 30, revenue: 1580, growth: '+10%' }
    ]
  },
  week: {
    metrics: [
      { title: 'Faturação Total', value: '€ 11.780', change: '+5%', icon: DollarSign, color: 'from-success to-success', tooltipText: 'Receita total na semana atual.' },
      { title: 'Novos Clientes', value: '6', change: '-10%', icon: Users, color: 'from-info to-info', tooltipText: 'Clientes que realizaram o primeiro procedimento na semana.' }, 
      { title: 'Consultas Realizadas', value: '38', change: '+2%', icon: Calendar, color: 'from-primary to-primary', tooltipText: 'Total de consultas e procedimentos finalizados na semana.' }, 
      { title: 'Satisfação Média', value: '4.9/5', change: '+0.1', icon: Star, color: 'from-warning to-warning', tooltipText: 'Nota média das avaliações de satisfação na semana.' }
    ],
    chartData: [
      { name: 'Seg', Faturamento: 2000 }, { name: 'Ter', Faturamento: 2500 },
      { name: 'Qua', Faturamento: 1800 }, { name: 'Qui', Faturamento: 3000 },
      { name: 'Sex', Faturamento: 2480 }
    ],
    treatmentStats: [
      { name: 'Botox', sessions: 10, revenue: 3500, growth: '+5%' },
      { name: 'Ácido Hialurónico', sessions: 8, revenue: 3200, growth: '+8%' },
      { name: 'Preenchimento Labial', sessions: 7, revenue: 2100, growth: '-2%' },
      { name: 'Skincare Facial', sessions: 10, revenue: 500, growth: '+15%' },
      { name: 'Programa Perda de Peso', sessions: 3, revenue: 900, growth: '+3%' },
    ]
  },
  quarter: {
    metrics: [
      { title: 'Faturação Total', value: '€ 129.280', change: '+25%', icon: DollarSign, color: 'from-success to-success', tooltipText: 'Receita total no trimestre atual.' },
      { title: 'Novos Clientes', value: '68', change: '+15%', icon: Users, color: 'from-info to-info', tooltipText: 'Clientes que realizaram o primeiro procedimento no trimestre.' }, 
      { title: 'Consultas Realizadas', value: '450', change: '+10%', icon: Calendar, color: 'from-primary to-primary', tooltipText: 'Total de consultas e procedimentos finalizados no trimestre.' }, 
      { title: 'Satisfação Média', value: '4.7/5', change: '-0.1', icon: Star, color: 'from-warning to-warning', tooltipText: 'Nota média das avaliações de satisfação no trimestre.' }
    ],
    chartData: [
      { name: 'Mês 1', Faturamento: 39000 }, { name: 'Mês 2', Faturamento: 45000 },
      { name: 'Mês 3', Faturamento: 45280 }
    ],
    treatmentStats: [
      { name: 'Ácido Hialurónico', sessions: 135, revenue: 54000, growth: '+18%' },
      { name: 'Botox', sessions: 110, revenue: 37400, growth: '+25%' },
      { name: 'Preenchimento Labial', sessions: 80, revenue: 24000, growth: '+20%' },
      { name: 'Programa Perda de Peso', sessions: 45, revenue: 13500, growth: '+30%' },
      { name: 'Skincare Facial', sessions: 80, revenue: 4000, growth: '+12%' }
    ]
  },
  year: {
    metrics: [
      { title: 'Faturação Total', value: '€ 480.500', change: '+35%', icon: DollarSign, color: 'from-success to-success', tooltipText: 'Receita total no ano atual.' },
      { title: 'Novos Clientes', value: '250', change: '+20%', icon: Users, color: 'from-info to-info', tooltipText: 'Clientes que realizaram o primeiro procedimento no ano.' }, 
      { title: 'Consultas Realizadas', value: '1800', change: '+15%', icon: Calendar, color: 'from-primary to-primary', tooltipText: 'Total de consultas e procedimentos finalizados no ano.' }, 
      { title: 'Satisfação Média', value: '4.8/5', change: '+0.3', icon: Star, color: 'from-warning to-warning', tooltipText: 'Nota média das avaliações de satisfação no ano.' }
    ],
    chartData: [
      { name: 'T1', Faturamento: 110000 }, { name: 'T2', Faturamento: 140000 },
      { name: 'T3', Faturamento: 129280 }, { name: 'T4', Faturamento: 101220 }
    ],
    treatmentStats: [
      { name: 'Ácido Hialurónico', sessions: 540, revenue: 216000, growth: '+20%' },
      { name: 'Botox', sessions: 440, revenue: 149600, growth: '+28%' },
      { name: 'Preenchimento Labial', sessions: 320, revenue: 96000, growth: '+22%' },
      { name: 'Programa Perda de Peso', sessions: 180, revenue: 54000, growth: '+35%' },
      { name: 'Skincare Facial', sessions: 320, revenue: 16000, growth: '+15%' }
    ]
  }
};

const Reports = () => {
  const { toast } = useToast();
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const [currentData, setCurrentData] = useState(allData[selectedPeriod]);

  useEffect(() => {
    setCurrentData(allData[selectedPeriod]);
  }, [selectedPeriod]);

  const handleFeatureClick = (featureName) => {
    toast({
      title: `📊 A analisar ${featureName}...`,
      description: "Esta é uma pré-visualização. A navegação para relatórios detalhados pode ser implementada."
    });
  };

  const COLORS = ['hsl(var(--primary))', 'hsl(var(--info))', 'hsl(var(--success))', 'hsl(var(--warning))', 'hsl(var(--destructive))', 'hsl(var(--muted))']; 

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="p-2 bg-card/80 backdrop-blur-sm shadow-lg rounded-lg border border-border">
          <p className="label font-bold">{`${label}`}</p>
          <p className="intro text-primary">{`Faturamento : ${new Intl.NumberFormat('pt-PT', { style: 'currency', currency: 'EUR' }).format(payload[0].value)}`}</p>
        </div>
      );
    }
    return null;
  };

  const handleExport = () => {
    const headers = ['Tratamento', 'Sessões', 'Receita (€)', 'Crescimento'];
    const rows = currentData.treatmentStats.map(t => [t.name, t.sessions, t.revenue, t.growth]);

    let csvContent = "data:text/csv;charset=utf-8," 
        + headers.join(",") + "\n" 
        + rows.map(e => e.join(",")).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    const date = new Date().toISOString().split('T')[0];
    link.setAttribute("download", `relatorio_tratamentos_${selectedPeriod}_${date}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    toast({
        title: "✅ Relatório Exportado!",
        description: "O seu ficheiro CSV foi descarregado.",
    });
  }

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold gradient-text">Relatórios</h1>
          <p className="text-muted-foreground mt-1">Análise de performance e métricas da clínica</p>
        </div>
        <div className="flex items-center space-x-3">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-4 py-2 bg-secondary border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="week">Esta Semana</option>
            <option value="month">Este Mês</option>
            <option value="quarter">Este Trimestre</option>
            <option value="year">Este Ano</option>
          </select>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleExport}
            className="bg-primary text-primary-foreground px-6 py-3 rounded-xl font-medium flex items-center space-x-2 shadow-lg hover:shadow-primary/80 transition-all"
          >
            <Download className="w-5 h-5" />
            <span>Exportar</span>
          </motion.button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {currentData.metrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <motion.div
              key={metric.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="metric-card rounded-2xl p-6 card-hover cursor-pointer"
              onClick={() => handleFeatureClick(metric.title)}
            >
              <div className="flex items-center justify-between mb-4">
                 <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${metric.color} flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                 <TooltipProvider>
                  <Tooltip delayDuration={300}>
                    <TooltipTrigger asChild>
                       <HelpCircle className="w-4 h-4 text-muted-foreground cursor-help" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>{metric.tooltipText}</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
              <div className="flex justify-between items-baseline">
                <div>
                    <h3 className="text-muted-foreground text-sm font-medium">{metric.title}</h3>
                    <p className="text-2xl font-bold text-foreground mt-1">{metric.value}</p>
                </div>
                <span className={`${metric.change.startsWith('+') ? 'text-success' : 'text-destructive'} text-sm font-medium`}>{metric.change}</span> 
              </div>
            </motion.div>
          );
        })}
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
         <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-3 metric-card rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-foreground flex items-center">
              <BarChart3 className="w-5 h-5 mr-2 text-primary" />
              Evolução do Faturamento
            </h2>
            <button
              onClick={() => handleFeatureClick('Evolução do Faturamento')}
              className="text-primary hover:text-primary/80 text-sm font-medium"
            >
              Ver detalhes
            </button>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={currentData.chartData} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" /> 
                <XAxis dataKey="name" tick={{ fill: 'hsl(var(--muted-foreground))' }} axisLine={false} tickLine={false} /> 
                <YAxis tickFormatter={(value) => `€${value/1000}k`} tick={{ fill: 'hsl(var(--muted-foreground))' }} axisLine={false} tickLine={false}/> 
                <RechartsTooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(var(--primary), 0.1)' }} />
                <Bar dataKey="Faturamento" radius={[8, 8, 0, 0]}>
                   {currentData.chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="lg:col-span-2 metric-card rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-foreground flex items-center">
              <Target className="w-5 h-5 mr-2 text-success" /> 
              Performance por Tratamento
            </h2>
          </div>
          
          <div className="space-y-4">
            {currentData.treatmentStats.map((treatment, index) => (
              <motion.div
                key={treatment.name}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                className="p-4 bg-secondary rounded-xl hover:bg-accent transition-all cursor-pointer"
                onClick={() => handleFeatureClick(`Performance de ${treatment.name}`)}
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-foreground">{treatment.name}</h3>
                  <span className={`${treatment.growth.startsWith('+') ? 'text-success' : 'text-destructive'} text-sm font-medium`}>{treatment.growth}</span> 
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Sessões</p>
                    <p className="font-semibold text-foreground">{treatment.sessions}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Receita</p>
                    <p className="font-semibold text-foreground">{new Intl.NumberFormat('pt-PT', { style: 'currency', currency: 'EUR' }).format(treatment.revenue)}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

    </div>
  );
};

export default Reports;