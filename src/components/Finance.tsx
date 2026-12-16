import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  DollarSign, 
  FileText, 
  ShoppingCart, 
  LineChart,
  Plus,
  MoreHorizontal,
  Mail,
  Printer,
  CreditCard,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Filter,
  Calendar,
  CheckCircle2,
  Clock,
  AlertCircle
} from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Cell, PieChart, Pie, Legend, AreaChart, Area } from 'recharts';
import { useApp } from '@/lib/context/AppContext';
import { format, startOfMonth, endOfMonth, isWithinInterval, subMonths } from 'date-fns';

const statusStyles = {
  paid: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
  pending: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
  cancelled: 'bg-rose-500/10 text-rose-500 border-rose-500/20',
};

const Finance = () => {
  const { toast } = useToast();
  const { transactions, addTransaction } = useApp();
  const [activeTab, setActiveTab] = useState('overview');
  const [filter, setFilter] = useState('all');
  
  const [isExpenseModalOpen, setIsExpenseModalOpen] = useState(false);
  const [newTransaction, setNewTransaction] = useState({ 
    description: '', 
    category: '', 
    amount: '', 
    date: format(new Date(), 'yyyy-MM-dd'), 
    status: 'paid',
    type: 'income'
  });

  const handleSaveTransaction = async () => {
    if (!newTransaction.description || !newTransaction.amount || !newTransaction.category) {
      toast({ title: "Erro", description: "Preencha todos os campos obrigatórios.", variant: "destructive" });
      return;
    }

    await addTransaction({
      description: newTransaction.description,
      category: newTransaction.category,
      amount: parseFloat(newTransaction.amount),
      date: new Date(newTransaction.date),
      status: newTransaction.status as any,
      type: newTransaction.type as any
    });

    toast({ title: "✅ Transação Registada", description: "O fluxo de caixa foi atualizado." });
    setIsExpenseModalOpen(false);
    setNewTransaction({ description: '', category: '', amount: '', date: format(new Date(), 'yyyy-MM-dd'), status: 'paid', type: 'income' });
  };

  const totals = useMemo(() => {
    const income = transactions.filter(t => t.type === 'income').reduce((acc, t) => acc + t.amount, 0);
    const expenses = transactions.filter(t => t.type === 'expense').reduce((acc, t) => acc + t.amount, 0);
    const pending = transactions.filter(t => t.status === 'pending').reduce((acc, t) => acc + t.amount, 0);
    return { income, expenses, profit: income - expenses, pending };
  }, [transactions]);

  const tabs = [
    { id: 'overview', label: 'Dashboard', icon: LineChart },
    { id: 'invoices', label: 'Receitas', icon: FileText },
    { id: 'expenses', label: 'Despesas', icon: ShoppingCart },
  ];

  const KpiCard = ({ title, value, change, isNegative = false, icon: Icon }) => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card/40 backdrop-blur-xl border border-border/40 rounded-[2.5rem] p-8 group hover:border-primary/20 transition-all duration-500 ring-1 ring-primary/5"
    >
      <div className="flex justify-between items-start mb-4">
        <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
          <Icon className="w-6 h-6 text-primary" />
        </div>
        {change && (
          <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-[11px] font-bold ${isNegative ? 'bg-rose-500/10 text-rose-500' : 'bg-emerald-500/10 text-emerald-500'}`}>
            {isNegative ? <ArrowDownRight className="w-3 h-3" /> : <ArrowUpRight className="w-3 h-3" />}
            {change}
          </div>
        )}
      </div>
      <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground mb-1">{title}</h3>
      <p className="text-3xl font-extrabold text-foreground font-montserrat tracking-tighter">{value}</p>
    </motion.div>
  );

  const OverviewTabContent = () => {
    const chartData = useMemo(() => {
      const months = [];
      for (let i = 5; i >= 0; i--) {
        const d = subMonths(new Date(), i);
        const name = format(d, 'MMM');
        const start = startOfMonth(d);
        const end = endOfMonth(d);
        
        const income = transactions
          .filter(t => t.type === 'income' && isWithinInterval(t.date, { start, end }))
          .reduce((acc, t) => acc + t.amount, 0);
          
        const expense = transactions
          .filter(t => t.type === 'expense' && isWithinInterval(t.date, { start, end }))
          .reduce((acc, t) => acc + t.amount, 0);
          
        months.push({ name, Receita: income, Despesa: expense });
      }
      return months;
    }, [transactions]);
    
    return (
      <div className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <KpiCard title="Receita Bruta" value={`€${totals.income.toLocaleString()}`} change="+12%" icon={TrendingUp} />
          <KpiCard title="Lucro Líquido" value={`€${totals.profit.toLocaleString()}`} change="+8%" icon={DollarSign} />
          <KpiCard title="Faturação Pendente" value={`€${totals.pending.toLocaleString()}`} isNegative icon={Clock} />
        </div>
        
        <div className="grid grid-cols-1 gap-6">
          <div className="bg-card/40 backdrop-blur-xl border border-border/40 rounded-[2.5rem] p-8 ring-1 ring-primary/5">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-xl font-extrabold font-montserrat text-foreground">Fluxo de Caixa</h3>
                <p className="text-sm text-muted-foreground">Comparativo mensal entre receitas e despesas.</p>
              </div>
              <div className="flex gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-primary" />
                  <span className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">Receita</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-primary/30" />
                  <span className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">Despesa</span>
                </div>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={350}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsla(var(--border), 0.1)" />
                <XAxis dataKey="name" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10, fontWeight: 700 }} axisLine={false} tickLine={false} />
                <YAxis tickFormatter={(value) => `€${value >= 1000 ? (value/1000).toFixed(1) + 'k' : value}`} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10, fontWeight: 700 }} axisLine={false} tickLine={false} />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '1rem', color: 'hsl(var(--foreground))' }}
                  itemStyle={{ fontWeight: 700 }}
                />
                <Area type="monotone" dataKey="Receita" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorRev)" strokeWidth={4} />
                <Area type="monotone" dataKey="Despesa" stroke="hsl(var(--primary) / 0.3)" fillOpacity={0} strokeWidth={2} strokeDasharray="5 5" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    );
  };

  const TransactionList = ({ type }: { type: 'income' | 'expense' }) => {
    const filtered = transactions.filter(t => t.type === type && (filter === 'all' || t.status === filter));

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between mb-2">
           <div className="bg-secondary/20 p-1 rounded-full flex gap-1">
              {['all', 'paid', 'pending', 'cancelled'].map((f) => (
                <Button 
                  key={f}
                  variant={filter === f ? 'secondary' : 'ghost'} 
                  size="sm"
                  onClick={() => setFilter(f)}
                  className={`rounded-full px-6 text-[11px] font-bold uppercase tracking-widest ${filter === f ? 'bg-primary/20 text-primary hover:bg-primary/30' : 'text-muted-foreground'}`}
                >
                  {f === 'all' ? 'Todas' : f === 'paid' ? 'Pagas' : f === 'pending' ? 'Pendentes' : 'Canceladas'}
                </Button>
              ))}
          </div>
          <Button onClick={() => {
            setNewTransaction(prev => ({ ...prev, type }));
            setIsExpenseModalOpen(true);
          }} className="rounded-full px-8 h-12 shadow-xl shadow-primary/20">
            <Plus className="w-4 h-4 mr-2" />
            Nova {type === 'income' ? 'Receita' : 'Despesa'}
          </Button>
        </div>

        <div className="bg-card/20 backdrop-blur-xl border border-border/40 rounded-[2.5rem] overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-border/40 bg-white/5">
                <th className="p-6 text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground">Descrição / Categoria</th>
                <th className="p-6 text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground">Valor</th>
                <th className="p-6 text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground">Data</th>
                <th className="p-6 text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground text-center">Estado</th>
                <th className="p-6 text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground text-right">Ações</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence mode="popLayout">
                {filtered.map((t, index) => (
                  <motion.tr 
                    key={t.id} 
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.05 }}
                    className="border-b border-border/20 last:border-0 hover:bg-white/5 transition-colors group"
                  >
                    <td className="p-6">
                      <div>
                        <p className="font-bold text-foreground font-montserrat">{t.description}</p>
                        <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">{t.category}</p>
                      </div>
                    </td>
                    <td className="p-6">
                      <p className="text-lg font-extrabold text-foreground font-montserrat">€{t.amount.toFixed(2)}</p>
                    </td>
                    <td className="p-6">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground font-medium">
                        <Calendar className="w-3 h-3 text-primary/60" />
                        {format(t.date, 'dd/MM/yyyy')}
                      </div>
                    </td>
                    <td className="p-6 text-center">
                      <span className={`px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest rounded-full border ${statusStyles[t.status]}`}>
                        {t.status === 'paid' ? 'Liquidado' : t.status === 'pending' ? 'Pendente' : 'Cancelado'}
                      </span>
                    </td>
                    <td className="p-6 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="rounded-full hover:bg-primary/10">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="rounded-2xl p-2 border-primary/10">
                          <DropdownMenuItem className="rounded-xl p-3 gap-3">
                            <Printer className="w-4 h-4 text-primary" />
                            <span className="font-bold text-xs uppercase tracking-widest">Recibo</span>
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-10 pb-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-6"
      >
        <div>
          <h1 className="text-4xl font-extrabold tracking-[-0.05em] font-montserrat text-foreground">Gestão Financeira</h1>
          <p className="text-muted-foreground mt-2 text-lg font-medium">Controlo analítico de fluxo de caixa e rentabilidade.</p>
        </div>
        
        <div className="bg-card/30 backdrop-blur-md border border-border/50 rounded-full p-1.5 flex gap-1 self-start max-w-full overflow-x-auto no-scrollbar">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center shrink-0 space-x-2 px-4 sm:px-6 py-2.5 rounded-full text-[11px] font-bold uppercase tracking-widest transition-all duration-300 ${activeTab === tab.id ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20 scale-[1.02]' : 'text-muted-foreground hover:text-foreground hover:bg-white/5'}`}
            >
              <tab.icon className={`w-3.5 h-3.5 ${activeTab === tab.id ? 'text-primary-foreground' : 'text-primary/60'}`} />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </motion.div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, scale: 0.98, filter: 'blur(10px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          exit={{ opacity: 0, scale: 0.98, filter: 'blur(10px)' }}
          transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
        >
          {activeTab === 'overview' && <OverviewTabContent />}
          {activeTab === 'invoices' && <TransactionList type="income" />}
          {activeTab === 'expenses' && <TransactionList type="expense" />}
        </motion.div>
      </AnimatePresence>

      <Dialog open={isExpenseModalOpen} onOpenChange={setIsExpenseModalOpen}>
        <DialogContent className="rounded-[2.5rem] border-primary/10 p-10">
          <DialogHeader>
            <DialogTitle className="text-2xl font-extrabold font-montserrat">Nova Transação</DialogTitle>
            <DialogDescription>Registo de {newTransaction.type === 'income' ? 'receita' : 'custo operacionale'}.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-6 py-4">
            <div className="space-y-2">
              <Label className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground ml-4">Descrição</Label>
              <Input value={newTransaction.description} onChange={(e) => setNewTransaction(prev => ({ ...prev, description: e.target.value }))} className="rounded-full h-12 bg-secondary/30" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground ml-4">Categoria</Label>
                <Input value={newTransaction.category} onChange={(e) => setNewTransaction(prev => ({ ...prev, category: e.target.value }))} className="rounded-full h-12 bg-secondary/30" />
              </div>
              <div className="space-y-2">
                <Label className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground ml-4">Valor (€)</Label>
                <Input type="number" value={newTransaction.amount} onChange={(e) => setNewTransaction(prev => ({ ...prev, amount: e.target.value }))} className="rounded-full h-12 bg-secondary/30" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground ml-4">Data</Label>
                <Input type="date" value={newTransaction.date} onChange={(e) => setNewTransaction(prev => ({ ...prev, date: e.target.value }))} className="rounded-full h-12 bg-secondary/30" />
              </div>
              <div className="space-y-2">
                <Label className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground ml-4">Estado</Label>
                <Select value={newTransaction.status} onValueChange={(v) => setNewTransaction(prev => ({ ...prev, status: v }))}>
                  <SelectTrigger className="rounded-full h-12 bg-secondary/30">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="rounded-2xl border-primary/10">
                    <SelectItem value="paid">Liquidado</SelectItem>
                    <SelectItem value="pending">Pendente</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="ghost" className="rounded-full px-6" onClick={() => setIsExpenseModalOpen(false)}>Cancelar</Button>
            <Button onClick={handleSaveTransaction} className="rounded-full px-10 shadow-lg shadow-primary/20 font-bold">Salvar Registo</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Finance;