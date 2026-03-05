import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Megaphone, Mail, Star, Ticket, Plus, Send, Edit, Trash2 } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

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
    { name: 'Juliana Costa', avatar: 'https://images.unsplash.com/photo-1669334177298-c6dc4120a10a', points: 1250 },
    { name: 'Ana Carolina', avatar: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e', points: 980 },
    { name: 'Fernanda Lima', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2', points: 850 },
];

const CampaignDialog = ({ campaign, onSave, onClose }) => {
    const [formData, setFormData] = useState(campaign || { name: '', type: 'Email', status: 'Rascunho' });
    const handleSave = () => onSave({ ...formData, id: formData.id || Date.now() });

    return (
        <DialogContent>
            <DialogHeader><DialogTitle>{campaign ? 'Editar' : 'Nova'} Campanha</DialogTitle></DialogHeader>
            <div className="space-y-4 py-4">
                <div><Label htmlFor="c-name">Nome</Label><Input id="c-name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} /></div>
                <div><Label htmlFor="c-type">Tipo</Label><Select value={formData.type} onValueChange={value => setFormData({...formData, type: value})}><SelectTrigger><SelectValue/></SelectTrigger><SelectContent><SelectItem value="Email">Email</SelectItem><SelectItem value="SMS">SMS</SelectItem></SelectContent></Select></div>
            </div>
            <DialogFooter><Button variant="ghost" onClick={onClose}>Cancelar</Button><Button onClick={handleSave}>Guardar</Button></DialogFooter>
        </DialogContent>
    );
};

const VoucherDialog = ({ voucher, onSave, onClose }) => {
    const [formData, setFormData] = useState(voucher || { code: '', type: 'Desconto', discount: '', status: 'Ativo' });
    const handleSave = () => onSave({ ...formData, id: formData.id || Date.now() });

    return (
        <DialogContent>
            <DialogHeader><DialogTitle>{voucher ? 'Editar' : 'Novo'} Voucher</DialogTitle></DialogHeader>
            <div className="space-y-4 py-4">
                <div><Label htmlFor="v-code">Código</Label><Input id="v-code" value={formData.code} onChange={e => setFormData({...formData, code: e.target.value})} /></div>
                <div><Label htmlFor="v-type">Tipo</Label><Input id="v-type" value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})} /></div>
                <div><Label htmlFor="v-discount">Desconto</Label><Input id="v-discount" value={formData.discount} onChange={e => setFormData({...formData, discount: e.target.value})} placeholder="ex: 15% ou €20"/></div>
                <div><Label htmlFor="v-status">Status</Label><Select value={formData.status} onValueChange={value => setFormData({...formData, status: value})}><SelectTrigger><SelectValue/></SelectTrigger><SelectContent><SelectItem value="Ativo">Ativo</SelectItem><SelectItem value="Expirado">Expirado</SelectItem></SelectContent></Select></div>
            </div>
            <DialogFooter><Button variant="ghost" onClick={onClose}>Cancelar</Button><Button onClick={handleSave}>Guardar</Button></DialogFooter>
        </DialogContent>
    );
};


