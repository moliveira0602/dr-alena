import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Search, Plus, UserPlus, FileText, Settings, LogOut, DollarSign, Command, Bell, Sparkles, Menu } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose, DialogDescription } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { format } from 'date-fns';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { useApp } from '@/lib/context/AppContext';

interface DialogProps {
  children: React.ReactNode;
}

const QuickScheduleDialog: React.FC<DialogProps> = ({ children }) => {
    const { addAppointment } = useApp();
    const { toast } = useToast();
    const [client, setClient] = useState('');
    const [type, setType] = useState('');
    const [date, setDate] = useState(format(new Date(), 'yyyy-MM-dd'));
    const [time, setTime] = useState('09:00');
    const [isOpen, setIsOpen] = useState(false);

    const handleSave = () => {
      if(!client || !type || !date || !time) {
        toast({ title: "Erro", description: "Preencha todos os campos.", variant: "destructive" });
        return;
      }
      const [year, month, day] = date.split('-').map(Number);
      const [hour, minute] = time.split(':').map(Number);

      const newAppointment = {
        id: `app-${Date.now()}`,
        date: new Date(year, month - 1, day, hour, minute),
        client,
        type,
        status: 'Agendado'
      };
      addAppointment(newAppointment);
      toast({ title: "Agendamento Realizado", description: `${client} agendado para ${format(newAppointment.date, "dd/MM 'às' HH:mm")}.` });
      setIsOpen(false);
      setClient('');
      setType('');
    }

    return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="rounded-[3rem] border-primary/10 p-10 max-w-[480px]">
        <DialogHeader>
          <DialogTitle className="text-2xl font-extrabold font-montserrat tracking-tight">Agendamento Rápido</DialogTitle>
          <DialogDescription>Reserve um horário na agenda em segundos.</DialogDescription>
        </DialogHeader>
        <div className="space-y-6 py-6">
          <div className="space-y-2">
            <Label className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground ml-4">Paciente</Label>
            <Input value={client} onChange={(e) => setClient(e.target.value)} placeholder="Nome completo" className="rounded-full h-12 bg-secondary/30" />
          </div>
          <div className="space-y-2">
            <Label className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground ml-4">Procedimento</Label>
            <Select onValueChange={setType} value={type}>
              <SelectTrigger className="rounded-full h-12 bg-secondary/30">
                 <SelectValue placeholder="Selecione o tipo" />
              </SelectTrigger>
              <SelectContent className="rounded-2xl border-primary/10">
                <SelectItem value="Avaliação">Avaliação Estética</SelectItem>
                <SelectItem value="Procedimento">Procedimento Clínico</SelectItem>
                <SelectItem value="Retorno">Consulta de Retorno</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground ml-4">Data</Label>
              <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="rounded-full h-12 bg-secondary/30" />
            </div>
            <div className="space-y-2">
              <Label className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground ml-4">Hora</Label>
              <Input type="time" value={time} onChange={(e) => setTime(e.target.value)} className="rounded-full h-12 bg-secondary/30" />
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button variant="ghost" onClick={() => setIsOpen(false)} className="rounded-full px-6">Cancelar</Button>
          <Button onClick={handleSave} className="rounded-full px-10 shadow-lg shadow-primary/10 font-bold">Confirmar Horário</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
    );
};

