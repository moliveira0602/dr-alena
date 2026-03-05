import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings as SettingsIcon, User, Bell, Shield, Clock, DollarSign, Users, Save, Wand2 as WandSparkles, MessageSquare, Repeat, Gift, Star, Plus, MoreVertical, Trash2, Edit, ShieldCheck, UserCheck, ClipboardList, ShieldPlus, KeyRound, Eye, EyeOff, RefreshCw } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose, DialogTrigger } from "@/components/ui/dialog";
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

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
        <form onSubmit={handleSubmit} className="space-y-4 max-h-[80vh] overflow-y-auto p-2 -mr-2">
             <DialogHeader>
                <DialogTitle>{user ? 'Editar' : 'Convidar'} Membro da Equipa</DialogTitle>
                <DialogDescription>Preencha os dados do funcionário.</DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4">
                <div><Label htmlFor="name">Nome</Label><Input id="name" name="name" value={formData.name} onChange={handleInputChange} required /></div>
                <div><Label htmlFor="email">Email</Label><Input id="email" name="email" type="email" value={formData.email} onChange={handleInputChange} required /></div>
                <div><Label htmlFor="specialty">Especialidade</Label><Input id="specialty" name="specialty" value={formData.specialty} onChange={handleInputChange} /></div>
                <div><Label htmlFor="phone">Telefone</Label><Input id="phone" name="phone" value={formData.phone} onChange={handleInputChange} /></div>
                <div className="col-span-2"><Label htmlFor="bio">Biografia</Label><Input id="bio" name="bio" value={formData.bio} onChange={handleInputChange} /></div>
                <div className="col-span-2"><Label htmlFor="avatar">URL do Avatar</Label><Input id="avatar" name="avatar" value={formData.avatar} onChange={handleInputChange} placeholder="https://..."/></div>
                <div>
                    <Label htmlFor="role">Função</Label>
                    <Select name="role" value={formData.role} onValueChange={handleRoleChange}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                            {roles.map(role => <SelectItem key={role.value} value={role.value}>{role.label}</SelectItem>)}
                        </SelectContent>
                    </Select>
                </div>
            </div>
            <DialogFooter className="pt-4">
                <Button type="button" variant="ghost" onClick={onCancel}>Cancelar</Button>
                <Button type="submit">Guardar</Button>
            </DialogFooter>
        </form>
    );
};