const Marketing = ({ setActiveSection }) => {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('campaigns');

  const [campaigns, setCampaigns] = useState(() => JSON.parse(localStorage.getItem('crmCampaigns')) || initialCampaignsData);
  const [vouchers, setVouchers] = useState(() => JSON.parse(localStorage.getItem('crmVouchers')) || initialVouchersData);
  
  useEffect(() => localStorage.setItem('crmCampaigns', JSON.stringify(campaigns)), [campaigns]);
  useEffect(() => localStorage.setItem('crmVouchers', JSON.stringify(vouchers)), [vouchers]);

  const [isCampaignDialogOpen, setCampaignDialogOpen] = useState(false);
  const [editingCampaign, setEditingCampaign] = useState(null);
  const [isVoucherDialogOpen, setVoucherDialogOpen] = useState(false);
  const [editingVoucher, setEditingVoucher] = useState(null);

  const handleSaveCampaign = (data) => {
    setCampaigns(prev => editingCampaign ? prev.map(c => c.id === data.id ? data : c) : [...prev, data]);
    toast({ title: '✅ Campanha guardada!' });
    setCampaignDialogOpen(false);
  };

  const handleDeleteCampaign = (id) => {
    setCampaigns(prev => prev.filter(c => c.id !== id));
    toast({ title: '🗑️ Campanha apagada.' });
  };
  
  const handleSaveVoucher = (data) => {
    setVouchers(prev => editingVoucher ? prev.map(v => v.id === data.id ? data : v) : [...prev, data]);
    toast({ title: '✅ Voucher guardado!' });
    setVoucherDialogOpen(false);
  };
  
  const handleDeleteVoucher = (id) => {
    setVouchers(prev => prev.filter(v => v.id !== id));
    toast({ title: '🗑️ Voucher apagado.' });
  };


  const tabs = [
    { id: 'campaigns', label: 'Campanhas', icon: Mail },
    { id: 'loyalty', label: 'Fidelidade', icon: Star },
    { id: 'vouchers', label: 'Vouchers', icon: Ticket },
  ];

  const CampaignsTabContent = () => (
    <div className="metric-card rounded-2xl p-6">
        <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold">Gerir Campanhas</h3>
            <Button onClick={() => { setEditingCampaign(null); setCampaignDialogOpen(true); }}>
                <Plus className="w-4 h-4 mr-2" />
                Nova Campanha
            </Button>
        </div>
        <div className="overflow-x-auto">
            <table className="w-full text-left">
                <thead><tr className="border-b"><th className="p-4 font-semibold">Nome</th><th className="p-4 font-semibold">Tipo</th><th className="p-4 font-semibold">Status</th><th className="p-4 font-semibold">Taxa de Abertura</th><th className="p-4 font-semibold text-right">Ações</th></tr></thead>
                <tbody>
                    {campaigns.map(c => (
                        <tr key={c.id} className="border-b last:border-0 hover:bg-secondary/50">
                            <td className="p-4 font-medium">{c.name}</td>
                            <td className="p-4 text-muted-foreground">{c.type}</td>
                            <td className="p-4"><span className={`px-2 py-1 text-xs font-medium rounded-full ${c.status === 'Enviada' ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'}`}>{c.status}</span></td> {/* Usando as novas cores semânticas */}
                            <td className="p-4 font-semibold">{c.openRate}</td>
                            <td className="p-4 text-right">
                                <Button variant="ghost" size="icon" onClick={() => toast({title: "Simulando envio..."})}><Send className="w-4 h-4"/></Button>
                                <Button variant="ghost" size="icon" onClick={() => { setEditingCampaign(c); setCampaignDialogOpen(true); }}><Edit className="w-4 h-4"/></Button>
                                <Button variant="ghost" size="icon" onClick={() => handleDeleteCampaign(c.id)}><Trash2 className="w-4 h-4 text-destructive"/></Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
  );

  const LoyaltyTabContent = () => (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 metric-card rounded-2xl p-6">
              <h3 className="text-xl font-bold mb-4">Top Clientes Fidelidade</h3>
              <div className="space-y-4">
                  {topClients.map((client, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-secondary rounded-lg">
                          <div className="flex items-center gap-4">
                              <Avatar><AvatarImage src={client.avatar} /><AvatarFallback>{client.name.charAt(0)}</AvatarFallback></Avatar>
                              <p className="font-semibold">{client.name}</p>
                          </div>
                          <p className="font-bold text-primary flex items-center gap-2">{client.points} <Star className="w-4 h-4 text-warning fill-current"/></p> {/* Usando a nova cor semântica */}
                      </div>
                  ))}
              </div>
          </div>
          <div className="metric-card rounded-2xl p-6 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2"><Star className="w-5 h-5"/> Programa de Pontos</h3>
              <p className="text-sm opacity-90 mb-4">Recompense os seus clientes mais leais e incentive o retorno.</p>
              <div className="space-y-3 text-sm">
                  <p><strong>Regra:</strong> €1 gasto = 1 ponto</p>
                  <p><strong>Recompensa:</strong> 1000 pontos = €50 de desconto</p>
              </div>
              <Button variant="secondary" className="w-full mt-6" onClick={() => setActiveSection('settings')}>Configurar Programa</Button>
          </div>
      </div>
  );

  const VouchersTabContent = () => (
    <div className="metric-card rounded-2xl p-6">
        <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold">Gerir Vouchers</h3>
            <Button onClick={() => { setEditingVoucher(null); setVoucherDialogOpen(true); }}>
                <Plus className="w-4 h-4 mr-2" />
                Novo Voucher
            </Button>
        </div>
        <div className="overflow-x-auto">
            <table className="w-full text-left">
                <thead><tr className="border-b"><th className="p-4 font-semibold">Código</th><th className="p-4 font-semibold">Tipo</th><th className="p-4 font-semibold">Desconto</th><th className="p-4 font-semibold">Status</th><th className="p-4 font-semibold text-right">Ações</th></tr></thead>
                <tbody>
                    {vouchers.map(v => (
                        <tr key={v.id} className="border-b last:border-0 hover:bg-secondary/50">
                            <td className="p-4 font-mono text-primary font-bold">{v.code}</td>
                            <td className="p-4 text-muted-foreground">{v.type}</td>
                            <td className="p-4 font-semibold">{v.discount}</td>
                            <td className="p-4"><span className={`px-2 py-1 text-xs font-medium rounded-full ${v.status === 'Ativo' ? 'bg-success/10 text-success' : 'bg-muted/10 text-muted-foreground'}`}>{v.status}</span></td> {/* Usando as novas cores semânticas */}
                            <td className="p-4 text-right">
                                <Button variant="ghost" size="icon" onClick={() => { setEditingVoucher(v); setVoucherDialogOpen(true); }}><Edit className="w-4 h-4"/></Button>
                                <Button variant="ghost" size="icon" onClick={() => handleDeleteVoucher(v.id)}><Trash2 className="w-4 h-4 text-destructive"/></Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'campaigns': return <CampaignsTabContent />;
      case 'loyalty': return <LoyaltyTabContent />;
      case 'vouchers': return <VouchersTabContent />;
      default: return null;
    }
  };

  return (
    <div className="space-y-8">
      <Dialog open={isCampaignDialogOpen} onOpenChange={setCampaignDialogOpen}>
        <CampaignDialog campaign={editingCampaign} onSave={handleSaveCampaign} onClose={() => setCampaignDialogOpen(false)} />
      </Dialog>
      <Dialog open={isVoucherDialogOpen} onOpenChange={setVoucherDialogOpen}>
        <VoucherDialog voucher={editingVoucher} onSave={handleSaveVoucher} onClose={() => setVoucherDialogOpen(false)} />
      </Dialog>

      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold gradient-text">Marketing e Fidelização</h1>
        <p className="text-muted-foreground mt-1">Fortaleça o relacionamento com os seus clientes e impulsione o crescimento.</p>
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

export default Marketing;