import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Settings as SettingsIcon, 
  User, 
  Bell, 
  Shield, 
  Clock, 
  DollarSign, 
  Users, 
  Save, 
  Wand2 as WandSparkles, 
  MessageSquare, 
  Repeat, 
  Gift, 
  Star, 
  Plus, 
  MoreVertical, 
  Trash2, 
  Edit, 
  ShieldCheck, 
  UserCheck, 
  ClipboardList, 
  ShieldPlus, 
  KeyRound, 
  Eye, 
  EyeOff, 
  RefreshCw,
  Mail,
  Smartphone,
  ChevronRight,
  Globe
} from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose, DialogTrigger } from "@/components/ui/dialog";
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useApp } from '@/lib/context/AppContext';

const roles = [
    { value: 'Super Admin', label: 'Super Admin' },
    { value: 'Admin', label: 'Admin' },
    { value: 'Profissional', label: 'Profissional' },
    { value: 'Recepcionista', label: 'Recepcionista' },
];

const UserForm = ({ user, onSave, onCancel }) => {
    const [formData, setFormData] = useState(
        user || { name: '', email: '', specialty: '', phone: '', bio: '', role: 'Profissional', avatar: '' }
    );

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleRoleChange = (value) => {
        setFormData(prev => ({ ...prev, role: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(formData);
    };
    
    return (
        <form onSubmit={handleSubmit} className="space-y-6">
             <DialogHeader>
                <DialogTitle className="text-3xl font-extrabold tracking-tight font-montserrat">{user ? 'Editar' : 'Convidar'} Colaborador</DialogTitle>
                <DialogDescription>Gestão de identidade e permissões da equipa.</DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-6 py-4">
                <div className="space-y-2">
                    <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-4">Nome Completo</Label>
                    <Input name="name" value={formData.name} onChange={handleInputChange} required className="rounded-full h-12 bg-secondary/30" />
                </div>
                <div className="space-y-2">
                    <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-4">Email Corporativo</Label>
                    <Input name="email" type="email" value={formData.email} onChange={handleInputChange} required className="rounded-full h-12 bg-secondary/30" />
                </div>
                <div className="space-y-2">
                    <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-4">Especialidade</Label>
                    <Input name="specialty" value={formData.specialty} onChange={handleInputChange} className="rounded-full h-12 bg-secondary/30" />
                </div>
                <div className="space-y-2">
                    <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-4">Telemóvel</Label>
                    <Input name="phone" value={formData.phone} onChange={handleInputChange} className="rounded-full h-12 bg-secondary/30" />
                </div>
                <div className="col-span-2 space-y-2">
                    <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-4">Bio Profissional</Label>
                    <Textarea name="bio" value={formData.bio} onChange={handleInputChange} className="rounded-3xl bg-secondary/30 border-border/50 p-6" />
                </div>
                <div className="col-span-2 space-y-2">
                    <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-4">URL Imagem de Perfil</Label>
                    <Input name="avatar" value={formData.avatar} onChange={handleInputChange} placeholder="https://..." className="rounded-full h-12 bg-secondary/30" />
                </div>
                <div className="col-span-2 space-y-2">
                    <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-4">Nível de Acesso</Label>
                    <Select name="role" value={formData.role} onValueChange={handleRoleChange}>
                        <SelectTrigger className="rounded-full h-12 bg-secondary/30 border-border/50 px-6">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="rounded-2xl border-primary/10 p-2">
                            {roles.map(role => (
                              <SelectItem key={role.value} value={role.value} className="rounded-xl p-3 font-bold text-xs uppercase tracking-widest">
                                {role.label}
                              </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
            </div>
            <DialogFooter className="gap-2">
                <Button type="button" variant="ghost" onClick={onCancel} className="rounded-full px-8 h-12">Cancelar</Button>
                <Button type="submit" className="rounded-full px-8 h-12 shadow-lg shadow-primary/20">Salvar Colaborador</Button>
            </DialogFooter>
        </form>
    );
};

const Settings = () => {
  const { user, setUser, users, setUsers, clientPortalPassword, setClientPortalPassword } = useApp();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('profile');
  const [localUser, setLocalUser] = useState(user);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [showPortalPassword, setShowPortalPassword] = useState(false);
  const [customPortalPassword, setCustomPortalPassword] = useState('');
  
  const teamMembersArray = Object.values(users);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setLocalUser(prev => ({ ...prev, [name]: value }));
  };

  const handleSaveChanges = () => {
    setUser(localUser);
    setUsers(prev => ({...prev, [localUser.email]: localUser }));
    sessionStorage.setItem('crmUser', JSON.stringify(localUser));
    toast({
      title: "✅ Configurações Atualizadas",
      description: "As suas preferências globais foram persistidas.",
    });
  };
  
  const handleFeatureClick = () => {
    toast({
      title: "🚧 Módulo em Cloud",
      description: "Esta funcionalidade requer sincronização em tempo real com o servidor.",
    });
  };

  const handleOpenForm = (userToEdit = null) => {
    setEditingUser(userToEdit);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setEditingUser(null);
    setIsFormOpen(false);
  };

  const handleSaveUser = (userData) => {
    const isNewUser = !editingUser;
    
    if (isNewUser && users[userData.email]) {
        toast({ title: '❌ Email Duplicado', description: 'Já existe um membro registado com este endereço.', variant: 'destructive' });
        return;
    }
    
    const newUsers = { ...users };
    if (editingUser && editingUser.email !== userData.email) {
        delete newUsers[editingUser.email];
    }
    newUsers[userData.email] = { ...editingUser, ...userData };
    
    setUsers(newUsers);
    handleCloseForm();
    toast({ title: '✅ Equipa Atualizada', description: `${userData.name} foi ${isNewUser ? 'adicionado(a)' : 'atualizado(a)'}.` });
  };
  
  const handleDeleteUser = (userEmail) => {
    if (userEmail === user.email) {
      toast({ title: '❌ Ação Restrita', description: 'O administrador principal não pode ser removido por si mesmo.', variant: 'destructive' });
      return;
    }
    const newUsers = { ...users };
    delete newUsers[userEmail];
    setUsers(newUsers);
    toast({ title: '🗑️ Membro Removido', description: 'O acesso foi revogado com sucesso.' });
  };

  const generateRandomPassword = () => {
    const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let password = '';
    for (let i = 0; i < 12; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setClientPortalPassword(password);
    toast({ title: '🔑 Chave Gerada', description: 'O token de acesso do portal foi atualizado.' });
  };

  const permissionsByRole = {
    'Super Admin': {
      description: "Controlo absoluto sobre a arquitetura do sistema, dados financeiros e gestão de administradores.",
      icon: ShieldPlus,
      color: "text-primary",
    },
    Admin: {
      description: "Gestão operacional total, incluindo relatórios financeiros e configurações da clínica.",
      icon: ShieldCheck,
      color: "text-rose-500",
    },
    Profissional: {
      description: "Acesso à agenda pessoal, histórico clínico e prontuários. Sem acesso a dados financeiros globais.",
      icon: UserCheck,
      color: "text-blue-500",
    },
    Recepcionista: {
      description: "Gestão de fluxo de pacientes, agendamentos e registo de pagamentos na frente de caixa.",
      icon: ClipboardList,
      color: "text-emerald-500",
    }
  };

  const tabs = [
    { id: 'profile', label: 'Meu Perfil', icon: User },
    { id: 'team', label: 'Equipa e Acessos', icon: Users },
    ...(user.role === 'Super Admin' ? [{ id: 'clientPortal', label: 'Segurança Portal', icon: Globe }] : []),
    { id: 'automations', label: 'Automatizações', icon: WandSparkles },
    { id: 'notifications', label: 'Notificações', icon: Bell },
    { id: 'security', label: 'Privacidade', icon: Shield },
  ];

  const AutomationCard = ({ icon: Icon, title, description, defaultChecked = true }) => (
    <motion.div 
      whileHover={{ y: -4 }}
      className="flex items-center justify-between p-6 bg-card/40 backdrop-blur-xl border border-border/40 rounded-[2rem] ring-1 ring-primary/5 group"
    >
      <div className="flex items-center space-x-6">
        <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
          <Icon className="w-7 h-7 text-primary" />
        </div>
        <div>
          <p className="text-lg font-bold text-foreground font-montserrat tracking-tight">{title}</p>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
      </div>
      <label className="relative inline-flex items-center cursor-pointer">
        <input type="checkbox" defaultChecked={defaultChecked} className="sr-only peer" onChange={handleFeatureClick} />
        <div className="w-14 h-7 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:rounded-full after:h-5 after:w-6 after:transition-all peer-checked:bg-primary" />
      </label>
    </motion.div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <div className="space-y-10">
            <div className="flex flex-col md:flex-row items-center gap-8 pb-10 border-b border-border/20">
               <div className="relative group">
                  <Avatar className="w-32 h-32 border-4 border-primary/20 ring-4 ring-primary/5">
                    <AvatarImage src={localUser.avatar} alt={localUser.name} />
                    <AvatarFallback className="text-3xl font-bold bg-secondary">{localUser.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="absolute inset-0 bg-black/60 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                    <Edit className="w-6 h-6 text-white" />
                  </div>
               </div>
               <div className="text-center md:text-left">
                  <h3 className="text-3xl font-extrabold text-foreground font-montserrat tracking-tight">{localUser.name}</h3>
                  <p className="text-lg text-primary font-bold uppercase tracking-widest text-[10px] mt-1">{localUser.role}</p>
                  <div className="flex gap-4 mt-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground bg-secondary/50 px-4 py-2 rounded-full">
                      <Mail className="w-4 h-4" /> {localUser.email}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground bg-secondary/50 px-4 py-2 rounded-full">
                      <Smartphone className="w-4 h-4" /> {localUser.phone}
                    </div>
                  </div>
               </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-4">Nome Profissional</Label>
                <Input name="name" value={localUser.name} onChange={handleInputChange} className="rounded-full h-14 bg-secondary/20 border-border/50 px-8" />
              </div>
              <div className="space-y-2">
                <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-4">Especialidade Clínica</Label>
                <Input name="specialty" value={localUser.specialty} onChange={handleInputChange} className="rounded-full h-14 bg-secondary/20 border-border/50 px-8" />
              </div>
              <div className="col-span-2 space-y-2">
                <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-4">Biografia Pública</Label>
                <Textarea rows={4} name="bio" value={localUser.bio} onChange={handleInputChange} className="rounded-[2rem] bg-secondary/20 border-border/50 p-8" />
              </div>
            </div>
          </div>
        );
      case 'team':
        return (
          <div className="space-y-10">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-extrabold text-foreground font-montserrat tracking-tight">Equipa Operacional</h3>
                <p className="text-sm text-muted-foreground mt-1">Gestão de colaboradores e níveis de acesso.</p>
              </div>
               <Button className="rounded-full px-8 h-12 shadow-xl shadow-primary/20" onClick={() => handleOpenForm()}>
                <Plus className="w-4 h-4 mr-2" />
                Convidar Membro
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {teamMembersArray.map((member, index) => (
                <motion.div 
                  key={member.email}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="p-6 bg-card/40 backdrop-blur-xl border border-border/40 rounded-[2.5rem] ring-1 ring-primary/5 flex items-center justify-between group hover:ring-primary/20 transition-all duration-500"
                >
                  <div className="flex items-center space-x-4">
                    <Avatar className="w-14 h-14 border-2 border-primary/20">
                      <AvatarImage src={member.avatar} alt={member.name} />
                      <AvatarFallback className="font-bold">{member.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-bold text-foreground font-montserrat text-lg">{member.name}</p>
                      <span className="text-[9px] font-extrabold uppercase tracking-[0.15em] px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                        {member.role}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                     <Button variant="ghost" size="icon" className="rounded-full hover:bg-white/10" onClick={() => handleOpenForm(member)}>
                        <Edit className="w-4 h-4" />
                    </Button>
                    <Dialog>
                        <DialogTrigger asChild>
                            <Button variant="ghost" size="icon" className="rounded-full hover:bg-rose-500/10 hover:text-rose-500" disabled={member.email === user.email}>
                                <Trash2 className="w-4 h-4" />
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="rounded-[2rem] border-rose-500/20">
                            <DialogHeader>
                                <DialogTitle className="text-2xl font-bold font-montserrat">Revogar Acesso</DialogTitle>
                                <DialogDescription>Tem a certeza que deseja remover {member.name}? Esta ação é irreversível.</DialogDescription>
                            </DialogHeader>
                            <DialogFooter className="gap-2">
                                <DialogClose asChild><Button variant="ghost" className="rounded-full px-6">Manter Acesso</Button></DialogClose>
                                <Button variant="destructive" className="rounded-full px-8" onClick={() => handleDeleteUser(member.email)}>Confirmar Exclusão</Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="pt-10 border-t border-border/20">
              <h3 className="text-xl font-extrabold text-foreground font-montserrat tracking-tight mb-8">Níveis de Permissão</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {Object.entries(permissionsByRole).map(([role, { description, icon: Icon, color }]) => (
                  <div key={role} className="p-6 bg-card/20 rounded-[2rem] border border-border/40 hover:bg-card/40 transition-colors">
                     <div className="w-10 h-10 bg-secondary/50 rounded-xl flex items-center justify-center mb-4">
                       <Icon className={`w-5 h-5 ${color}`} />
                     </div>
                     <h4 className="font-bold text-foreground font-montserrat mb-2">{role}</h4>
                     <p className="text-xs text-muted-foreground leading-relaxed">{description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      case 'clientPortal':
        return (
          <div className="space-y-10">
            <div>
              <h3 className="text-2xl font-extrabold text-foreground font-montserrat tracking-tight">Portal do Cliente</h3>
              <p className="text-sm text-muted-foreground mt-1">Configurações de segurança e acesso externo.</p>
            </div>
            
            <div className="grid gap-8">
              <div className="p-8 bg-card/40 backdrop-blur-xl border border-border/40 rounded-[2.5rem] ring-1 ring-primary/5">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h4 className="text-lg font-bold text-foreground font-montserrat">Token de Acesso Mestre</h4>
                    <p className="text-sm text-muted-foreground mt-1">Utilizado para autenticação em dispositivos da clínica.</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Input 
                      type={showPortalPassword ? 'text' : 'password'} 
                      value={clientPortalPassword} 
                      readOnly 
                      className="font-mono text-center bg-black/40 border-white/5 rounded-full w-48 h-12" 
                    />
                    <Button variant="ghost" size="icon" className="rounded-full h-12 w-12 hover:bg-white/5" onClick={() => setShowPortalPassword(!showPortalPassword)}>
                      {showPortalPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </Button>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Button onClick={generateRandomPassword} variant="outline" className="rounded-full px-8 h-12 border-border/50 hover:bg-white/5">
                    <RefreshCw className="w-4 h-4 mr-2 text-primary" /> Gerar Nova Chave
                  </Button>
                </div>
              </div>

              <div className="p-8 bg-secondary/10 border border-dashed border-border/50 rounded-[2.5rem]">
                <h4 className="text-lg font-bold text-foreground font-montserrat mb-4">Definição Manual</h4>
                <div className="flex items-center gap-4">
                  <Input 
                    placeholder="Introduzir nova palavra-passe (8+ caracteres)" 
                    value={customPortalPassword}
                    onChange={(e) => setCustomPortalPassword(e.target.value)}
                    className="rounded-full h-12 bg-black/20 border-border/40 px-6 max-w-sm"
                  />
                  <Button onClick={handleSetCustomPassword} className="rounded-full px-8 h-12 shadow-lg">Definir Senha</Button>
                </div>
              </div>
            </div>
          </div>
        );
      case 'automations':
        return (
          <div className="space-y-10">
            <div>
              <h3 className="text-2xl font-extrabold text-foreground font-montserrat tracking-tight">Smart Workflows</h3>
              <p className="text-sm text-muted-foreground mt-1">Automatizações inteligentes para melhorar a retenção.</p>
            </div>
            
            <div className="grid gap-6">
                <AutomationCard
                  icon={MessageSquare}
                  title="Confirmação WhatsApp"
                  description="Disparo automático de lembrete interativo 24h antes de cada consulta."
                />
                <AutomationCard
                  icon={Repeat}
                  title="Ciclo de Retorno"
                  description="Alerta a equipa sobre pacientes com procedimentos a expirar (ex: Toxina Botulínica)."
                />
                <AutomationCard
                  icon={Star}
                  title="Inquérito Net Promoter Score"
                  description="Coleta automática de feedback e satisfação 48h após o atendimento."
                />
                <AutomationCard
                  icon={Gift}
                  title="Fidelização Aniversário"
                  description="Envio de vouchers personalizados e mensagens de felicitação no dia do aniversário."
                />
            </div>
          </div>
        );
      
      case 'notifications':
        return (
          <div className="space-y-10">
            <div>
              <h3 className="text-2xl font-extrabold text-foreground font-montserrat tracking-tight">Notificações</h3>
              <p className="text-sm text-muted-foreground mt-1">Configure como e quando deseja ser alertado.</p>
            </div>
            <div className="grid gap-4">
              {[
                { label: 'Novos Agendamentos', description: 'Alertar quando um paciente marca consulta via portal.', icon: Clock },
                { label: 'Cancelamentos Críticos', description: 'Notificar interrupções na agenda em menos de 24h.', icon: AlertCircle },
                { label: 'Performance Semanal', description: 'Receber resumo executivo de rentabilidade por email.', icon: TrendingUp },
                { label: 'Gestão de Inventário', description: 'Alertas de stock mínimo e produtos a expirar.', icon: Package }
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between p-6 bg-card/20 rounded-[2rem] border border-border/40 group hover:border-primary/20 transition-all">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-secondary/50 rounded-xl flex items-center justify-center">
                      <item.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                    <div>
                      <p className="font-bold text-foreground font-montserrat">{item.label}</p>
                      <p className="text-xs text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" defaultChecked className="sr-only peer" />
                    <div className="w-12 h-6 bg-white/10 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:rounded-full after:h-4 after:w-5 after:transition-all peer-checked:bg-primary" />
                  </label>
                </div>
              ))}
            </div>
          </div>
        );
      
      default:
        return (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-20 h-20 bg-secondary/50 rounded-full flex items-center justify-center mb-6">
              <SettingsIcon className="w-10 h-10 text-muted-foreground/30" />
            </div>
            <h3 className="text-xl font-bold text-foreground font-montserrat">Em Desenvolvimento</h3>
            <p className="text-sm text-muted-foreground max-w-xs mt-2">Esta secção está a ser preparada para a próxima atualização da plataforma.</p>
          </div>
        );
    }
  };

  return (
    <div id="settings-component" className="pb-12">
       <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
            <DialogContent className="sm:max-w-[650px] rounded-[2.5rem] border-primary/10">
                <UserForm user={editingUser} onSave={handleSaveUser} onCancel={handleCloseForm} />
            </DialogContent>
        </Dialog>
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-1"
        >
          <div className="mb-10">
             <h1 className="text-4xl font-extrabold tracking-[-0.05em] font-montserrat text-foreground">Definições</h1>
             <p className="text-muted-foreground mt-2 text-lg font-medium">Ecossistema global.</p>
          </div>
          
          <nav className="space-y-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-4 px-6 py-4 rounded-full transition-all duration-300 relative group ${
                  activeTab === tab.id ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20 scale-[1.02]' : 'text-muted-foreground hover:bg-white/5 hover:text-foreground'
                }`}
              >
                <tab.icon className={`w-5 h-5 ${activeTab === tab.id ? 'text-primary-foreground' : 'text-primary/60 group-hover:text-primary transition-colors'}`} />
                <span className={`font-bold text-[10px] uppercase tracking-[0.2em] transition-all ${activeTab === tab.id ? 'translate-x-1' : ''}`}>
                  {tab.label}
                </span>
                {activeTab === tab.id && (
                  <motion.div layoutId="tab-indicator" className="absolute right-4 w-1.5 h-1.5 rounded-full bg-primary-foreground" />
                )}
              </button>
            ))}
          </nav>
        </motion.div>

        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
          className="lg:col-span-3 bg-card/20 backdrop-blur-xl border border-border/40 rounded-[3rem] p-12 ring-1 ring-primary/5 min-h-[700px]"
        >
          {renderTabContent()}
          
          {(activeTab === 'profile' || activeTab === 'security') && (
            <div className="mt-12 pt-8 border-t border-border/20 flex justify-end">
              <Button
                onClick={handleSaveChanges}
                className="rounded-full px-10 h-14 font-bold text-xs uppercase tracking-widest shadow-xl shadow-primary/20 hover:scale-[1.02] transition-all gap-3"
              >
                <Save className="w-5 h-5" />
                Sincronizar Alterações
              </Button>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Settings;