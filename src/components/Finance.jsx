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
  CreditCard
} from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from '@/components/ui/dialog';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Cell, PieChart, Pie, Legend } from 'recharts';


const initialInvoices = [
  { id: 'FAT-2025-09-101', client: 'Juliana Costa', amount: 1200, issueDate: '2025-09-14', dueDate: '2025-09-29', status: 'Paga' },
  { id: 'FAT-2025-08-123', client: 'Ana Carolina', amount: 800, issueDate: '2025-08-10', dueDate: '2025-09-10', status: 'Atrasada' },
  { id: 'FAT-2025-09-102', client: 'Mariana Santos', amount: 450, issueDate: '2025-09-15', dueDate: '2025-09-30', status: 'Pendente' },
  { id: 'FAT-2025-09-103', client: 'Beatriz Almeida', amount: 950, issueDate: '2025-09-16', dueDate: '2025-10-01', status: 'Pendente' },
  { id: 'FAT-2025-08-115', client: 'Fernanda Lima', amount: 600, issueDate: '2025-08-20', dueDate: '2025-09-05', status: 'Atrasada' },
];

const statusStyles = {
  Paga: 'bg-success/10 text-success', // Usando a nova cor semântica
  Pendente: 'bg-warning/10 text-warning', // Usando a nova cor semântica
  Atrasada: 'bg-destructive/10 text-destructive', // Usando a nova cor semântica
};

