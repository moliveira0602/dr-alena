import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Search, Plus, UserPlus, FileText, Settings, LogOut, DollarSign } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose } from '@/components/ui/dialog';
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

const QuickScheduleDialog = ({ addAppointment, children }) => {
    const { toast } = useToast();
    const [client, setClient] = useState('');
    const [type, setType] = useState('');
    const [date, setDate] = useState(format(new Date(), 'yyyy-MM-dd'));
    const [time, setTime] = useState('09:00');
    const [isOpen, setIsOpen] = useState(false);

    const handleSave = () => {
      if(!client || !type || !date || !time) {
        toast({
          title: "Preencha todos os campos!",
          description: "É necessário preencher todos os campos para criar um agendamento.",
          variant: "destructive"
        });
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
      toast({
        title: "Agendamento Criado!",
        description: `Consulta para ${client} marcada para ${format(newAppointment.date, "dd/MM 'às' HH:mm")}.`
      });
      setIsOpen(false);
      setClient('');
      setType('');
    }

    return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader><DialogTitle>Novo Agendamento</DialogTitle></DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="client" className="text-right">Cliente</Label>
            <Input id="client" value={client} onChange={(e) => setClient(e.target.value)} placeholder="Nome do cliente" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="type" className="text-right">Tipo</Label>
            <Select onValueChange={setType} value={type}>
              <SelectTrigger className="col-span-3"><SelectValue placeholder="Selecione o tipo" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="Avaliação">Avaliação</SelectItem>
                <SelectItem value="Procedimento">Procedimento</SelectItem>
                <SelectItem value="Retorno">Retorno</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="date" className="text-right">Data</Label>
            <Input id="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} className="col-span-3" />
          </div>
           <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="time" className="text-right">Hora</Label>
            <Input id="time" type="time" value={time} onChange={(e) => setTime(e.target.value)} className="col-span-3" />
          </div>
        </div>
        <DialogFooter>
          <DialogClose asChild><Button variant="ghost">Cancelar</Button></DialogClose>
          <Button type="submit" onClick={handleSave}>Salvar Agendamento</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
    );
};

const RegisterConsultationDialog = ({ children }) => {
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);
  const [client, setClient] = useState('');
  const [treatment, setTreatment] = useState('');
  const [amount, setAmount] = useState('');
  const [paymentStatus, setPaymentStatus] = useState('');

  const handleSave = () => {
    if (!client || !treatment || !amount || !paymentStatus) {
      toast({
        title: "Preencha todos os campos!",
        description: "É necessário preencher todos os campos para registar a consulta.",
        variant: "destructive"
      });
      return;
    }
    
    toast({
      title: "✅ Consulta Registada!",
      description: `Consulta para ${client} no valor de €${amount} foi registada com sucesso.`
    });

    setIsOpen(false);
    setClient('');
    setTreatment('');
    setAmount('');
    setPaymentStatus('');
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle>Registar Nova Consulta</DialogTitle>
        </DialogHeader>
        <div className="grid gap-6 py-4">
          <div className="space-y-2">
            <Label htmlFor="consult-client">Cliente</Label>
            <Input id="consult-client" value={client} onChange={(e) => setClient(e.target.value)} placeholder="Nome do cliente" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="consult-treatment">Tratamento Realizado</Label>
            <Input id="consult-treatment" value={treatment} onChange={(e) => setTreatment(e.target.value)} placeholder="Ex: Botox, Preenchimento Labial" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="consult-amount">Valor (€)</Label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input id="consult-amount" type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="0.00" className="pl-8" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="consult-payment-status">Estado do Pagamento</Label>
              <Select onValueChange={setPaymentStatus} value={paymentStatus}>
                <SelectTrigger id="consult-payment-status">
                  <SelectValue placeholder="Selecione o estado" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pago">Pago</SelectItem>
                  <SelectItem value="pendente">Pendente</SelectItem>
                  <SelectItem value="parcial">Parcial</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
        <DialogFooter>
          <DialogClose asChild><Button variant="ghost">Cancelar</Button></DialogClose>
          <Button type="submit" onClick={handleSave}>Registar Consulta</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};


const Header = ({ addAppointment, addClient, user, setUser }) => {
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleFeatureClick = () => {
    toast({
      title: "🚧 Esta funcionalidade ainda não foi implementada—mas não se preocupe! Pode solicitá-la no seu próximo prompt! 🚀"
    });
  };

  const handleLogout = () => {
    sessionStorage.removeItem('crmUser');
    setUser(null);
    navigate('/');
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -60 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
      className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b p-4 lg:p-6"
    >
      <div className="flex items-center justify-between gap-6">
        <div className="flex-1 max-w-2xl">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5 pointer-events-none" />
            <input
              type="text"
              placeholder="Busca global por clientes, tratamentos, agendamentos..."
              onClick={handleFeatureClick}
              readOnly
              className="w-full pl-12 pr-10 py-3 bg-input border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-ring transition-all placeholder-muted-foreground text-sm"
            />
             <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-xs text-muted-foreground border rounded-md px-1.5 py-0.5 bg-secondary">
              ⌘K
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <QuickScheduleDialog addAppointment={addAppointment}>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button variant="outline" className="bg-card">
                <Plus className="w-4 h-4 mr-2" />
                Agendamento
              </Button>
            </motion.div>
          </QuickScheduleDialog>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button variant="outline" onClick={addClient} className="bg-card">
              <UserPlus className="w-4 h-4 mr-2" />
              Cliente
            </Button>
          </motion.div>
          <RegisterConsultationDialog>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button>
                <FileText className="w-4 h-4 mr-2" />
                Registar Consulta
              </Button>
            </motion.div>
          </RegisterConsultationDialog>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={user.avatar} alt={user.name} />
                  <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium leading-none">{user.name}</p>
                  <p className="text-xs leading-none text-muted-foreground">
                    {user.email}
                  </p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleFeatureClick}>
                <Settings className="mr-2 h-4 w-4" />
                <span>Configurações</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout} className="text-destructive focus:text-destructive focus:bg-destructive/10"> {/* Usando destructive */}
                <LogOut className="mr-2 h-4 w-4" />
                <span>Sair</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;