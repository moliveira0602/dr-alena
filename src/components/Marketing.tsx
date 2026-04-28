import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Megaphone, 
  Mail, 
  Star, 
  Ticket, 
  Plus, 
  Send, 
  Edit, 
  Trash2, 
  TrendingUp, 
  Users, 
  Zap,
  ArrowRight,
  MoreHorizontal,
  Gift,
  Target,
  MessageSquare
} from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

const initialCampaignsData = [
  { id: 1, name: 'Promoção Botox Verão', type: 'Email', status: 'Enviada', openRate: '25%' },
  { id: 2, name: 'Lembrete de Skincare', type: 'SMS', status: 'Agendada', openRate: 'N/A' },
  { id: 3, name: 'Voucher de Aniversário - Setembro', type: 'Email', status: 'Ativa', openRate: '45%' },
];

const initialVouchersData = [
  { id: 1, code: 'BEMVINDO15', type: 'Primeira Visita', discount: '15%', status: 'Ativo' },
  { id: 2, code: 'NIVER2025', type: 'Aniversário', discount: '€20', status: 'Ativo' },
  { id: 3, code: 'AMIGO5', type: 'Indicação', discount: '5%', status: 'Expirado' },
];

const topClients = [
    { name: 'Juliana Costa', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Juliana', points: 1250, level: 'Platinum' },
    { name: 'Ana Carolina', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ana', points: 980, level: 'Gold' },
    { name: 'Fernanda Lima', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Fernanda', points: 850, level: 'Gold' },
];

const CampaignDialog = ({ campaign, onSave, onClose }) => {
    const [formData, setFormData] = useState(campaign || { name: '', type: 'Email', status: 'Rascunho' });
    const handleSave = () => onSave({ ...formData, id: formData.id || Date.now() });

    return (
        <DialogContent className="rounded-[2.5rem] border-primary/10">
            <DialogHeader>
                <DialogTitle className="text-2xl font-extrabold font-montserrat">Nova Campanha</DialogTitle>
                <DialogDescription>Crie uma ação de marketing personalizada para os seus pacientes.</DialogDescription>
            </DialogHeader>
            <div className="space-y-6 py-4">
                <div className="space-y-2">
                    <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-4">Nome da Campanha</Label>
                    <Input value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="rounded-full h-12 bg-secondary/30" />
                </div>
                <div className="space-y-2">
                    <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-4">Canal de Envio</Label>
                    <Select value={formData.type} onValueChange={value => setFormData({...formData, type: value})}>
                        <SelectTrigger className="rounded-full h-12 bg-secondary/30">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="rounded-2xl border-primary/10">
                            <SelectItem value="Email">Email Marketing</SelectItem>
                            <SelectItem value="SMS">SMS Gateway</SelectItem>
                            <SelectItem value="WhatsApp">WhatsApp Business</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>
            <DialogFooter>
                <Button variant="ghost" onClick={onClose} className="rounded-full px-6">Cancelar</Button>
                <Button onClick={handleSave} className="rounded-full px-10 shadow-lg shadow-primary/20">Lançar Campanha</Button>
            </DialogFooter>
        </DialogContent>
    );
};

const Marketing = ({ setActiveSection }) => {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('campaigns');
  const [campaigns, setCampaigns] = useState(initialCampaignsData);
  const [vouchers, setVouchers] = useState(initialVouchersData);
  const [isCampaignDialogOpen, setCampaignDialogOpen] = useState(false);
  const [editingCampaign, setEditingCampaign] = useState(null);

  const tabs = [
    { id: 'campaigns', label: 'Campanhas', icon: Target },
    { id: 'loyalty', label: 'Fidelidade', icon: Star },
    { id: 'vouchers', label: 'Vouchers', icon: Ticket },
  ];

  return (
    <div className="space-y-10 pb-12">
      <Dialog open={isCampaignDialogOpen} onOpenChange={setCampaignDialogOpen}>
        <CampaignDialog campaign={editingCampaign} onSave={(data) => {
            setCampaigns(prev => editingCampaign ? prev.map(c => c.id === data.id ? data : c) : [...prev, data]);
            toast({ title: '✅ Campanha configurada!' });
            setCampaignDialogOpen(false);
        }} onClose={() => setCampaignDialogOpen(false)} />
      </Dialog>

      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-6"
      >
        <div>
          <h1 className="text-4xl font-extrabold tracking-[-0.05em] font-montserrat text-foreground">Crescimento & Fidelização</h1>
          <p className="text-muted-foreground mt-2 text-lg font-medium">Potencialize a retenção de pacientes com ações inteligentes.</p>
        </div>
        
        <div className="flex items-center gap-2 p-1.5 bg-card/20 backdrop-blur-xl border border-white/5 rounded-2xl">
          {tabs.map(tab => (
            <Button
              key={tab.id}
              variant="ghost"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-xl px-6 h-10 font-bold text-xs transition-all gap-2 ${activeTab === tab.id ? 'bg-primary text-primary-foreground shadow-lg' : 'text-muted-foreground hover:text-foreground'}`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </Button>
          ))}
        </div>
      </motion.div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="space-y-8"
        >
          {activeTab === 'campaigns' && (
            <div className="bg-card/40 backdrop-blur-xl border border-border/40 rounded-[3rem] p-10 ring-1 ring-primary/5">
              <div className="flex items-center justify-between mb-10">
                <h3 className="text-2xl font-extrabold text-foreground font-montserrat tracking-tight flex items-center gap-3">
                   <Megaphone className="w-6 h-6 text-primary" />
                   Campanhas Ativas
                </h3>
                <Button onClick={() => { setEditingCampaign(null); setCampaignDialogOpen(true); }} className="rounded-full h-11 px-6 shadow-lg shadow-primary/10 gap-2">
                  <Plus className="w-4 h-4" />
                  Nova Ação
                </Button>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-border/40 bg-white/5">
                      <th className="p-6 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">Nome da Campanha</th>
                      <th className="p-6 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">Canal</th>
                      <th className="p-6 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">Status</th>
                      <th className="p-6 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">Conversão</th>
                      <th className="p-6 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground text-right">Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {campaigns.map((c, index) => (
                      <tr key={c.id} className="border-b border-border/20 last:border-0 hover:bg-white/5 transition-colors group">
                        <td className="p-6">
                           <p className="font-bold text-foreground font-montserrat">{c.name}</p>
                        </td>
                        <td className="p-6">
                           <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                              {c.type === 'Email' ? <Mail className="w-4 h-4" /> : <MessageSquare className="w-4 h-4" />}
                              {c.type}
                           </div>
                        </td>
                        <td className="p-6">
                           <span className={`px-4 py-1.5 rounded-full text-[9px] font-bold uppercase tracking-widest border ${c.status === 'Enviada' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : (c.status === 'Ativa' ? 'bg-primary/10 text-primary border-primary/20' : 'bg-amber-500/10 text-amber-500 border-amber-500/20')}`}>
                              {c.status}
                           </span>
                        </td>
                        <td className="p-6">
                           <div className="flex items-center gap-2">
                              <div className="flex-1 h-1.5 w-16 bg-white/5 rounded-full overflow-hidden">
                                 <div className="h-full bg-primary" style={{ width: c.openRate === 'N/A' ? '0%' : c.openRate }} />
                              </div>
                              <span className="text-xs font-extrabold text-foreground font-montserrat">{c.openRate}</span>
                           </div>
                        </td>
                        <td className="p-6 text-right">
                           <div className="flex items-center justify-end gap-2">
                              <Button variant="ghost" size="icon" className="rounded-full hover:bg-primary/10">
                                 <Send className="w-4 h-4 text-primary" />
                              </Button>
                              <Button variant="ghost" size="icon" className="rounded-full hover:bg-rose-500/10 hover:text-rose-500" onClick={() => setCampaigns(prev => prev.filter(item => item.id !== c.id))}>
                                 <Trash2 className="w-4 h-4" />
                              </Button>
                           </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'loyalty' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 bg-card/40 backdrop-blur-xl border border-border/40 rounded-[3rem] p-10 ring-1 ring-primary/5">
                <div className="flex items-center justify-between mb-10">
                  <h3 className="text-2xl font-extrabold text-foreground font-montserrat tracking-tight flex items-center gap-3">
                    <Users className="w-6 h-6 text-primary" />
                    Ranking de Fidelidade
                  </h3>
                  <Button variant="outline" className="rounded-full px-6 font-bold text-xs uppercase tracking-widest border-white/5 bg-white/5">Exportar Lista</Button>
                </div>
                <div className="space-y-4">
                  {topClients.map((client, index) => (
                    <motion.div 
                      key={index} 
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center justify-between p-6 bg-secondary/30 border border-white/5 rounded-[2rem] hover:bg-white/5 transition-all group"
                    >
                      <div className="flex items-center gap-5">
                        <div className="relative">
                           <Avatar className="w-14 h-14 border-2 border-primary/20 group-hover:scale-105 transition-transform">
                             <AvatarImage src={client.avatar} />
                             <AvatarFallback>{client.name.charAt(0)}</AvatarFallback>
                           </Avatar>
                           <div className="absolute -top-1 -right-1 w-6 h-6 bg-primary rounded-full border-2 border-background flex items-center justify-center text-[10px] font-bold text-white shadow-lg">
                              {index + 1}
                           </div>
                        </div>
                        <div>
                          <p className="text-lg font-bold text-foreground font-montserrat group-hover:text-primary transition-colors">{client.name}</p>
                          <span className="text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                             Nível {client.level}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-extrabold text-primary font-montserrat tracking-tighter flex items-center gap-2 justify-end">
                           {client.points}
                           <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
                        </p>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">Pontos Acumulados</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
              
              <div className="flex flex-col gap-8">
                <div className="bg-gradient-to-br from-primary to-primary-foreground/10 rounded-[3rem] p-10 relative overflow-hidden shadow-2xl shadow-primary/20 border border-primary/20 group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-white/20 transition-all" />
                  <div className="relative z-10">
                    <div className="w-16 h-16 bg-white/20 rounded-[2rem] flex items-center justify-center mb-6 backdrop-blur-md border border-white/30">
                       <Zap className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-extrabold text-white font-montserrat leading-tight mb-4">Programa de Pontos Automático</h3>
                    <p className="text-white/80 font-medium mb-8 leading-relaxed">
                      Recompense cada procedimento e incentive o retorno espontâneo dos seus pacientes.
                    </p>
                    <div className="space-y-4 mb-10">
                       <div className="flex items-center gap-3 p-4 bg-white/10 rounded-2xl border border-white/10">
                          <TrendingUp className="w-5 h-5 text-white" />
                          <p className="text-sm font-bold text-white uppercase tracking-widest">€1 = 1 Ponto</p>
                       </div>
                       <div className="flex items-center gap-3 p-4 bg-white/10 rounded-2xl border border-white/10">
                          <Gift className="w-5 h-5 text-white" />
                          <p className="text-sm font-bold text-white uppercase tracking-widest">1000 Pts = €50</p>
                       </div>
                    </div>
                    <Button variant="secondary" className="w-full rounded-full h-14 font-extrabold text-sm uppercase tracking-[0.2em] shadow-xl">Configurar Regras</Button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'vouchers' && (
            <div className="bg-card/40 backdrop-blur-xl border border-border/40 rounded-[3rem] p-10 ring-1 ring-primary/5">
              <div className="flex items-center justify-between mb-10">
                <h3 className="text-2xl font-extrabold text-foreground font-montserrat tracking-tight flex items-center gap-3">
                   <Ticket className="w-6 h-6 text-primary" />
                   Gestão de Vouchers
                </h3>
                <Button className="rounded-full h-11 px-6 shadow-lg shadow-primary/10 gap-2">
                  <Plus className="w-4 h-4" />
                  Gerar Código
                </Button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {vouchers.map((v, index) => (
                  <motion.div 
                    key={index} 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className="p-8 rounded-[2.5rem] bg-secondary/30 border border-white/5 relative overflow-hidden group hover:border-primary/20 transition-all"
                  >
                    <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-all" />
                    <div className="flex justify-between items-start mb-6">
                       <span className={`px-4 py-1.5 rounded-full text-[9px] font-bold uppercase tracking-widest border ${v.status === 'Ativo' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 'bg-white/5 text-muted-foreground border-white/10'}`}>
                          {v.status}
                       </span>
                       <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                             <Button variant="ghost" size="icon" className="rounded-full h-8 w-8 hover:bg-white/10">
                                <MoreHorizontal className="w-4 h-4" />
                             </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="rounded-2xl border-primary/10 p-2">
                             <DropdownMenuItem className="rounded-xl p-3 gap-3">
                                <Edit className="w-4 h-4 text-primary" />
                                <span className="font-bold text-xs uppercase tracking-widest">Editar</span>
                             </DropdownMenuItem>
                             <DropdownMenuItem className="rounded-xl p-3 gap-3 text-rose-500">
                                <Trash2 className="w-4 h-4" />
                                <span className="font-bold text-xs uppercase tracking-widest">Revogar</span>
                             </DropdownMenuItem>
                          </DropdownMenuContent>
                       </DropdownMenu>
                    </div>
                    <div className="space-y-4">
                       <div>
                          <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60 mb-1">Código Promocional</p>
                          <p className="text-2xl font-extrabold text-foreground font-mono tracking-widest group-hover:text-primary transition-colors">{v.code}</p>
                       </div>
                       <div className="flex items-end justify-between">
                          <div>
                             <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60 mb-1">Benefício</p>
                             <p className="text-xl font-bold text-foreground font-montserrat">{v.discount}</p>
                          </div>
                          <div className="text-right">
                             <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60 mb-1">Finalidade</p>
                             <p className="text-xs font-bold text-muted-foreground">{v.type}</p>
                          </div>
                       </div>
                    </div>
                    <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between">
                       <Button variant="ghost" className="rounded-full px-4 h-10 text-[10px] font-bold uppercase tracking-widest gap-2 hover:bg-primary/10 hover:text-primary">
                          <Send className="w-3.5 h-3.5" />
                          Enviar via WhatsApp
                       </Button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default Marketing;