const Finance = ({ setActiveSection }) => {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('overview');
  const [invoices, setInvoices] = useState(initialInvoices);
  const [filter, setFilter] = useState('all');
  // Expenses state
  const storedExpenses = (() => {
    try {
      const raw = localStorage.getItem('crmExpenses');
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  })();
  const initialExpenses = [
    { id: 'EXP-001', description: 'Aluguer da clínica', category: 'Aluguer', amount: 1200, date: '2025-09-01', status: 'Pago' },
    { id: 'EXP-002', description: 'Salários equipa', category: 'Salários', amount: 15000, date: '2025-09-05', status: 'Pago' },
    { id: 'EXP-003', description: 'Marketing social media', category: 'Marketing', amount: 800, date: '2025-09-08', status: 'Pendente' },
    { id: 'EXP-004', description: 'Material descartável', category: 'Material', amount: 450, date: '2025-09-12', status: 'Pago' },
    { id: 'EXP-005', description: 'Serviços de limpeza', category: 'Serviços', amount: 300, date: '2025-09-20', status: 'Pendente' },
  ];
  const [expenses, setExpenses] = useState(storedExpenses || initialExpenses);
  const [expenseFilterStatus, setExpenseFilterStatus] = useState('all');
  const [expenseFilterCategory, setExpenseFilterCategory] = useState('all');
  const [isExpenseModalOpen, setIsExpenseModalOpen] = useState(false);
  const [newExpense, setNewExpense] = useState({ description: '', category: '', amount: '', date: '', status: 'Pendente' });
  
  const handleStripePayment = () => {
    toast({
      title: "Integração com Stripe 💳",
      description: "Esta ação levaria ao checkout do Stripe. Podemos implementar isto com a sua chave de API!",
    });
  };

  const handleFeatureClick = (message) => {
    toast({
      title: "🚧 Funcionalidade em desenvolvimento",
      description: message || "Esta funcionalidade será implementada em breve.",
    });
  };

  const filteredInvoices = invoices.filter(invoice => {
    if (filter === 'all') return true;
    return invoice.status.toLowerCase() === filter;
  });

  const tabs = [
    { id: 'overview', label: 'Visão Geral', icon: DollarSign },
    { id: 'invoices', label: 'Faturas', icon: FileText },
    { id: 'expenses', label: 'Despesas', icon: ShoppingCart },
    { id: 'reports', label: 'Relatórios', icon: LineChart },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewTabContent />;
      case 'invoices':
        return <InvoicesTabContent />;
      case 'expenses':
        return <ExpensesTabContent />;
      case 'reports':
        return <ReportsTabContent />;
      default:
        return null;
    }
  };

  const OverviewTabContent = () => {
    const revenueData = [
      { name: 'Jan', Receita: 40000 }, { name: 'Fev', Receita: 30000 },
      { name: 'Mar', Receita: 50000 }, { name: 'Abr', Receita: 48000 },
      { name: 'Mai', Receita: 60000 }, { name: 'Jun', Receita: 55000 },
    ];
    const expensesData = [
        { name: 'Salários', value: 15000, fill: 'hsl(var(--primary))' }, // Usando a nova cor semântica
        { name: 'Aluguer', value: 8000, fill: 'hsl(var(--info))' }, // Usando a nova cor semântica
        { name: 'Marketing', value: 5000, fill: 'hsl(var(--warning))' }, // Usando a nova cor semântica
        { name: 'Material', value: 12000, fill: 'hsl(var(--success))' }, // Usando a nova cor semântica
    ];
    return (
        <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <KpiCard title="Receita Bruta (Mês)" value="€45.280" change="+18%" />
                <KpiCard title="Lucro Líquido (Mês)" value="€15.280" change="+12%" />
                <KpiCard title="Faturas Atrasadas" value="€1.400" change="+5%" isNegative />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ChartCard title="Evolução da Receita (Últimos 6 meses)">
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={revenueData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" /> {/* Usando a nova cor semântica */}
                            <XAxis dataKey="name" tick={{ fill: 'hsl(var(--muted-foreground))' }} axisLine={false} tickLine={false} /> {/* Usando a nova cor semântica */}
                            <YAxis tickFormatter={(value) => `€${value/1000}k`} tick={{ fill: 'hsl(var(--muted-foreground))' }} axisLine={false} tickLine={false} /> {/* Usando a nova cor semântica */}
                            <RechartsTooltip cursor={{ fill: 'rgba(var(--primary), 0.1)' }} />
                            <Bar dataKey="Receita" fill="var(--primary)" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </ChartCard>
                <ChartCard title="Distribuição de Despesas (Mês)">
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie data={expensesData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={120} labelLine={false} label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} />
                            <RechartsTooltip />
                        </PieChart>
                    </ResponsiveContainer>
                </ChartCard>
            </div>
        </div>
    );
  };
  
  const InvoicesTabContent = () => (
    <div className="metric-card rounded-2xl p-6">
        <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-2">
                <Button variant={filter === 'all' ? 'secondary' : 'ghost'} onClick={() => setFilter('all')}>Todas</Button>
                <Button variant={filter === 'pendente' ? 'secondary' : 'ghost'} onClick={() => setFilter('pendente')}>Pendentes</Button>
                <Button variant={filter === 'paga' ? 'secondary' : 'ghost'} onClick={() => setFilter('paga')}>Pagas</Button>
                <Button variant={filter === 'atrasada' ? 'secondary' : 'ghost'} onClick={() => setFilter('atrasada')}>Atrasadas</Button>
            </div>
            <Button onClick={() => handleFeatureClick('A criação de novas faturas estará disponível em breve.')}>
                <Plus className="w-4 h-4 mr-2" />
                Nova Fatura
            </Button>
        </div>
        <div className="overflow-x-auto">
            <table className="w-full text-left">
                <thead>
                    <tr className="border-b">
                        <th className="p-4 font-semibold">Cliente</th>
                        <th className="p-4 font-semibold">Fatura nº</th>
                        <th className="p-4 font-semibold">Valor</th>
                        <th className="p-4 font-semibold">Vencimento</th>
                        <th className="p-4 font-semibold text-center">Estado</th>
                        <th className="p-4 font-semibold text-right">Ações</th>
                    </tr>
                </thead>
                <tbody>
                    <AnimatePresence>
                    {filteredInvoices.map((invoice, index) => (
                        <motion.tr 
                            key={invoice.id} 
                            className="border-b last:border-0"
                            layout
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ delay: index * 0.05 }}
                        >
                            <td className="p-4 font-medium">{invoice.client}</td>
                            <td className="p-4 text-muted-foreground">{invoice.id}</td>
                            <td className="p-4 font-semibold">€{invoice.amount.toFixed(2)}</td>
                            <td className="p-4 text-muted-foreground">{invoice.dueDate}</td>
                            <td className="p-4 text-center">
                                <span className={`px-3 py-1 text-xs font-medium rounded-full ${statusStyles[invoice.status]}`}>{invoice.status}</span>
                            </td>
                            <td className="p-4 text-right">
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" size="icon" className="h-8 w-8">
                                            <MoreHorizontal className="w-4 h-4" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end">
                                        <DropdownMenuItem onClick={handleStripePayment}>
                                            <CreditCard className="w-4 h-4 mr-2" />
                                            Pagar com Stripe
                                        </DropdownMenuItem>
                                        <DropdownMenuItem onClick={() => handleFeatureClick()}>
                                            <Mail className="w-4 h-4 mr-2" />
                                            Enviar por Email
                                        </DropdownMenuItem>
                                        <DropdownMenuItem onClick={() => handleFeatureClick()}>
                                            <Printer className="w-4 h-4 mr-2" />
                                            Imprimir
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

  const PlaceholderTabContent = ({ tab }) => (
    <div className="flex flex-col items-center justify-center h-full text-center metric-card rounded-2xl p-10">
      <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6">
        <tab.icon className="w-10 h-10 text-primary" />
      </div>
      <h3 className="text-2xl font-bold text-foreground">Módulo de {tab.label}</h3>
      <p className="text-muted-foreground mt-2 max-w-md">
        Esta secção está em construção. Em breve, poderá gerir as {tab.label.toLowerCase()} da sua clínica e aceder a relatórios detalhados aqui.
      </p>
      <Button className="mt-6" onClick={() => handleFeatureClick(`O módulo de ${tab.label} está a ser preparado.`)}>
        Saber mais
      </Button>
    </div>
  );

  const KpiCard = ({ title, value, change, isNegative = false }) => (
    <div className="metric-card rounded-2xl p-6">
        <h3 className="text-muted-foreground text-sm font-medium">{title}</h3>
        <div className="flex items-baseline justify-between mt-2">
            <p className="text-3xl font-bold text-foreground">{value}</p>
            <span className={`text-sm font-semibold ${isNegative ? 'text-destructive' : 'text-success'}`}>{change}</span>
        </div>
    </div>
  );

  const ChartCard = ({ title, children }) => (
    <div className="metric-card rounded-2xl p-6">
        <h3 className="text-lg font-bold text-foreground mb-4">{title}</h3>
        {children}
    </div>
  );

  const saveExpenses = (next) => {
    setExpenses(next);
    try {
      localStorage.setItem('crmExpenses', JSON.stringify(next));
    } catch (e) {}
  };

  const addExpense = () => {
    if (!newExpense.description || !newExpense.category || !newExpense.amount || !newExpense.date) {
      toast({ title: 'Preencha todos os campos', description: 'Descrição, categoria, valor e data são obrigatórios.' });
      return;
    }
    const amountNum = Number(newExpense.amount);
    if (isNaN(amountNum) || amountNum <= 0) {
      toast({ title: 'Valor inválido', description: 'Introduza um valor numérico positivo.' });
      return;
    }
    const created = { id: `EXP-${Date.now()}`, description: newExpense.description, category: newExpense.category, amount: amountNum, date: newExpense.date, status: newExpense.status };
    const next = [created, ...expenses];
    saveExpenses(next);
    setIsExpenseModalOpen(false);
    setNewExpense({ description: '', category: '', amount: '', date: '', status: 'Pendente' });
    toast({ title: 'Despesa adicionada', description: 'A despesa foi registada com sucesso.' });
  };

  const deleteExpense = (id) => {
    const next = expenses.filter(e => e.id !== id);
    saveExpenses(next);
    toast({ title: 'Despesa removida' });
  };

  const markExpensePaid = (id) => {
    const next = expenses.map(e => e.id === id ? { ...e, status: 'Pago' } : e);
    saveExpenses(next);
    toast({ title: 'Despesa marcada como paga' });
  };

  const categories = useMemo(() => {
    return ['Aluguer', 'Salários', 'Marketing', 'Material', 'Serviços', 'Outros', ...new Set(expenses.map(e => e.category))]
      .filter((v, i, arr) => arr.indexOf(v) === i);
  }, [expenses]);

  const filteredExpenses = useMemo(() => {
    return expenses.filter(e => {
      const statusOk = expenseFilterStatus === 'all' || e.status.toLowerCase() === expenseFilterStatus;
      const categoryOk = expenseFilterCategory === 'all' || e.category === expenseFilterCategory;
      return statusOk && categoryOk;
    });
  }, [expenses, expenseFilterStatus, expenseFilterCategory]);

  const totalExpenses = filteredExpenses.reduce((sum, e) => sum + e.amount, 0);
  const totalPaid = filteredExpenses.filter(e => e.status === 'Pago').reduce((sum, e) => sum + e.amount, 0);
  const totalPending = filteredExpenses.filter(e => e.status !== 'Pago').reduce((sum, e) => sum + e.amount, 0);

  const ExpensesTabContent = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <KpiCard title="Total de Despesas" value={new Intl.NumberFormat('pt-PT', { style: 'currency', currency: 'EUR' }).format(totalExpenses)} change="" />
        <KpiCard title="Pagas" value={new Intl.NumberFormat('pt-PT', { style: 'currency', currency: 'EUR' }).format(totalPaid)} change="" />
        <KpiCard title="Pendentes" value={new Intl.NumberFormat('pt-PT', { style: 'currency', currency: 'EUR' }).format(totalPending)} change="" isNegative />
      </div>

      <div className="metric-card rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex flex-wrap items-center gap-2">
            <select value={expenseFilterStatus} onChange={(e) => setExpenseFilterStatus(e.target.value)} className="px-3 py-2 bg-input rounded-lg">
              <option value="all">Todas</option>
              <option value="pago">Pagas</option>
              <option value="pendente">Pendentes</option>
            </select>
            <select value={expenseFilterCategory} onChange={(e) => setExpenseFilterCategory(e.target.value)} className="px-3 py-2 bg-input rounded-lg">
              <option value="all">Todas as categorias</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          <Dialog open={isExpenseModalOpen} onOpenChange={setIsExpenseModalOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Nova Despesa
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Adicionar Despesa</DialogTitle>
                <DialogDescription>Registe uma nova despesa da clínica.</DialogDescription>
              </DialogHeader>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Descrição</label>
                  <input type="text" value={newExpense.description} onChange={(e) => setNewExpense(prev => ({ ...prev, description: e.target.value }))} className="w-full mt-1 p-2 bg-input rounded-md" />
                </div>
                <div>
                  <label className="text-sm font-medium">Categoria</label>
                  <select value={newExpense.category} onChange={(e) => setNewExpense(prev => ({ ...prev, category: e.target.value }))} className="w-full mt-1 p-2 bg-input rounded-md">
                    <option value="">Selecione...</option>
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium">Valor (€)</label>
                  <input type="number" min="0" step="0.01" value={newExpense.amount} onChange={(e) => setNewExpense(prev => ({ ...prev, amount: e.target.value }))} className="w-full mt-1 p-2 bg-input rounded-md" />
                </div>
                <div>
                  <label className="text-sm font-medium">Data</label>
                  <input type="date" value={newExpense.date} onChange={(e) => setNewExpense(prev => ({ ...prev, date: e.target.value }))} className="w-full mt-1 p-2 bg-input rounded-md" />
                </div>
                <div className="md:col-span-2">
                  <label className="text-sm font-medium">Estado</label>
                  <select value={newExpense.status} onChange={(e) => setNewExpense(prev => ({ ...prev, status: e.target.value }))} className="w-full mt-1 p-2 bg-input rounded-md">
                    <option value="Pendente">Pendente</option>
                    <option value="Pago">Pago</option>
                  </select>
                </div>
              </div>
              <DialogFooter>
                <Button variant="ghost" onClick={() => setIsExpenseModalOpen(false)}>Cancelar</Button>
                <Button onClick={addExpense}>Guardar</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b">
                <th className="p-4 font-semibold">Descrição</th>
                <th className="p-4 font-semibold">Categoria</th>
                <th className="p-4 font-semibold">Valor</th>
                <th className="p-4 font-semibold">Data</th>
                <th className="p-4 font-semibold text-center">Estado</th>
                <th className="p-4 font-semibold text-right">Ações</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {filteredExpenses.map((exp, index) => (
                  <motion.tr
                    key={exp.id}
                    className="border-b last:border-0"
                    layout
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <td className="p-4 font-medium">{exp.description}</td>
                    <td className="p-4 text-muted-foreground">{exp.category}</td>
                    <td className="p-4 font-semibold">€{exp.amount.toFixed(2)}</td>
                    <td className="p-4 text-muted-foreground">{exp.date}</td>
                    <td className="p-4 text-center">
                      <span className={`px-3 py-1 text-xs font-medium rounded-full ${exp.status === 'Pago' ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'}`}>{exp.status}</span>
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex justify-end gap-2">
                        {exp.status !== 'Pago' && (
                          <Button variant="secondary" size="sm" onClick={() => markExpensePaid(exp.id)}>Marcar Pago</Button>
                        )}
                        <Button variant="ghost" size="sm" onClick={() => deleteExpense(exp.id)}>Apagar</Button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const ExpensesByMonth = useMemo(() => {
    const map = new Map();
    expenses.forEach(e => {
      const key = e.date?.slice(0,7) || 'Sem data';
      map.set(key, (map.get(key) || 0) + e.amount);
    });
    // Sort by month
    return Array.from(map.entries()).sort(([a],[b]) => a.localeCompare(b)).map(([name, total]) => ({ name, Total: total }));
  }, [expenses]);

  const ExpensesByCategory = useMemo(() => {
    const map = new Map();
    expenses.forEach(e => {
      const key = e.category || 'Outros';
      map.set(key, (map.get(key) || 0) + e.amount);
    });
    return Array.from(map.entries()).map(([name, value]) => ({ name, value }));
  }, [expenses]);

  const ReportsTabContent = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Despesas por Mês">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={ExpensesByMonth}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
              <XAxis dataKey="name" tick={{ fill: 'hsl(var(--muted-foreground))' }} axisLine={false} tickLine={false} />
              <YAxis tickFormatter={(value) => `€${(value/1000).toFixed(1)}k`} tick={{ fill: 'hsl(var(--muted-foreground))' }} axisLine={false} tickLine={false} />
              <RechartsTooltip cursor={{ fill: 'rgba(var(--primary), 0.1)' }} />
              <Bar dataKey="Total" fill="var(--primary)" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard title="Distribuição de Despesas por Categoria">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={ExpensesByCategory} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={120} labelLine={false} label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} />
              <RechartsTooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold gradient-text">Módulo Financeiro</h1>
        <p className="text-muted-foreground mt-1">Controle as finanças da sua clínica de forma centralizada.</p>
      </motion.div>

      <div className="flex items-center space-x-2 border-b">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center space-x-2 px-4 py-3 font-medium transition-all ${activeTab === tab.id ? 'text-primary border-b-2 border-primary' : 'text-muted-foreground hover:text-foreground'}`}
          >
            <tab.icon className="w-5 h-5" />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.2 }}
        >
          {renderTabContent()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default Finance;