import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { CalendarDays, Users, FileText, BarChart3, ShieldCheck, Stethoscope, ChevronLeft, ChevronRight, ArrowUpRight, ClipboardList, CalendarCheck, HeartPulse, Star, CheckCircle, Clock, TrendingUp, FileCheck, DollarSign, Briefcase, Activity, AlertTriangle, Smile, MoreVertical, Calendar, Bell, Target, TrendingDown, TrendingUp as TrendingUpIcon, Menu, X } from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Disclosure } from '@headlessui/react';
import useEmblaCarousel from 'embla-carousel-react';
// HeroImage removida conforme solicitação
import Footer from './Footer';
import HeroInteractive from './HeroInteractive';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

interface FeatureCardProps {
  icon: any;
  title: string;
  description: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon: Icon, title, description }) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    className="metric-card rounded-2xl p-6 card-hover"
  >
    <div className="flex items-center gap-3 mb-3">
      <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
        <Icon className="w-6 h-6 text-primary" />
      </div>
      <h3 className="text-lg font-bold text-foreground">{title}</h3>
    </div>
    <p className="text-muted-foreground">{description}</p>
  </motion.div>
);

const InteractiveDashboard = () => {
  const [activeTab, setActiveTab] = useState('agenda');

  const tabs = [
    { id: 'agenda', label: 'Agenda', icon: Calendar },
    { id: 'kpis', label: 'KPIs', icon: BarChart3 },
    { id: 'pacientes', label: 'Pacientes', icon: Users },
    { id: 'financas', label: 'Finanças', icon: DollarSign },
  ];

  // Dados para os KPIs - usando cores exatas do dashboard real
  const kpis = [
    {
      title: 'Faturação do Mês',
      value: '€ 45.2K',
      goal: '€ 60K',
      progress: 75,
      icon: DollarSign,
      color: 'hsl(var(--success))',
      valueClass: 'text-success',
      tooltipText: 'Receita bruta gerada no mês atual.'
    },
    {
      title: 'Taxa de Ocupação',
      value: '82%',
      goal: '90%',
      progress: 82,
      icon: Briefcase,
      color: 'hsl(var(--primary))',
      valueClass: 'text-warning',
      tooltipText: 'Percentual de horários agendados em relação ao total disponível.'
    },
    {
      title: 'Satisfação',
      value: '4.9/5',
      goal: '5/5',
      progress: 98,
      icon: Smile,
      color: 'hsl(var(--warning))',
      valueClass: 'text-foreground',
      tooltipText: 'Média de avaliações dos pacientes no último mês.'
    },
    {
      title: 'Novos Pacientes',
      value: '24',
      goal: '30',
      progress: 80,
      icon: TrendingUpIcon,
      color: 'hsl(var(--info))',
      valueClass: 'text-info',
      tooltipText: 'Novos pacientes cadastrados no mês atual.'
    },
  ];

  // Dados para agenda - adaptado ao estilo real
  const appointments = [
    { id: '1', client: 'Maria Silva', type: 'Consulta Geral', status: 'Confirmado', time: '09:00' },
    { id: '2', client: 'João Santos', type: 'Acompanhamento', status: 'Agendado', time: '10:30' },
    { id: '3', client: 'Ana Costa', type: 'Retorno', status: 'Confirmado', time: '11:45' },
    { id: '4', client: 'Carlos Mendes', type: 'Primeira Consulta', status: 'Realizado', time: '14:00' },
    { id: '5', client: 'Fernanda Lima', type: 'Especialidade', status: 'Cancelado', time: '15:30' },
  ];

  const statusStyles = {
    'Confirmado': 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
    'Agendado': 'bg-amber-500/10 text-amber-500 border-amber-500/20',
    'Realizado': 'bg-primary/10 text-primary border-primary/20',
    'Cancelado': 'bg-rose-500/10 text-rose-500 border-rose-500/20',
  };

  // Dados para gráficos
  const revenueData = [
    { name: 'Seg', value: 6.2 },
    { name: 'Ter', value: 7.0 },
    { name: 'Qua', value: 6.8 },
    { name: 'Qui', value: 7.5 },
    { name: 'Sex', value: 8.1 },
    { name: 'Sáb', value: 5.9 },
    { name: 'Dom', value: 4.2 },
  ];

  const occupancyData = [
    { name: 'Seg', percent: 78 },
    { name: 'Ter', percent: 82 },
    { name: 'Qua', percent: 80 },
    { name: 'Qui', percent: 88 },
    { name: 'Sex', percent: 92 },
    { name: 'Sáb', percent: 70 },
    { name: 'Dom', percent: 60 },
  ];

  // Dados para pacientes
  const patientsData = [
    { month: 'Jan', novos: 18, retornos: 24 },
    { month: 'Fev', novos: 22, retornos: 30 },
    { month: 'Mar', novos: 20, retornos: 28 },
    { month: 'Abr', novos: 24, retornos: 32 },
    { month: 'Mai', novos: 26, retornos: 35 },
    { month: 'Jun', novos: 30, retornos: 40 },
  ];

  // Dados para notificações - similares ao Activity Feed real
  const activities = [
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
      icon: Bell,
      iconColor: 'text-warning',
      message: 'Cliente VIP (Fernanda Lima) sem agendamento há 3 meses.',
      time: '2h atrás'
    },
    {
      id: 3,
      type: 'activity',
      icon: Star,
      iconColor: 'text-primary',
      message: 'Juliana Costa deixou uma avaliação 5 estrelas.',
      time: '1 dia atrás'
    },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      {/* Abas de navegação */}
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-300 ${
              activeTab === tab.id
                ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20'
                : 'bg-secondary text-muted-foreground hover:bg-secondary/80'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Conteúdo do Dashboard */}
      <div className="bg-card rounded-3xl overflow-hidden shadow-3xl border border-border">
        {/* Header do Dashboard */}
        <div className="bg-muted/30 border-b border-border px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
              <Calendar className="w-4 h-4 text-primary" />
            </div>
            <div>
              <h3 className="font-bold text-foreground">Dashboard Dr. Alena</h3>
              <p className="text-xs text-muted-foreground">Visualização em tempo real • Atualizado agora</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 text-sm">
              <div className="w-2 h-2 rounded-full bg-primary"></div>
              <span className="text-muted-foreground">Sistema operacional</span>
            </div>
            <Button variant="outline" size="sm" className="rounded-full">
              <MoreVertical className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Conteúdo principal baseado na aba ativa */}
        <div className="p-6">
          {activeTab === 'agenda' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Calendário */}
              <div className="lg:col-span-2">
                <div className="mb-6">
                  <h4 className="text-lg font-bold text-foreground mb-4">Agenda do Dia</h4>
                  <div className="bg-background rounded-xl border border-border p-4">
                    <div className="flex items-center justify-between mb-4">
                      <h5 className="font-bold text-foreground">Segunda-feira, 28 Abr</h5>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">Hoje</Button>
                        <Button variant="ghost" size="sm">&lt;</Button>
                        <Button variant="ghost" size="sm">&gt;</Button>
                      </div>
                    </div>
                    <div className="space-y-3">
                      {appointments.map((app) => (
                        <div key={app.id} className="flex items-center gap-4 p-3 rounded-lg border border-border hover:bg-secondary/50 transition-colors">
                          <div className={`w-3 h-3 rounded-full ${
                            app.status === 'confirmado' ? 'bg-primary' :
                            app.status === 'pendente' ? 'bg-primary' : 'bg-primary'
                          }`}></div>
                          <div className="flex-1">
                            <div className="flex justify-between items-center">
                              <span className="font-medium text-foreground">{app.time}</span>
                              <span className={`text-xs px-2 py-1 rounded-full ${
                                app.status === 'confirmado' ? 'bg-primary/10 text-primary' :
                                app.status === 'pendente' ? 'bg-primary/10 text-primary' : 'bg-primary/10 text-primary'
                              }`}>
                                {app.status}
                              </span>
                            </div>
                            <p className="font-semibold text-foreground">{app.name}</p>
                            <p className="text-sm text-muted-foreground">{app.service}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Estatísticas rápidas */}
              <div>
                <h4 className="text-lg font-bold text-foreground mb-4">Resumo do Dia</h4>
                <div className="space-y-4">
                  <div className="bg-background rounded-xl border border-border p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-muted-foreground">Consultas Hoje</span>
                      <span className="font-bold text-foreground">8/12</span>
                    </div>
                    <div className="h-2 bg-secondary rounded-full overflow-hidden">
                      <div className="h-full bg-primary rounded-full" style={{ width: '67%' }}></div>
                    </div>
                  </div>
                  <div className="bg-background rounded-xl border border-border p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-muted-foreground">Taxa de Confirmação</span>
                      <span className="font-bold text-foreground">89%</span>
                    </div>
                    <div className="h-2 bg-secondary rounded-full overflow-hidden">
                      <div className="h-full bg-primary rounded-full" style={{ width: '89%' }}></div>
                    </div>
                  </div>
                  <div className="bg-background rounded-xl border border-border p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Bell className="w-4 h-4 text-primary" />
                      <span className="text-sm text-muted-foreground">Notificações</span>
                    </div>
                    <div className="space-y-2">
                      {activities.slice(0, 2).map((activity) => (
                        <div key={activity.id} className="flex items-center gap-2 text-sm">
                          <activity.icon className={`w-3 h-3 ${
                            activity.type === 'critical' ? 'text-primary' :
                            activity.type === 'warning' ? 'text-primary' : 'text-primary'
                          }`} />
                          <span className="text-muted-foreground truncate">{activity.message}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'kpis' && (
            <div className="space-y-6">
              {/* KPIs em grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {kpis.map((kpi, index) => (
                  <div key={index} className="bg-background rounded-xl border border-border p-4">
                    <div className="flex items-center justify-between mb-3">
                      <kpi.icon className={`w-5 h-5 ${kpi.color}`} />
                      <MoreVertical className="w-4 h-4 text-muted-foreground" />
                    </div>
                    <div className="mb-2">
                      <p className="text-sm text-muted-foreground">{kpi.title}</p>
                      <p className="text-2xl font-bold text-foreground">{kpi.value}</p>
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-muted-foreground">Meta: {kpi.goal}</span>
                        <span className="font-medium">{kpi.progress}%</span>
                      </div>
                      <div className="h-2 bg-secondary rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${kpi.color.replace('text-', 'bg-')}`} style={{ width: `${kpi.progress}%` }}></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Gráficos */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-background rounded-xl border border-border p-5">
                  <h4 className="text-lg font-bold text-foreground mb-4">Receita Semanal</h4>
                  <div className="flex items-end h-40 gap-1">
                    {revenueData.map((day, index) => (
                      <div key={index} className="flex flex-col items-center flex-1">
                        <div
                          className="w-full bg-primary rounded-t-lg transition-all hover:opacity-80"
                          style={{ height: `${(day.value / 10) * 100}%` }}
                          title={`€ ${day.value}K`}
                        ></div>
                        <span className="text-xs text-muted-foreground mt-2">{day.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-background rounded-xl border border-border p-5">
                  <h4 className="text-lg font-bold text-foreground mb-4">Performance Clínica</h4>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-muted-foreground">Eficiência Consultas</span>
                        <span className="font-medium text-foreground">92%</span>
                      </div>
                      <div className="h-2 bg-secondary rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full" style={{ width: '92%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-muted-foreground">Tempo Médio por Paciente</span>
                        <span className="font-medium text-foreground">24min</span>
                      </div>
                      <div className="h-2 bg-secondary rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full" style={{ width: '80%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-muted-foreground">Redução de Faltas</span>
                        <span className="font-medium text-foreground">45%</span>
                      </div>
                      <div className="h-2 bg-secondary rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full" style={{ width: '45%' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'pacientes' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Lista de pacientes */}
              <div className="lg:col-span-2">
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-4">
                    <h4 className="text-lg font-bold text-foreground">Pacientes Recentes</h4>
                    <Button variant="outline" size="sm">+ Novo Paciente</Button>
                  </div>
                  <div className="bg-background rounded-xl border border-border overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead className="bg-secondary/50">
                          <tr>
                            <th className="text-left p-3 text-sm font-medium text-muted-foreground">Paciente</th>
                            <th className="text-left p-3 text-sm font-medium text-muted-foreground">Última Visita</th>
                            <th className="text-left p-3 text-sm font-medium text-muted-foreground">Próxima Consulta</th>
                            <th className="text-left p-3 text-sm font-medium text-muted-foreground">Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {[
                            { name: 'Maria Silva', last: '15/04/2024', next: '29/04/2024', status: 'Ativo' },
                            { name: 'João Santos', last: '20/04/2024', next: '30/04/2024', status: 'Ativo' },
                            { name: 'Ana Costa', last: '10/04/2024', next: '01/05/2024', status: 'Pendente' },
                            { name: 'Carlos Mendes', last: '05/04/2024', next: '02/05/2024', status: 'Ativo' },
                            { name: 'Fernanda Lima', last: '28/03/2024', next: '-', status: 'Inativo' },
                          ].map((patient, index) => (
                            <tr key={index} className="border-t border-border hover:bg-secondary/30">
                              <td className="p-3">
                                <div className="flex items-center gap-3">
                                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                                    <Users className="w-4 h-4 text-primary" />
                                  </div>
                                  <span className="font-medium text-foreground">{patient.name}</span>
                                </div>
                              </td>
                              <td className="p-3 text-muted-foreground">{patient.last}</td>
                              <td className="p-3 text-muted-foreground">{patient.next}</td>
                              <td className="p-3">
                                <span className={`px-2 py-1 rounded-full text-xs ${
                                  patient.status === 'Ativo' ? 'bg-primary/10 text-primary' :
                                  patient.status === 'Pendente' ? 'bg-primary/10 text-primary' : 'bg-primary/10 text-primary'
                                }`}>
                                  {patient.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>

              {/* Estatísticas de pacientes */}
              <div className="space-y-6">
                <div className="bg-background rounded-xl border border-border p-4">
                  <h4 className="text-lg font-bold text-foreground mb-4">Evolução de Pacientes</h4>
                  <div className="space-y-3">
                    {patientsData.map((month, index) => (
                      <div key={index}>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-muted-foreground">{month.month}</span>
                          <span className="font-medium text-foreground">{month.novos} novos</span>
                        </div>
                        <div className="h-2 bg-secondary rounded-full overflow-hidden flex">
                          <div className="h-full bg-primary" style={{ width: `${(month.novos / 30) * 100}%` }}></div>
                          <div className="h-full bg-primary/50" style={{ width: `${(month.retornos / 60) * 100}%` }}></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-background rounded-xl border border-border p-4">
                  <h4 className="text-lg font-bold text-foreground mb-4">Segmentação</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Consultas Gerais</span>
                      <span className="font-medium text-foreground">42%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Especialidades</span>
                      <span className="font-medium text-foreground">28%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Acompanhamento</span>
                      <span className="font-medium text-foreground">19%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Primeira Consulta</span>
                      <span className="font-medium text-foreground">11%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'financas' && (
            <div className="space-y-6">
              {/* Resumo financeiro */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-background rounded-xl border border-border p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <DollarSign className="w-4 h-4 text-primary" />
                    <span className="text-sm text-muted-foreground">Receita do Mês</span>
                  </div>
                  <p className="text-2xl font-bold text-foreground">€ 45.240</p>
                  <div className="flex items-center gap-1 text-xs mt-1">
                    <TrendingUpIcon className="w-3 h-3 text-primary" />
                    <span className="text-primary">+12% vs mês anterior</span>
                  </div>
                </div>
                <div className="bg-background rounded-xl border border-border p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Target className="w-4 h-4 text-primary" />
                    <span className="text-sm text-muted-foreground">Meta Atingida</span>
                  </div>
                  <p className="text-2xl font-bold text-foreground">75%</p>
                  <div className="flex items-center gap-1 text-xs mt-1">
                    <TrendingUpIcon className="w-3 h-3 text-primary" />
                    <span className="text-primary">Previsão: € 58K</span>
                  </div>
                </div>
                <div className="bg-background rounded-xl border border-border p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Activity className="w-4 h-4 text-primary" />
                    <span className="text-sm text-muted-foreground">Ticket Médio</span>
                  </div>
                  <p className="text-2xl font-bold text-foreground">€ 142</p>
                  <div className="flex items-center gap-1 text-xs mt-1">
                    <TrendingUpIcon className="w-3 h-3 text-primary" />
                    <span className="text-primary">+8% vs mês anterior</span>
                  </div>
                </div>
              </div>

              {/* Gráficos financeiros */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-background rounded-xl border border-border p-5">
                  <h4 className="text-lg font-bold text-foreground mb-4">Distribuição de Receita</h4>
                  <div className="flex items-center justify-center h-48">
                    <div className="relative w-40 h-40">
                      {/* Gráfico de pizza simplificado */}
                      <div className="absolute inset-0 rounded-full border-8 border-primary"></div>
                      <div className="absolute inset-0 rounded-full border-8 border-primary/70" style={{ clipPath: 'inset(0 50% 0 0)' }}></div>
                      <div className="absolute inset-0 rounded-full border-8 border-primary/40" style={{ clipPath: 'inset(0 0 50% 50%)' }}></div>
                      <div className="absolute inset-0 rounded-full border-8 border-primary/20" style={{ clipPath: 'inset(50% 50% 0 0)' }}></div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center">
                          <p className="text-2xl font-bold text-foreground">€ 45.2K</p>
                          <p className="text-xs text-muted-foreground">Total</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 mt-4">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-primary"></div>
                      <span className="text-sm text-muted-foreground">Consultas (55%)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-primary/70"></div>
                      <span className="text-sm text-muted-foreground">Procedimentos (28%)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-primary/40"></div>
                      <span className="text-sm text-muted-foreground">Exames (12%)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-primary/20"></div>
                      <span className="text-sm text-muted-foreground">Outros (5%)</span>
                    </div>
                  </div>
                </div>

                <div className="bg-background rounded-xl border border-border p-5">
                  <h4 className="text-lg font-bold text-foreground mb-4">Despesas vs Receitas</h4>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-muted-foreground">Receitas</span>
                        <span className="font-medium text-primary">€ 45.240</span>
                      </div>
                      <div className="h-2 bg-primary/20 rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full" style={{ width: '90%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-muted-foreground">Despesas Operacionais</span>
                        <span className="font-medium text-primary">€ 18.750</span>
                      </div>
                      <div className="h-2 bg-primary/20 rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full" style={{ width: '42%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-muted-foreground">Lucro Líquido</span>
                        <span className="font-medium text-primary">€ 26.490</span>
                      </div>
                      <div className="h-2 bg-primary/20 rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full" style={{ width: '58%' }}></div>
                      </div>
                    </div>
                    <div className="pt-4 border-t border-border">
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Margem de Lucro</span>
                        <span className="font-bold text-foreground">58.5%</span>
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">Acima da média do setor (45%)</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer do Dashboard */}
        <div className="bg-muted/30 border-t border-border px-6 py-3 flex items-center justify-between">
          <div className="text-xs text-muted-foreground">
            <span className="hidden sm:inline">Demo interativa • </span>
            <span>Clique nas abas para explorar diferentes funcionalidades</span>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="text-xs">Recarregar Dados</Button>
            <Button size="sm" className="rounded-full text-xs">
              <Link to="/login">Acessar Dashboard Real</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Cards explicativos abaixo do dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8 max-w-4xl mx-auto">
        <div className="metric-card rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-3">
            <CalendarCheck className="w-5 h-5 text-primary" />
            <h3 className="text-lg font-bold text-foreground">Agenda Inteligente</h3>
          </div>
          <p className="text-muted-foreground">Preencha automaticamente horários otimizados, reduza faltas em 45%.</p>
        </div>
        <div className="metric-card rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-3">
            <FileCheck className="w-5 h-5 text-primary" />
            <h3 className="text-lg font-bold text-foreground">Fichas Clínicas</h3>
          </div>
          <p className="text-muted-foreground">Acesso rápido, segredo profissional garantido, templates personalizáveis.</p>
        </div>
        <div className="metric-card rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-3">
            <BarChart3 className="w-5 h-5 text-primary" />
            <h3 className="text-lg font-bold text-foreground">Análises em Tempo Real</h3>
          </div>
          <p className="text-muted-foreground">Relatórios automáticos de performance clínica e financeira.</p>
        </div>
      </div>
    </div>
  );
};

export default function Landing() {
  const testimonials = [
    {
      name: 'Clínica Saúde em Família',
      quote:
        'Reduzimos o tempo administrativo em 62% e aumentamos a receita em 35% no primeiro ano. A integração completa eliminou o caos da gestão multidisciplinar.',
      metric: '62% menos trabalho administrativo',
      authorRole: 'Diretor Clínico'
    },
    {
      name: 'Dr. Ricardo Silva',
      quote:
        'Dupliquei a capacidade de atendimento sem contratar mais pessoal. Agora realizo 15 consultas diárias focando apenas na medicina, não na papelada.',
      metric: '87% mais eficiência clínica',
      authorRole: 'Médico de Família'
    },
    {
      name: 'Centro Clínico Integrado Lisboa',
      quote:
        'Unificamos 3 clínicas e 12 especialistas numa única plataforma. Redução de 45% em faltas e satisfação do paciente em 4.9/5.',
      metric: '45% redução em faltas',
      authorRole: 'Administrador'
    },
  ];

  // Scroll menu / scrollspy
  const sections = [
    { id: 'hero', label: 'Início' },
    { id: 'beneficios', label: 'Benefícios' },
    { id: 'funcionalidades', label: 'Funcionalidades' },
    { id: 'prova-social', label: 'Resultados' },
    { id: 'planos', label: 'Planos' },
    { id: 'faq', label: 'FAQ' },
  ];
  const [activeSection, setActiveSection] = useState('hero');
  const [showScrollMenu, setShowScrollMenu] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          visible.sort(
            (a, b) => a.target.getBoundingClientRect().top - b.target.getBoundingClientRect().top
          );
          setActiveSection(visible[0].target.id);
        }
      },
      {
        root: null,
        rootMargin: '-20% 0px -60% 0px',
        threshold: 0.1,
      }
    );

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      setShowScrollMenu(y > 120);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // GSAP animations: hero, section titles, cards
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    gsap.fromTo(
      '#hero .inline-flex', // Badge
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
    );
    gsap.fromTo(
      '#hero h1',
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.8, delay: 0.1, ease: 'power2.out' }
    );
    gsap.fromTo(
      '#hero p', // Parágrafo de descrição
      { opacity: 0, y: 18 },
      { opacity: 1, y: 0, duration: 0.6, delay: 0.2, ease: 'power2.out' }
    );
    gsap.fromTo(
      '#hero .flex-wrap.gap-4', // Container dos botões
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.6, delay: 0.4, ease: 'power2.out' }
    );
    gsap.fromTo(
      '#hero .mt-8', // Elementos de confiança
      { opacity: 0, y: 14 },
      { opacity: 1, y: 0, duration: 0.6, delay: 0.5, ease: 'power2.out' }
    );

    const titles = gsap.utils.toArray('section h2.gradient-text');
    titles.forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    });

    const cards = gsap.utils.toArray('.metric-card');
    cards.forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  const handleNavigate = (id) => {
    if (id === 'hero') {
      scrollToTop();
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={scrollToTop} aria-label="Ir ao início" className="focus:outline-none">
            <img src="/dr.alena.png" alt="Dr. Alena" className="h-10 w-auto object-contain" />
          </button>
        </div>
        <nav className="hidden md:flex items-center gap-5 text-sm text-muted-foreground">
          <button onClick={scrollToTop} className="hover:text-foreground bg-transparent border-none p-0 cursor-pointer text-sm text-muted-foreground">Início</button>
          <a href="#beneficios" className="hover:text-foreground">Benefícios</a>
          <a href="#funcionalidades" className="hover:text-foreground">Funcionalidades</a>
          <a href="#prova-social" className="hover:text-foreground">Resultados</a>
          <a href="#planos" className="hover:text-foreground">Planos</a>
          <a href="#faq" className="hover:text-foreground">FAQ</a>
          <Link to="/contact#top" className="hover:text-foreground">Contacto</Link>
        </nav>
        <div className="flex items-center gap-3">
          <Button asChild className="hidden sm:flex rounded-full px-6">
            <Link to="/login">Login</Link>
          </Button>
          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 text-muted-foreground hover:text-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-xl md:hidden">
          <div className="flex flex-col items-center justify-center h-full gap-8">
            <button onClick={() => { scrollToTop(); setMobileMenuOpen(false); }} className="text-2xl font-bold text-foreground">Início</button>
            <a href="#beneficios" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-bold text-foreground">Benefícios</a>
            <a href="#funcionalidades" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-bold text-foreground">Funcionalidades</a>
            <a href="#prova-social" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-bold text-foreground">Resultados</a>
            <a href="#planos" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-bold text-foreground">Planos</a>
            <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-bold text-foreground">FAQ</a>
            <Link to="/contact#top" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-bold text-foreground">Contacto</Link>
            <Button asChild className="rounded-full px-8 py-6 text-lg mt-4">
              <Link to="/login" onClick={() => setMobileMenuOpen(false)}>Login</Link>
            </Button>
          </div>
          <button
            className="absolute top-5 right-5 p-2 text-muted-foreground hover:text-foreground"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Fechar menu"
          >
            <X className="w-8 h-8" />
          </button>
        </div>
      )}

      {/* Scroll Menu (aparece ao descer) */}
      {showScrollMenu && (
        <div className="fixed top-6 left-0 right-0 z-40 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-background/70 backdrop-blur-xl rounded-full px-6 py-2 border border-white/10 shadow-2xl shadow-primary/10 ring-1 ring-primary/5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button onClick={scrollToTop} aria-label="Ir ao início" className="focus:outline-none">
                    <img src="/dr.alena.png" alt="Dr. Alena" className="h-8 w-auto object-contain shrink-0" />
                  </button>
                </div>

                <nav aria-label="Navegação por secções" className="hidden md:flex items-center gap-1 text-sm">
                  {sections.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => handleNavigate(s.id)}
                      className={`px-4 py-2 rounded-full transition-all duration-300 font-medium ${
                        activeSection === s.id
                          ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20'
                          : 'text-muted-foreground hover:text-foreground'
                      }`}
                      aria-current={activeSection === s.id ? 'page' : undefined}
                    >
                      {s.label}
                    </button>
                  ))}
                </nav>

                <div className="flex items-center gap-3">
                  <Button asChild size="sm" className="rounded-full px-5">
                    <Link to="/login">Login</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <HeroInteractive />

      {/* Problema Section */}
      <section id="problema" className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 py-20">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            <FileText className="w-4 h-4" />
            O Custo Oculto da Gestão Manual
          </div>
          <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
            Médicos gastam 3 horas diárias em papelada.<br />Isso custa R$ 180.000/ano.
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Sistemas desconectados, dupla entrada de dados, erros de faturação e tempo perdido que poderia ser com pacientes.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="metric-card rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-foreground">Perda de Tempo</h3>
            </div>
            <p className="text-muted-foreground">3+ horas diárias em tarefas administrativas repetitivas e ineficientes.</p>
          </div>
          <div className="metric-card rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-foreground">Erros Custosos</h3>
            </div>
            <p className="text-muted-foreground">15% das faturas com erros causam atrasos no recebimento e perda de receita.</p>
          </div>
          <div className="metric-card rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-foreground">Insatisfação</h3>
            </div>
            <p className="text-muted-foreground">Pacientes frustrados com esperas longas e comunicação ineficiente.</p>
          </div>
        </div>
      </section>

      {/* Solução Section */}
      <section id="solucao" className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-primary/5 to-transparent" />
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 py-20">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              <Stethoscope className="w-4 h-4" />
              A Solução Unificada
            </div>
            <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
              Tudo o que sua clínica precisa numa só plataforma.
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Integre agendamento, fichas clínicas, telemedicina e faturação num ecossistema inteligente e automático.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground mb-2">Automação Completa</h3>
                    <p className="text-muted-foreground">Processos que antes demoravam horas agora são automáticos: agendamentos, lembretes, faturas e relatórios.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground mb-2">Integração Total</h3>
                    <p className="text-muted-foreground">Dados clínicos, financeiros e operacionais sincronizados em tempo real. Sem duplicações, sem erros.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground mb-2">Foco no Paciente</h3>
                    <p className="text-muted-foreground">Recupere horas diárias para dedicar à medicina, com ferramentas que melhoram o atendimento e satisfação.</p>
                  </div>
                </div>
              </div>
              <div className="mt-8">
                <Button asChild size="lg" className="rounded-full px-8 h-14 text-lg font-semibold">
                  <Link to="/contact#top">Ver Como Funciona</Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl border border-border">
                <img src="/tela-lp.png" alt="Integração Dr. Alena" className="w-full h-auto object-cover" />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-background rounded-xl p-4 shadow-xl border border-border">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">ROI médio: 4 meses</p>
                    <p className="text-xs text-muted-foreground">em eficiência operacional</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefícios Section */}
      <section id="beneficios" className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 py-20">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            <TrendingUp className="w-4 h-4" />
            Resultados Mensuráveis
          </div>
          <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
            Transforme horas administrativas em receita.
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Benefícios comprovados por mais de 500 clínicas em 12 meses.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          <div className="metric-card rounded-2xl p-6 text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-2">+35%</h3>
            <p className="text-muted-foreground">Aumento médio em receita no primeiro ano</p>
          </div>
          <div className="metric-card rounded-2xl p-6 text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-2">-62%</h3>
            <p className="text-muted-foreground">Redução em tempo administrativo semanal</p>
          </div>
          <div className="metric-card rounded-2xl p-6 text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-2">+45%</h3>
            <p className="text-muted-foreground">Mais capacidade de atendimento sem contratações</p>
          </div>
          <div className="metric-card rounded-2xl p-6 text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <HeartPulse className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-2">4.9/5</h3>
            <p className="text-muted-foreground">Satisfação do paciente após implementação</p>
          </div>
        </div>
        <div className="text-center mt-12">
          <Button asChild size="lg" className="rounded-full px-8 h-14 text-lg font-semibold">
            <Link to="/contact#top">Quero Esses Resultados</Link>
          </Button>
        </div>
      </section>

      {/* Demonstração Section */}
      <section id="demonstracao" className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-primary/5 to-transparent" />
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 py-20">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              <CalendarCheck className="w-4 h-4" />
              Veja em Ação
            </div>
            <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
              Dashboard inteligente que qualquer equipe domina em 1 hora.
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Interface simples com poder de gestão empresarial. Sem treinamentos complexos.
            </p>
            <p className="text-muted-foreground text-sm mt-2 md:hidden">
              *Plataforma otimizada para desktop e tablet
            </p>
          </div>
          {/* Dashboard interativo oculto em mobile, visível em md+ */}
          <div className="hidden md:block">
            <InteractiveDashboard />
          </div>
          {/* Imagem estática em mobile */}
          <div className="md:hidden">
            <div className="rounded-2xl overflow-hidden shadow-2xl border border-border">
              <img src="/tela-lp.png" alt="Dashboard Dr. Alena" className="w-full h-auto object-cover" />
            </div>
          </div>
        </div>
      </section>
      

      {/* CTA Intermédio — movido para antes do Footer */}







      



      

      

      
      {/* Funcionalidades Section */}
      <section id="funcionalidades" className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/5 via-transparent to-primary/5" />
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 py-20">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              <ClipboardList className="w-4 h-4" />
              Funcionalidades Estratégicas
            </div>
            <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
              Tudo integrado. Nada desconectado.
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Agrupações inteligentes por valor de negócio, não apenas por tecnologia.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <FeatureCard
              icon={CalendarCheck}
              title="Automação Operacional"
              description="Agendamento automático, lembretes inteligentes, redução de faltas em 45% e otimização de agenda sem esforço manual."
            />
            <FeatureCard
              icon={HeartPulse}
              title="Gestão Clínica"
              description="Fichas digitais seguras, prescrições eletrónicas, histórico completo do paciente e telemedicina integrada."
            />
            <FeatureCard
              icon={BarChart3}
              title="Inteligência Financeira"
              description="Faturação automática, conciliação bancária, relatórios de receita em tempo real e controle de custos."
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8 max-w-4xl mx-auto">
            <FeatureCard
              icon={ShieldCheck}
              title="Conformidade e Segurança"
              description="Certificações de proteção de dados, auditoria de acessos, backups automáticos e conformidade regulatória."
            />
            <FeatureCard
              icon={Users}
              title="Experiência do Paciente"
              description="Portal do paciente, agendamento online, comunicação segura e feedback automatizado para melhoria contínua."
            />
          </div>
        </div>
      </section>

      {/* Prova Social Section */}
      <section id="prova-social" className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 py-20">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            <Users className="w-4 h-4" />
            Resultados Reais
          </div>
          <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
            Clínicas que transformaram seus resultados.
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Histórias verificadas de profissionais que aumentaram receita e qualidade de atendimento.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((t, idx) => (
            <div key={idx} className="metric-card rounded-2xl p-6">
              <div className="flex items-center gap-1 text-primary mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4" />)}
              </div>
              <p className="text-foreground text-lg leading-relaxed mb-6">"{t.quote}"</p>
              <div className="border-t border-border pt-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-foreground font-semibold">{t.name}</p>
                    <p className="text-muted-foreground text-sm">{t.authorRole}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-foreground font-bold">{t.metric}</p>
                    <p className="text-muted-foreground text-xs">resultado comprovado</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Planos Section */}
      <section id="planos" className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 py-20">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            <ShieldCheck className="w-4 h-4" />
            Escolha o Plano Ideal
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            Invista em eficiência, colha resultados.
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Preços transparentes, ROI garantido em menos de 4 meses. Sem surpresas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Essential */}
          <div className="group metric-card rounded-3xl p-8 hover:shadow-2xl transition-all duration-500 border border-border flex flex-col">
            <div className="mb-6">
              <h3 className="text-2xl font-bold">Essential</h3>
              <p className="text-muted-foreground text-sm mt-2">Para consultórios e médicos independentes.</p>
            </div>
            <div className="mb-8">
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-foreground">A partir de</span>
                <span className="text-3xl font-bold text-foreground">€149</span>
              </div>
              <p className="text-muted-foreground text-sm mt-2">/mês por profissional</p>
            </div>
            <ul className="space-y-4 mb-8 flex-grow">
              {['Agenda Inteligente', 'Fichas Clínicas Digitais', 'Faturação Básica', 'Suporte por Email', 'Até 500 pacientes ativos'].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Button asChild variant="outline" className="w-full py-6 rounded-xl group-hover:bg-primary group-hover:text-primary-foreground transition-all">
              <Link to="/contact#top">Escolher Essential</Link>
            </Button>
          </div>

          {/* Premium - Destaque */}
          <div className="group metric-card rounded-3xl p-8 border-2 border-primary bg-primary/[0.03] shadow-xl relative flex flex-col md:transform md:scale-105 transition-all duration-500">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-primary-foreground text-xs font-bold rounded-full tracking-widest uppercase">
              Mais Popular
            </div>
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-primary">Premium</h3>
              <p className="text-muted-foreground text-sm mt-2">Para clínicas em crescimento e expansão.</p>
            </div>
            <div className="mb-8">
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-foreground">A partir de</span>
                <span className="text-3xl font-bold text-foreground">€299</span>
              </div>
              <p className="text-muted-foreground text-sm mt-2">/mês por profissional</p>
            </div>
            <ul className="space-y-4 mb-8 flex-grow text-sm">
              {['Tudo do Essential', 'Portal do Paciente', 'Telemedicina Integrada', 'Gestão Financeira Avançada', 'Suporte Prioritário 24/7', 'Gestor de Conta Dedicado'].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Button asChild className="w-full py-6 rounded-xl shadow-lg shadow-primary/20">
              <Link to="/contact#top">Escolher Premium</Link>
            </Button>
          </div>

          {/* Enterprise */}
          <div className="group metric-card rounded-3xl p-8 hover:shadow-2xl transition-all duration-500 border border-border flex flex-col">
            <div className="mb-6">
              <h3 className="text-2xl font-bold">Enterprise</h3>
              <p className="text-muted-foreground text-sm mt-2">Para grupos médicos e redes de clínicas.</p>
            </div>
            <div className="mb-8">
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-foreground">Personalizado</span>
              </div>
              <p className="text-muted-foreground text-sm mt-2">Preço sob consulta para necessidades específicas</p>
            </div>
            <ul className="space-y-4 mb-8 flex-grow text-sm">
              {['Infraestrutura Dedicada', 'Integração API/HL7', 'Formação On-site', 'Gestor de Conta Exclusivo', 'SLA 99.9%', 'Customização Total'].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Button asChild variant="outline" className="w-full py-6 rounded-xl group-hover:bg-primary group-hover:text-primary-foreground transition-all">
              <Link to="/contact#top">Falar com Especialista</Link>
            </Button>
          </div>
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground text-sm">
            Todos os planos incluem: Onboarding gratuito, segurança certificada, atualizações automáticas. Sem contrato de longo prazo.
          </p>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="max-w-3xl mx-auto px-4 sm:px-6 md:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">Perguntas Frequentes</h2>
          <p className="text-muted-foreground">Esclarecemos todas as suas dúvidas sobre implementação e resultados.</p>
        </div>
        <div className="prose prose-invert max-w-none">
          <FAQ />
        </div>
      </section>

      {/* CTA Final Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8 py-20 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            <CalendarDays className="w-4 h-4" />
            Oferta Limitada
          </div>
          <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-6">
            Agende sua demonstração gratuita hoje.
            <br />
            <span className="text-primary">Receba uma análise personalizada da sua clínica.</span>
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            15 minutos que podem transformar sua eficiência operacional. Sem compromisso, sem pressão.
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4">
            <Button asChild size="lg" className="rounded-full px-8 sm:px-10 h-14 sm:h-16 text-base sm:text-lg font-semibold shadow-xl shadow-primary/25 w-full sm:w-auto">
              <Link to="/contact#top">Agendar Agora - Grátis</Link>
            </Button>
            <Button variant="outline" asChild size="lg" className="rounded-full px-8 sm:px-10 h-14 sm:h-16 text-base sm:text-lg w-full sm:w-auto">
              <Link to="/login">Experimentar Plataforma</Link>
            </Button>
          </div>
          <p className="text-muted-foreground text-sm mt-6">
            Vagas limitadas para demonstrações personalizadas esta semana.
          </p>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}

interface TestimonialItem {
  name: string;
  quote: string;
}

interface TestimonialsCarouselProps {
  items: TestimonialItem[];
}

function TestimonialsCarousel({ items }: TestimonialsCarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState([]);

  useEffect(() => {
    if (!emblaApi) return;
    setScrollSnaps(emblaApi.scrollSnapList());
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on('select', onSelect);
    onSelect();
  }, [emblaApi]);

  return (
    <div className="relative">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-8">
          {items.map((t, i) => (
            <div key={i} className="min-w-[320px] md:min-w-[420px] lg:min-w-[480px]">
              <div className="metric-card rounded-2xl p-8 h-full flex flex-col justify-center">
                <p className="text-foreground text-lg md:text-xl leading-relaxed text-center">“{t.quote}"</p>
                <p className="text-muted-foreground mt-4 text-center">— {t.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="mt-4 flex items-center justify-between">
        <Button
          type="button"
          variant="outline"
          onClick={() => emblaApi && emblaApi.scrollPrev()}
          className="flex items-center gap-2"
        >
          <ChevronLeft className="w-4 h-4" />
          Anterior
        </Button>
        <div className="flex items-center gap-2">
          {scrollSnaps.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => emblaApi && emblaApi.scrollTo(idx)}
              className={`h-2 w-2 rounded-full ${selectedIndex === idx ? 'bg-primary' : 'bg-muted'} transition-colors`}
              aria-label={`Ir para slide ${idx + 1}`}
            />
          ))}
        </div>
        <Button
          type="button"
          variant="outline"
          onClick={() => emblaApi && emblaApi.scrollNext()}
          className="flex items-center gap-2"
        >
          Próximo
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}

function FAQ() {
  const faqs = [
    {
      q: 'Como a Dr. Alena gera resultados financeiros reais?',
      a: 'Automatizando processos que consomem tempo: agendamento, faturação, lembretes. Clínicas médias recuperam 15 horas semanais de medicina pura, permitindo atender mais pacientes ou reduzir custos operacionais. ROI médio em 4 meses.',
    },
    {
      q: 'É difícil migrar do sistema atual?',
      a: 'Não. Nossa equipe gerencia a migração completa em 48 horas sem interromper sua operação. Suportamos importação de dados de qualquer sistema e garantimos treinamento prático para toda a equipe.',
    },
    {
      q: 'Como é garantida a segurança dos dados clínicos?',
      a: 'Certificações de segurança clínica, encriptação de ponta a ponta, backups automáticos e conformidade total com regulamentações de saúde. Seus dados são mais seguros conosco do que em papel.',
    },
    {
      q: 'Posso testar antes de comprar?',
      a: 'Sim. Oferecemos demonstração personalizada gratuita onde mostramos exatamente como sua clínica funcionará. Sem compromisso, sem pressão.',
    },
    {
      q: 'E se minha clínica crescer?',
      a: 'A plataforma escala automaticamente. Comece com o Essential e migre para Premium ou Enterprise conforme necessário, sem custos de migração ou perda de dados.',
    },
  ];

  return (
    <div className="space-y-3">
      {faqs.map((item, idx) => (
        <Disclosure key={idx}>
          {({ open }) => (
            <div className="rounded-xl border border-border overflow-hidden">
              <Disclosure.Button className="w-full text-left px-4 py-4 flex items-center justify-between">
                <span className="font-medium text-foreground">{item.q}</span>
                <span className="text-sm text-muted-foreground">{open ? '–' : '+'}</span>
              </Disclosure.Button>
              <Disclosure.Panel className="px-4 py-4 text-muted-foreground">
                {item.a}
              </Disclosure.Panel>
            </div>
          )}
        </Disclosure>
      ))}
    </div>
  );
}