const Settings = ({ user, setUser, users, setUsers, clientPortalPassword, setClientPortalPassword }) => {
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
      title: "✅ Sucesso!",
      description: "As suas informações foram guardadas.",
      className: "bg-success/10 text-success" // Usando a nova cor semântica
    });
  };
  
  const handleFeatureClick = () => {
    toast({
      title: "🚧 Esta funcionalidade ainda não foi implementada—mas não se preocupe! Pode solicitá-la no seu próximo prompt! 🚀",
      description: "A configuração real das automatizações e permissões requer integração com um backend."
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
        toast({ title: '❌ Erro', description: 'Já existe um funcionário com este email.', variant: 'destructive' });
        return;
    }
    
    const newUsers = { ...users };
    if (editingUser && editingUser.email !== userData.email) {
        delete newUsers[editingUser.email];
    }
    newUsers[userData.email] = { ...editingUser, ...userData };
    
    setUsers(newUsers);
    handleCloseForm();
    toast({ title: '✅ Sucesso!', description: `Funcionário ${isNewUser ? 'adicionado' : 'atualizado'} com sucesso.` });
  };
  
  const handleDeleteUser = (userEmail) => {
    if (userEmail === user.email) {
      toast({ title: '❌ Ação não permitida', description: 'Não pode apagar a sua própria conta.', variant: 'destructive' });
      return;
    }
    const newUsers = { ...users };
    delete newUsers[userEmail];
    setUsers(newUsers);
    toast({ title: '🗑️ Funcionário Removido', description: 'O funcionário foi removido da equipa.' });
  };

  const generateRandomPassword = () => {
    const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let password = '';
    for (let i = 0; i < 12; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setClientPortalPassword(password);
    toast({ title: '🔑 Nova senha gerada!', description: 'A senha do portal do cliente foi atualizada.' });
  };

  const handleSetCustomPassword = () => {
    if (customPortalPassword.length < 8) {
      toast({ title: '❌ Senha muito curta', description: 'A senha deve ter pelo menos 8 caracteres.', variant: 'destructive' });
      return;
    }
    setClientPortalPassword(customPortalPassword);
    setCustomPortalPassword('');
    toast({ title: '🔑 Senha atualizada!', description: 'A senha do portal do cliente foi definida com sucesso.' });
  };
  
  const permissionsByRole = {
    'Super Admin': {
      description: "Acesso total e irrestrito a todas as funcionalidades, configurações de sistema e dados. Pode gerir outros administradores.",
      icon: ShieldPlus,
      color: "text-primary", // Usando a nova cor semântica
    },
    Admin: {
      description: "Acesso total a todas as funcionalidades, incluindo configurações e relatórios financeiros.",
      icon: ShieldCheck,
      color: "text-destructive", // Usando a nova cor semântica
    },
    Profissional: {
      description: "Acesso à sua própria agenda e ao histórico completo dos seus clientes. Sem acesso a relatórios financeiros globais.",
      icon: UserCheck,
      color: "text-info", // Usando a nova cor semântica
    },
    Recepcionista: {
      description: "Acesso à agenda completa, registo de clientes e módulo financeiro para registo de pagamentos.",
      icon: ClipboardList,
      color: "text-success", // Usando a nova cor semântica
    }
  };

  const tabs = [
    { id: 'profile', label: 'Perfil' },
    { id: 'team', label: 'Equipa e Permissões' },
    ...(user.role === 'Super Admin' ? [{ id: 'clientPortal', label: 'Portal do Cliente' }] : []),
    { id: 'automations', label: 'Automatizações' },
    { id: 'notifications', label: 'Notificações' },
    { id: 'security', label: 'Segurança' },
    { id: 'schedule', label: 'Horários' },
    { id: 'billing', label: 'Faturação' },
  ];

  const AutomationCard = ({ icon: Icon, title, description, defaultChecked = true }) => {
    const IconComponent = Icon;
    return (
      <div className="flex items-center justify-between p-4 bg-card rounded-xl card-hover border">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
            <IconComponent className="w-6 h-6 text-primary" />
          </div>
          <div>
            <p className="font-bold text-foreground">{title}</p>
            <p className="text-sm text-muted-foreground">{description}</p>
          </div>
        </div>
        <label className="relative inline-flex items-center cursor-pointer">
          <input type="checkbox" defaultChecked={defaultChecked} className="sr-only peer" onChange={handleFeatureClick} />
          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-ring/50 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
        </label>
      </div>
    );
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-foreground">Informações do Perfil</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">Nome Completo</label>
                <input
                  type="text"
                  name="name"
                  value={localUser.name}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-input border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">Especialidade</label>
                <input
                  type="text"
                  name="specialty"
                  value={localUser.specialty}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-input border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={localUser.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-input border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">Telefone</label>
                <input
                  type="tel"
                  name="phone"
                  value={localUser.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-input border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-muted-foreground mb-2">Biografia</label>
                <textarea
                  rows={4}
                  name="bio"
                  value={localUser.bio}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-input border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
            </div>
          </div>
        );
      case 'team':
        return (
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-foreground">Gerir Equipa</h3>
               <Button onClick={() => handleOpenForm()}>
                <Plus className="w-4 h-4 mr-2" />
                Convidar Membro
              </Button>
            </div>
            <div className="space-y-4">
              {teamMembersArray.map(member => (
                <div key={member.email} className="flex items-center justify-between p-4 bg-card rounded-xl border">
                  <div className="flex items-center space-x-4">
                    <Avatar
                      className="w-12 h-12 cursor-pointer hover:opacity-80 transition"
                      onClick={() => handleOpenForm(member)}
                      aria-label={`Editar ${member.name}`}
                      role="button"
                      tabIndex={0}
                    >
                      <AvatarImage src={member.avatar} alt={member.name} />
                      <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-bold text-foreground">{member.name}</p>
                      <p className="text-sm text-muted-foreground">{member.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                     <p className="hidden sm:block px-3 py-1 text-sm bg-secondary rounded-full">{member.role}</p>
                    <Button variant="ghost" size="icon" onClick={() => handleOpenForm(member)}>
                        <Edit className="w-4 h-4" />
                    </Button>
                    <Dialog>
                        <DialogTrigger asChild>
                            <Button variant="ghost" size="icon" disabled={member.email === user.email}>
                                <Trash2 className="w-4 h-4 text-destructive" />
                            </Button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>Remover Funcionário</DialogTitle>
                                <DialogDescription>Tem a certeza que deseja remover {member.name}? Esta ação é irreversível.</DialogDescription>
                            </DialogHeader>
                            <DialogFooter>
                                <DialogClose asChild><Button variant="ghost">Cancelar</Button></DialogClose>
                                <Button variant="destructive" onClick={() => handleDeleteUser(member.email)}>Sim, Remover</Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                  </div>
                </div>
              ))}
            </div>

            <div>
              <h3 className="text-xl font-bold text-foreground mt-10 mb-4">Níveis de Acesso</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {Object.entries(permissionsByRole).map(([role, { description, icon: Icon, color }]) => (
                  <div key={role} className="p-6 bg-card rounded-xl border">
                     <div className="flex items-center space-x-3 mb-3">
                       <Icon className={`w-6 h-6 ${color}`} />
                       <h4 className="font-bold text-lg text-foreground">{role}</h4>
                     </div>
                     <p className="text-sm text-muted-foreground">{description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      case 'clientPortal':
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-foreground flex items-center gap-2"><KeyRound /> Gestão do Portal do Cliente</h3>
            <div className="p-6 bg-card rounded-xl border">
              <Label htmlFor="current-password">Senha Atual do Portal</Label>
              <div className="flex items-center gap-2 mt-1">
                <Input id="current-password" type={showPortalPassword ? 'text' : 'password'} value={clientPortalPassword} readOnly className="font-mono" />
                <Button variant="ghost" size="icon" onClick={() => setShowPortalPassword(!showPortalPassword)}>
                  {showPortalPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </Button>
              </div>
            </div>
            <div className="p-6 bg-card rounded-xl border">
              <h4 className="font-medium text-foreground mb-2">Gerar Nova Senha</h4>
              <p className="text-sm text-muted-foreground mb-3">Cria uma nova senha aleatória e segura para o portal.</p>
              <Button onClick={generateRandomPassword} variant="outline">
                <RefreshCw className="w-4 h-4 mr-2" /> Gerar Senha Aleatória
              </Button>
            </div>
            <div className="p-6 bg-card rounded-xl border">
              <h4 className="font-medium text-foreground mb-2">Definir Senha Personalizada</h4>
              <div className="flex items-center gap-2">
                <Input 
                  placeholder="Nova senha (mín. 8 caracteres)" 
                  value={customPortalPassword}
                  onChange={(e) => setCustomPortalPassword(e.target.value)}
                />
                <Button onClick={handleSetCustomPassword}>Definir</Button>
              </div>
            </div>
          </div>
        );
      case 'automations':
        return (
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-bold text-foreground mb-4">Lembretes Inteligentes</h3>
              <div className="space-y-4">
                <AutomationCard
                  icon={MessageSquare}
                  title="Confirmação de Consulta"
                  description="Envia lembrete de confirmação (via WhatsApp/SMS) 24h antes da consulta."
                />
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold text-foreground mb-4">Follow-up de Tratamentos</h3>
              <div className="space-y-4">
                <AutomationCard
                  icon={Repeat}
                  title="Alerta de Retorno para a Equipa"
                  description="Notifica a equipa sobre clientes que precisam de agendar retorno (ex: renovação de Botox)."
                />
              </div>
            </div>
             <div>
              <h3 className="text-xl font-bold text-foreground mb-4">Jornada do Cliente</h3>
              <div className="space-y-4">
                 <AutomationCard
                  icon={Star}
                  title="Inquérito de Satisfação"
                  description="Envia inquérito de satisfação 24h após o procedimento."
                />
                 <AutomationCard
                  icon={Gift}
                  title="Voucher de Aniversário"
                  description="Envia e-mail de feliz aniversário com um voucher de desconto."
                />
              </div>
            </div>
          </div>
        );
      
      case 'notifications':
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-foreground">Preferências de Notificação</h3>
            <div className="space-y-4">
              {[
                { label: 'Novas consultas agendadas', description: 'Receber notificação quando uma nova consulta for marcada' },
                { label: 'Lembretes de consulta', description: 'Lembrete 1 hora antes de cada consulta' },
                { label: 'Cancelamentos', description: 'Notificar quando uma consulta for cancelada' },
                { label: 'Aniversários de clientes', description: 'Lembrete de aniversário dos clientes' },
                { label: 'Relatórios mensais', description: 'Receber relatório mensal de performance' },
                { label: 'Stock baixo', description: 'Alerta quando produtos estiverem com stock baixo' }
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-card rounded-xl border">
                  <div>
                    <p className="font-medium text-foreground">{item.label}</p>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" defaultChecked className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-ring/50 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                  </label>
                </div>
              ))}
            </div>
          </div>
        );
      
      case 'security':
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-foreground">Definições de Segurança</h3>
            <div className="space-y-4">
              <div className="p-4 bg-card rounded-xl border">
                <h4 className="font-medium text-foreground mb-2">Alterar Palavra-passe</h4>
                <div className="space-y-3">
                  <input
                    type="password"
                    placeholder="Palavra-passe atual"
                    className="w-full px-4 py-3 bg-input border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                  <input
                    type="password"
                    placeholder="Nova palavra-passe"
                    className="w-full px-4 py-3 bg-input border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                  <input
                    type="password"
                    placeholder="Confirmar nova palavra-passe"
                    className="w-full px-4 py-3 bg-input border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
              </div>
              
              <div className="p-4 bg-card rounded-xl border">
                <h4 className="font-medium text-foreground mb-2">Autenticação de Dois Fatores</h4>
                <p className="text-sm text-muted-foreground mb-3">Adicione uma camada extra de segurança à sua conta</p>
                <Button onClick={handleFeatureClick}>
                  Configurar 2FA
                </Button>
              </div>
            </div>
          </div>
        );
      
      default:
        return (
          <div className="text-center py-12">
            <SettingsIcon className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground text-lg">Configurações em desenvolvimento</p>
            <p className="text-muted-foreground text-sm mt-2">Esta secção será implementada em breve</p>
          </div>
        );
    }
  };

  return (
    <div id="settings-component" className="space-y-6">
       <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
            <DialogContent className="sm:max-w-[600px]">
                <UserForm user={editingUser} onSave={handleSaveUser} onCancel={handleCloseForm} />
            </DialogContent>
        </Dialog>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold gradient-text">Configurações</h1>
          <p className="text-muted-foreground mt-1">Personalize a sua experiência na clínica</p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-1 p-4"
        >
          <nav className="space-y-1 relative">
            {tabs.map((tab) => {
              return (
                <motion.button
                  key={tab.id}
                  data-tab-id={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center justify-start space-x-3 px-4 py-3 rounded-xl transition-all relative ${
                    activeTab === tab.id
                      ? 'text-primary-foreground'
                      : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {activeTab === tab.id && (
                    <motion.div
                      layoutId="active-pill-settings"
                      className="absolute inset-0 bg-primary rounded-lg z-0"
                      style={{ borderRadius: 12 }}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 30
                      }}
                    />
                  )}
                  <span className="font-medium z-10">{tab.label}</span>
                </motion.button>
              );
            })}
          </nav>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-3 metric-card rounded-2xl p-6"
        >
          {renderTabContent()}
          
          {activeTab === 'profile' && (
            <div className="mt-8 pt-6 border-t">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleSaveChanges}
                className="bg-primary text-primary-foreground px-8 py-3 rounded-xl font-medium flex items-center space-x-2 shadow-lg hover:shadow-primary/80 transition-all"
              >
                <Save className="w-5 h-5" />
                <span>Guardar Alterações</span>
              </motion.button>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="mt-8 pt-6 border-t">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleFeatureClick}
                className="bg-primary text-primary-foreground px-8 py-3 rounded-xl font-medium flex items-center space-x-2 shadow-lg hover:shadow-primary/80 transition-all"
              >
                <Save className="w-5 h-5" />
                <span>Guardar Alterações</span>
              </motion.button>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Settings;