const RegisterConsultationDialog: React.FC<DialogProps> = ({ children }) => {
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);
  const [client, setClient] = useState('');
  const [treatment, setTreatment] = useState('');
  const [amount, setAmount] = useState('');
  const [paymentStatus, setPaymentStatus] = useState('');

  const handleSave = () => {
    if (!client || !treatment || !amount || !paymentStatus) {
      toast({ title: "Atenção", description: "Campos obrigatórios em falta.", variant: "destructive" });
      return;
    }
    toast({ title: "✅ Registo Concluído", description: `Consulta para ${client} processada com sucesso.` });
    setIsOpen(false);
    setClient('');
    setTreatment('');
    setAmount('');
    setPaymentStatus('');
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="rounded-[3rem] border-primary/10 p-10 max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="text-2xl font-extrabold font-montserrat tracking-tight">Registar Consulta</DialogTitle>
          <DialogDescription>Lance os dados do procedimento e pagamento.</DialogDescription>
        </DialogHeader>
        <div className="space-y-6 py-6">
          <div className="space-y-2">
            <Label className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground ml-4">Paciente</Label>
            <Input value={client} onChange={(e) => setClient(e.target.value)} placeholder="Nome do paciente" className="rounded-full h-12 bg-secondary/30" />
          </div>
          <div className="space-y-2">
            <Label className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground ml-4">Procedimento Realizado</Label>
            <Input value={treatment} onChange={(e) => setTreatment(e.target.value)} placeholder="Ex: Preenchimento Labial" className="rounded-full h-12 bg-secondary/30" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground ml-4">Valor Bruto (€)</Label>
              <div className="relative">
                <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-primary" />
                <Input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="0.00" className="pl-10 rounded-full h-12 bg-secondary/30 font-bold" />
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground ml-4">Estado Financeiro</Label>
              <Select onValueChange={setPaymentStatus} value={paymentStatus}>
                <SelectTrigger className="rounded-full h-12 bg-secondary/30">
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent className="rounded-2xl border-primary/10">
                  <SelectItem value="pago">Liquidado</SelectItem>
                  <SelectItem value="pendente">Pendente</SelectItem>
                  <SelectItem value="parcial">Liquidado Parcial</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button variant="ghost" onClick={() => setIsOpen(false)} className="rounded-full px-6">Cancelar</Button>
          <Button onClick={handleSave} className="rounded-full px-10 shadow-lg shadow-primary/10 font-bold">Finalizar Registo</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

const Header: React.FC<{ onOpenMenu: () => void }> = ({ onOpenMenu }) => {
  const { user, logout } = useApp();
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleFeatureClick = () => {
    toast({ title: "Em Desenvolvimento", description: "Esta funcionalidade está a ser preparada para o próximo ciclo." });
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const addClient = () => {
    navigate('/clients');
    setTimeout(() => {
      window.dispatchEvent(new CustomEvent('openAddClientModal'));
    }, 100);
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="sticky top-0 z-40 bg-background/40 backdrop-blur-3xl border-b border-border px-4 sm:px-8 h-16 lg:h-24 shrink-0 flex items-center"
    >
      <div className="max-w-[1440px] mx-auto w-full flex items-center justify-between gap-3 xl:gap-10">
        <button type="button" onClick={onOpenMenu} aria-label="Abrir menu" className="lg:hidden -ml-2 p-2 text-foreground">
          <Menu className="w-6 h-6" />
        </button>
        <div className="hidden md:block flex-1 min-w-0 max-w-xl group">
          <div className="relative">
            <Search className="absolute left-5 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4 group-focus-within:text-primary transition-colors" />
            <input
              type="text"
              placeholder="Pesquisar paciente, stock ou financeiro..."
              aria-label="Pesquisar"
              onClick={handleFeatureClick}
              readOnly
              className="w-full pl-12 pr-12 py-3 bg-secondary/30 border border-white/5 rounded-full focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-muted-foreground/50 text-sm font-medium"
            />
            <div className="absolute right-4 top-1/2 transform -translate-y-1/2 flex items-center gap-1.5 px-2 py-1 bg-white/5 rounded-lg border border-white/5 text-[11px] font-bold text-muted-foreground">
              <Command className="w-2.5 h-2.5" />
              <span>K</span>
            </div>
          </div>
        </div>

        <div className="ml-auto flex items-center gap-2 sm:gap-4">
          <div className="hidden xl:flex items-center gap-2 p-1.5 bg-white/5 border border-white/5 rounded-full">
            <QuickScheduleDialog>
               <Button variant="ghost" size="sm" className="rounded-full px-5 h-9 font-bold text-[11px] uppercase tracking-widest gap-2 text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all">
                 <Plus className="w-3.5 h-3.5" />
                 Agenda
               </Button>
            </QuickScheduleDialog>
            <Button variant="ghost" size="sm" onClick={addClient} className="rounded-full px-5 h-9 font-bold text-[11px] uppercase tracking-widest gap-2 text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all">
              <UserPlus className="w-3.5 h-3.5" />
              Paciente
            </Button>
          </div>

          <RegisterConsultationDialog>
             <Button size="sm" className="whitespace-nowrap rounded-full px-4 sm:px-6 h-11 lg:h-12 font-bold text-xs shadow-xl shadow-primary/20 gap-2">
               <Sparkles className="w-4 h-4" />
               Registar Consulta
             </Button>
          </RegisterConsultationDialog>

          <div className="hidden sm:block w-px h-8 bg-border mx-2" />

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <motion.button 
                whileHover={{ scale: 1.05 }} 
                whileTap={{ scale: 0.95 }}
                aria-label="Conta"
                className="flex shrink-0 items-center gap-3 p-1 xl:pr-4 rounded-full bg-white/5 border border-white/5 hover:border-primary/20 transition-all"
              >
                <Avatar className="h-10 w-10 border-2 border-primary/20">
                  <AvatarImage src={user?.avatar} alt={user?.name} />
                  <AvatarFallback>{user?.name?.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="hidden xl:block text-left">
                  <p className="text-xs font-extrabold font-montserrat text-foreground leading-none">{user?.name}</p>
                  <p className="text-[11px] font-bold text-primary uppercase tracking-widest mt-1">Admin Geral</p>
                </div>
              </motion.button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-64 rounded-[2rem] p-3 border-primary/10 mt-2" align="end" forceMount>
              <DropdownMenuLabel className="p-4">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-extrabold font-montserrat leading-none">{user?.name}</p>
                  <p className="text-[11px] font-bold leading-none text-muted-foreground mt-1">
                    {user?.email}
                  </p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator className="bg-white/5" />
              <DropdownMenuItem onClick={() => navigate('/settings')} className="rounded-xl p-4 gap-3 cursor-pointer group">
                <Settings className="h-4 w-4 text-primary group-hover:rotate-45 transition-transform" />
                <span className="font-bold text-xs uppercase tracking-widest">Configurações</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-white/5" />
              <DropdownMenuItem onClick={handleLogout} className="rounded-xl p-4 gap-3 cursor-pointer text-rose-500 hover:bg-rose-500/10 transition-colors group">
                <LogOut className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                <span className="font-bold text-xs uppercase tracking-widest">Terminar Sessão</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;