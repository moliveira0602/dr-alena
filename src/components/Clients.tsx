import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Plus, Filter, MoreVertical, List, Grid, Star } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { useApp } from '@/lib/context/AppContext';

import ClientProfile from './clients/ClientProfile';
import NewClientForm from './clients/NewClientForm';

const Clients = () => {
  const { clients, addClient, updateClient, deleteClient } = useApp();
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('list');
  const [selectedClient, setSelectedClient] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  
  useEffect(() => {
    const handleOpenModal = () => setIsFormOpen(true);
    window.addEventListener('openAddClientModal', handleOpenModal);
    return () => window.removeEventListener('openAddClientModal', handleOpenModal);
  }, []);

  const handleAddClient = (newClientData) => {
    const newClient = {
      ...newClientData,
      id: Date.now(),
      status: 'Ativo',
      satisfaction: 5,
      avatar: `https://i.pravatar.cc/150?u=${newClientData.email}`,
      lastVisit: new Date().toISOString().split('T')[0],
      loyalty: { points: 0, level: 'Bronze', vouchers: [] },
      treatmentPlan: [], gallery: [], documents: [], history: [], exams: [],
    };
    addClient(newClient);
    setIsFormOpen(false);
    toast({ title: "✅ Cliente adicionado!", description: `${newClient.name} foi adicionado com sucesso.` });
  };
  
  const handleUpdateClient = (updatedClient) => {
    updateClient(updatedClient);
    setSelectedClient(updatedClient);
  }

  const handleDeleteClient = (clientId) => {
    deleteClient(clientId);
    setSelectedClient(null);
    toast({ title: "🗑️ Cliente apagado.", description: "O cliente foi removido da sua lista." });
  };


  const filteredClients = clients.filter(client =>
    client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (selectedClient) {
    return <ClientProfile client={selectedClient} onBack={() => setSelectedClient(null)} onSave={handleUpdateClient} onDelete={handleDeleteClient}/>;
  }

  return (
    <div className="space-y-8 pb-12">
      {/* Page Header */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        className="flex flex-col md:flex-row md:items-end justify-between gap-4"
      >
        <div>
          <h1 className="text-4xl font-extrabold tracking-[-0.05em] text-foreground font-montserrat">
            Ecossistema de Clientes
          </h1>
          <p className="text-muted-foreground mt-2 text-lg">
            Gestão centralizada de pacientes, protocolos e fidelização.
          </p>
        </div>
        <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
          <DialogTrigger asChild>
             <Button className="rounded-full px-8 h-12 shadow-xl shadow-primary/20 transition-all hover:scale-[1.02] active:scale-[0.98]">
               <Plus className="w-5 h-5 mr-2" /> 
               Adicionar Paciente
             </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px] rounded-[2rem] border-primary/10">
            <NewClientForm onSave={handleAddClient} onCancel={() => setIsFormOpen(false)} />
          </DialogContent>
        </Dialog>
      </motion.div>

      {/* Control Bar */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ delay: 0.1 }} 
        className="bg-card/30 backdrop-blur-md border border-border/50 rounded-full p-2 pl-6 flex flex-col md:flex-row items-center gap-4"
      >
        <div className="flex-1 relative w-full">
          <Search className="absolute left-0 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5 pointer-events-none" />
          <input
            type="text"
            placeholder="Pesquisar por nome, email ou protocolo..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-8 pr-4 py-2 bg-transparent border-none focus:ring-0 text-foreground placeholder:text-muted-foreground/40 text-sm"
          />
        </div>
        
        <div className="flex items-center gap-2 pr-1">
          <Button variant="ghost" className="rounded-full h-10 px-4 text-muted-foreground hover:text-foreground hover:bg-white/5">
            <Filter className="w-4 h-4 mr-2" /> 
            Filtros Avançados
          </Button>
          
          <div className="h-6 w-[1px] bg-border/50 mx-1 hidden md:block" />
          
          <div className="bg-background/50 rounded-full p-1 flex gap-1 border border-border/30">
            <Button 
              variant={viewMode === 'list' ? 'secondary' : 'ghost'} 
              size="icon" 
              className="w-8 h-8 rounded-full"
              onClick={() => setViewMode('list')}
            >
              <List className="w-4 h-4" />
            </Button>
            <Button 
              variant={viewMode === 'grid' ? 'secondary' : 'ghost'} 
              size="icon" 
              className="w-8 h-8 rounded-full"
              onClick={() => setViewMode('grid')}
            >
              <Grid className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Content Area */}
      <AnimatePresence mode="popLayout">
        {filteredClients.length > 0 ? (
          viewMode === 'list' ? (
            <motion.div 
              className="space-y-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {filteredClients.map((client, index) => (
                <motion.div
                  key={client.id}
                  layout
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.03 }}
                  className="bg-card/40 hover:bg-card border border-border/40 rounded-2xl p-4 transition-all duration-400 ease-framer ring-1 ring-primary/5 hover:ring-primary/20 cursor-pointer group flex items-center gap-6"
                  onClick={() => setSelectedClient(client)}
                >
                  <div className="relative">
                    <img src={client.avatar} className="w-12 h-12 rounded-full object-cover ring-2 ring-background group-hover:ring-primary/20 transition-all" alt="" />
                    <div className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-background ${client.status === 'Ativo' ? 'bg-success' : 'bg-muted'}`} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-foreground group-hover:text-primary transition-colors truncate">
                      {client.name}
                    </h3>
                    <p className="text-xs text-muted-foreground truncate">{client.email}</p>
                  </div>

                  <div className="hidden md:block w-32">
                    <p className="text-[11px] uppercase tracking-widest text-muted-foreground font-bold mb-1">Satisfação</p>
                    <div className="flex items-center gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-3 h-3 ${i < client.satisfaction ? 'text-warning fill-warning' : 'text-muted-foreground'}`} />
                      ))}
                    </div>
                  </div>

                  <div className="hidden lg:block w-40">
                    <p className="text-[11px] uppercase tracking-widest text-muted-foreground font-bold mb-1">Última Visita</p>
                    <p className="text-xs font-semibold tabular-nums">{client.lastVisit || 'Sem registo'}</p>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className={`px-4 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest border ${
                      client.status === 'Ativo' 
                        ? 'bg-success/5 text-success border-success/10' 
                        : 'bg-muted/10 text-muted-foreground border-border/20'
                    }`}>
                      {client.status}
                    </span>
                    <Button variant="ghost" size="icon" className="rounded-full opacity-0 group-hover:opacity-100 transition-opacity" onClick={(e) => e.stopPropagation()}>
                      <MoreVertical className="w-4 h-4 text-muted-foreground" />
                    </Button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {filteredClients.map((client, index) => (
                <motion.div
                  key={client.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.03 }}
                  className="bg-card/40 hover:bg-card border border-border/40 rounded-3xl p-6 transition-all duration-400 ease-framer ring-1 ring-primary/5 hover:ring-primary/20 cursor-pointer group relative overflow-hidden"
                  onClick={() => setSelectedClient(client)}
                >
                  <div className="absolute top-0 right-0 p-4">
                    <div className={`w-2 h-2 rounded-full ${client.status === 'Ativo' ? 'bg-success' : 'bg-muted'}`} />
                  </div>
                  
                  <div className="flex flex-col items-center text-center">
                    <div className="relative mb-4">
                      <img src={client.avatar} className="w-20 h-20 rounded-full object-cover ring-4 ring-background shadow-xl group-hover:scale-105 transition-transform duration-500" alt="" />
                    </div>
                    
                    <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors leading-tight mb-1">
                      {client.name}
                    </h3>
                    <p className="text-xs text-muted-foreground mb-4">{client.email}</p>
                    
                    <div className="grid grid-cols-2 w-full gap-2 mt-2">
                      <div className="bg-secondary/40 rounded-2xl p-3 border border-border/20">
                        <p className="text-[11px] uppercase tracking-widest text-muted-foreground font-bold mb-1">Nível</p>
                        <p className="text-xs font-bold text-primary">{client.loyalty?.level || 'Bronze'}</p>
                      </div>
                      <div className="bg-secondary/40 rounded-2xl p-3 border border-border/20">
                        <p className="text-[11px] uppercase tracking-widest text-muted-foreground font-bold mb-1">Pontos</p>
                        <p className="text-xs font-bold text-foreground">{client.loyalty?.points || 0}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )
        ) : (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center py-20 text-center"
          >
            <div className="w-20 h-20 bg-secondary/50 rounded-full flex items-center justify-center mb-6 border border-border/30">
              <Search className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-bold text-foreground mb-2">{searchTerm ? 'Nenhum paciente encontrado' : 'Ainda não há pacientes'}</h3>
            <p className="text-muted-foreground max-w-xs">
              {searchTerm ? `Não encontramos resultados para "${searchTerm}". Tente ajustar os termos da sua pesquisa.` : 'Use “Adicionar Paciente” para criar a primeira ficha.'}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Clients;