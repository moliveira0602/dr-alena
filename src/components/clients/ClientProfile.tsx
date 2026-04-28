import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, Star, ArrowLeft, FileText, Image as ImageIcon, Edit, Upload, Calendar as Timeline, CheckCircle, Clock, Trash2, Save, Ticket, Download, MoreVertical, Plus, Filter, FilePlus } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import jsPDF from 'jspdf';
import ExamForm from './ExamForm';
import { Client } from '@/lib/context/AppContext';

interface ClientProfileProps {
  client: Client;
  onBack: () => void;
  onSave: (client: Client) => void;
  onDelete: (id: number) => void;
}

const ClientProfile: React.FC<ClientProfileProps> = ({ client, onBack, onSave, onDelete }) => {
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [editedClient, setEditedClient] = useState(client);
  const [isExamFormOpen, setIsExamFormOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [statusFilters, setStatusFilters] = useState({ completed: true, scheduled: true, recommended: true });
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const toggleStatusFilter = (key) => {
    setStatusFilters(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const filteredTimeline = (editedClient.treatmentPlan || []).filter(item => {
    const allowedStatus = statusFilters[item.status] === true;
    if (!allowedStatus) return false;
    const itemDate = new Date(item.date);
    if (dateFrom && itemDate < new Date(dateFrom)) return false;
    if (dateTo && itemDate > new Date(dateTo)) return false;
    if (searchTerm && !item.treatment.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    return true;
  });

  const [newItem, setNewItem] = useState({
    date: new Date().toISOString().slice(0, 10),
    treatment: '',
    status: 'scheduled',
    notes: ''
  });

  const handleAddTimelineItem = () => {
    if (!newItem.treatment || !newItem.date) {
      toast({ title: 'Preencha pelo menos Data e Tratamento.' });
      return;
    }
    const updatedClient = {
      ...editedClient,
      treatmentPlan: [...(editedClient.treatmentPlan || []), newItem]
    };
    setEditedClient(updatedClient);
    onSave(updatedClient);
    toast({ title: 'Item adicionado à Linha do Tempo!' });
    setIsAddOpen(false);
    setNewItem({ date: new Date().toISOString().slice(0, 10), treatment: '', status: 'scheduled', notes: '' });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditedClient(prev => ({...prev, [name]: value}));
  };
  
  const handleSave = () => {
    onSave(editedClient);
    setIsEditing(false);
    toast({ title: '✅ Sucesso!', description: 'Dados do cliente atualizados.' });
  };
  
  const handleSaveExam = (newExam) => {
    const updatedClient = { ...editedClient, exams: [...(editedClient.exams || []), newExam] };
    setEditedClient(updatedClient);
    onSave(updatedClient);
    setIsExamFormOpen(false);
    toast({ title: '✅ Exame adicionado!', description: `O código do exame é: ${newExam.id}` });
  };

  const handleDownloadExam = (exam) => {
    const doc = new jsPDF();
    
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(18);
    doc.text('Clínica Dr. Alena', 105, 20, { align: 'center' });
    
    doc.setFontSize(12);
    doc.setFont('helvetica', 'normal');
    doc.text('Av. da Liberdade, 123, 1250-140 Lisboa', 105, 28, { align: 'center' });
    
    doc.setLineWidth(0.5);
    doc.line(20, 35, 190, 35);

    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.text('Relatório de Exame', 20, 45);

    doc.setFontSize(12);
    doc.setFont('helvetica', 'normal');
    doc.text(`Cliente: ${client.name}`, 20, 60);
    doc.text(`Data do Exame: ${new Date(exam.date).toLocaleDateString('pt-PT')}`, 20, 67);
    doc.text(`Código do Exame: ${exam.id}`, 190, 60, { align: 'right' });

    doc.setFont('helvetica', 'bold');
    doc.text('Título:', 20, 80);
    doc.setFont('helvetica', 'normal');
    doc.text(exam.title, 40, 80);

    doc.setFont('helvetica', 'bold');
    doc.text('Resultados:', 20, 90);
    doc.setFont('helvetica', 'normal');
    const resultsText = doc.splitTextToSize(exam.results, 170);
    doc.text(resultsText, 20, 97);

    const finalY = 97 + (resultsText.length * 7);

    doc.setFont('helvetica', 'bold');
    doc.text(`Profissional Responsável:`, 20, finalY + 10);
    doc.setFont('helvetica', 'normal');
    doc.text(exam.professional, 75, finalY + 10);

    doc.save(`exame_${exam.id}.pdf`);
    toast({ title: '📄 Download iniciado!', description: 'O PDF do exame está a ser descarregado.' });
  };

  const handleFeatureClick = () => {
    toast({
      title: "🚧 Funcionalidade em desenvolvimento!",
      description: "Pode solicitar esta funcionalidade no seu próximo prompt! 🚀"
    });
  };

  return (
    <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}>
      <Dialog open={isExamFormOpen} onOpenChange={setIsExamFormOpen}>
        <DialogContent>
          <ExamForm onSave={handleSaveExam} onCancel={() => setIsExamFormOpen(false)} clientName={client.name} />
        </DialogContent>
      </Dialog>

      <Dialog open={isFilterOpen} onOpenChange={setIsFilterOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Filtros da Linha do Tempo</DialogTitle>
            <DialogDescription>Refine os eventos por status, período e texto.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <div>
              <p className="font-medium mb-2">Status</p>
              <div className="flex flex-wrap gap-2">
                <Button variant={statusFilters.completed ? 'default' : 'outline'} size="sm" className="rounded-full px-4" onClick={() => toggleStatusFilter('completed')}>Concluído</Button>
                <Button variant={statusFilters.scheduled ? 'default' : 'outline'} size="sm" className="rounded-full px-4" onClick={() => toggleStatusFilter('scheduled')}>Agendado</Button>
                <Button variant={statusFilters.recommended ? 'default' : 'outline'} size="sm" className="rounded-full px-4" onClick={() => toggleStatusFilter('recommended')}>Recomendado</Button>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <Label htmlFor="dateFrom">De</Label>
                <Input id="dateFrom" type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} className="rounded-full px-4" />
              </div>
              <div>
                <Label htmlFor="dateTo">Até</Label>
                <Input id="dateTo" type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} className="rounded-full px-4" />
              </div>
            </div>
            <div>
              <Label htmlFor="searchTerm">Pesquisar por tratamento</Label>
              <Input id="searchTerm" placeholder="Ex.: Botox" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="rounded-full px-4" />
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="ghost" className="rounded-full">Fechar</Button>
            </DialogClose>
            <Button variant="secondary" className="rounded-full px-6" onClick={() => { setStatusFilters({ completed: true, scheduled: true, recommended: true }); setDateFrom(''); setDateTo(''); setSearchTerm(''); }}>Limpar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Adicionar Evento</DialogTitle>
            <DialogDescription>Crie um novo item na linha do tempo.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <Label htmlFor="newDate">Data</Label>
                <Input id="newDate" type="date" value={newItem.date} onChange={(e) => setNewItem(prev => ({ ...prev, date: e.target.value }))} className="rounded-full px-4" />
              </div>
              <div>
                <Label htmlFor="newStatus">Status</Label>
                <select id="newStatus" className="w-full rounded-full border border-input bg-background px-4 py-2 text-sm focus:ring-2 focus:ring-primary/20 transition-all outline-none" value={newItem.status} onChange={(e) => setNewItem(prev => ({ ...prev, status: e.target.value }))}>
                  <option value="scheduled">Agendado</option>
                  <option value="completed">Concluído</option>
                  <option value="recommended">Recomendado</option>
                </select>
              </div>
            </div>
            <div>
              <Label htmlFor="newTreatment">Tratamento</Label>
              <Input id="newTreatment" placeholder="Ex.: Botox" value={newItem.treatment} onChange={(e) => setNewItem(prev => ({ ...prev, treatment: e.target.value }))} className="rounded-full px-4" />
            </div>
            <div>
              <Label htmlFor="newNotes">Notas</Label>
              <Textarea id="newNotes" placeholder="Detalhes adicionais" value={newItem.notes} onChange={(e) => setNewItem(prev => ({ ...prev, notes: e.target.value }))} />
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="ghost" className="rounded-full">Cancelar</Button>
            </DialogClose>
            <Button onClick={handleAddTimelineItem} className="rounded-full px-8 shadow-lg shadow-primary/20">Guardar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <div className="flex items-center mb-8">
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={onBack} 
          className="mr-4 rounded-full w-12 h-12 bg-card/40 border border-border/30 hover:bg-card hover:scale-105 transition-all"
        >
          <ArrowLeft className="h-6 w-6" />
        </Button>
        <div>
          <h1 className="text-3xl font-extrabold tracking-[-0.05em] font-montserrat">Protocolo do Paciente</h1>
          <p className="text-muted-foreground text-sm">Visualização detalhada e gestão de histórico clínico.</p>
        </div>
      </div>

      {/* Profile Header Card */}
      <div className="bg-card/40 backdrop-blur-xl border border-border/40 rounded-[2.5rem] p-8 mb-8 ring-1 ring-primary/5 shadow-2xl shadow-primary/5 relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-32 -mt-32 transition-colors group-hover:bg-primary/10" />
        
        <div className="relative flex flex-col lg:flex-row items-center lg:items-start gap-8">
          <div className="relative">
            <img 
              src={editedClient.avatar} 
              className="w-32 h-32 rounded-[2rem] object-cover ring-4 ring-background shadow-2xl group-hover:scale-105 transition-transform duration-700" 
              alt="" 
            />
            <div className={`absolute -bottom-2 -right-2 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border shadow-lg ${
              editedClient.status === 'Ativo' 
                ? 'bg-success text-white border-success' 
                : 'bg-muted text-muted-foreground border-border'
            }`}>
              {editedClient.status}
            </div>
          </div>

          <div className="flex-1 text-center lg:text-left">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-4">
              <div>
                {isEditing ? (
                   <input 
                    name="name" 
                    value={editedClient.name} 
                    onChange={handleInputChange} 
                    className="text-4xl font-extrabold text-foreground bg-transparent border-b-2 border-primary/50 focus:outline-none font-montserrat tracking-tight"
                  />
                ) : (
                  <h2 className="text-4xl font-extrabold text-foreground tracking-tight font-montserrat">{editedClient.name}</h2>
                )}
                
                <div className="flex flex-wrap justify-center lg:justify-start items-center gap-4 text-muted-foreground mt-2">
                  <span className="flex items-center text-sm"><Mail className="w-4 h-4 mr-2 text-primary/60" /> {editedClient.email}</span>
                  <span className="flex items-center text-sm"><Phone className="w-4 h-4 mr-2 text-primary/60" /> {editedClient.phone}</span>
                </div>
              </div>

              <div className="flex flex-wrap justify-center gap-2">
                <Button variant="outline" onClick={() => window.open(`tel:${editedClient.phone}`)} className="rounded-full h-11 px-6 border-border/40 hover:bg-white/5">
                  <Phone className="w-4 h-4 mr-2" /> Contactar
                </Button>
                {isEditing ? (
                   <Button onClick={handleSave} className="rounded-full h-11 px-8 shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all">
                     <Save className="w-4 h-4 mr-2" /> Guardar Alterações
                   </Button>
                ) : (
                  <Button onClick={() => setIsEditing(true)} className="rounded-full h-11 px-8 border-border/40 hover:bg-white/5">
                    <Edit className="w-4 h-4 mr-2" /> Editar Protocolo
                  </Button>
                )}
                
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="ghost" size="icon" className="rounded-full h-11 w-11 text-destructive hover:bg-destructive/10">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="rounded-[2rem] border-destructive/20">
                    <DialogHeader>
                      <DialogTitle className="text-2xl font-bold font-montserrat">Eliminar Paciente</DialogTitle>
                      <DialogDescription>
                        Esta ação é irreversível e apagará todo o histórico clínico de {client.name}.
                      </DialogDescription>
                    </DialogHeader>
                    <DialogFooter className="gap-2">
                      <DialogClose asChild><Button variant="ghost" className="rounded-full px-6">Cancelar</Button></DialogClose>
                      <Button variant="destructive" className="rounded-full px-6" onClick={() => onDelete(client.id)}>Confirmar Eliminação</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
              <div className="bg-background/40 rounded-2xl p-4 border border-border/20">
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold mb-1">Última Visita</p>
                <p className="text-sm font-bold flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-success" /> 
                  {new Date(editedClient.lastVisit).toLocaleDateString('pt-PT')}
                </p>
              </div>
              <div className="bg-background/40 rounded-2xl p-4 border border-border/20">
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold mb-1">Próxima Consulta</p>
                <p className="text-sm font-bold flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-info" /> 
                  {new Date(editedClient.nextAppointment).toLocaleDateString('pt-PT')}
                </p>
              </div>
              <div className="bg-background/40 rounded-2xl p-4 border border-border/20">
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold mb-1">Fidelização</p>
                <p className="text-sm font-bold flex items-center gap-2">
                  <Star className="w-3.5 h-3.5 text-warning fill-warning" /> 
                  {editedClient.loyalty?.level || 'Bronze'}
                </p>
              </div>
              <div className="bg-background/40 rounded-2xl p-4 border border-border/20">
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold mb-1">Pontos Acumulados</p>
                <p className="text-sm font-bold">{editedClient.loyalty?.points || 0} pts</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Tabs defaultValue="timeline" className="w-full">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <TabsList className="rounded-full p-1.5 flex items-center gap-1 bg-card/40 border border-border/30 h-auto overflow-x-auto no-scrollbar">
            <TabsTrigger value="timeline" className="rounded-full px-6 py-2.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-xl shadow-primary/20 transition-all text-sm font-bold">Tratamentos</TabsTrigger>
            <TabsTrigger value="exams" className="rounded-full px-6 py-2.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-xl shadow-primary/20 transition-all text-sm font-bold">Exames</TabsTrigger>
            <TabsTrigger value="gallery" className="rounded-full px-6 py-2.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-xl shadow-primary/20 transition-all text-sm font-bold">Galeria</TabsTrigger>
            <TabsTrigger value="history" className="rounded-full px-6 py-2.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-xl shadow-primary/20 transition-all text-sm font-bold">Financeiro</TabsTrigger>
            <TabsTrigger value="documents" className="rounded-full px-6 py-2.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-xl shadow-primary/20 transition-all text-sm font-bold">Documentos</TabsTrigger>
          </TabsList>
          
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="rounded-full px-4 h-10 hover:bg-white/5" onClick={() => setIsFilterOpen(true)}>
              <Filter className="w-4 h-4 mr-2" /> Filtrar
            </Button>
            <Button className="rounded-full px-6 h-10 shadow-lg shadow-primary/20" onClick={() => setIsAddOpen(true)}>
              <Plus className="w-4 h-4 mr-2" /> Novo Evento
            </Button>
          </div>
        </div>
        
        <TabsContent value="timeline" className="mt-0 focus-visible:outline-none">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="relative pl-12 space-y-8">
                <div className="absolute left-[23px] top-2 bottom-2 w-[2px] bg-gradient-to-b from-primary/40 via-primary/10 to-transparent" />
                
                {filteredTimeline.length > 0 ? (
                  filteredTimeline.map((item, index) => (
                    <motion.div 
                      key={index} 
                      initial={{ opacity: 0, x: -10 }} 
                      animate={{ opacity: 1, x: 0 }} 
                      transition={{ delay: 0.05 * index }} 
                      className="relative group"
                    >
                      <div className={`absolute -left-12 top-0 w-12 h-12 rounded-full flex items-center justify-center ring-4 ring-background z-10 transition-transform group-hover:scale-110 ${
                        item.status === 'completed' ? 'bg-success/20 text-success' : 
                        item.status === 'scheduled' ? 'bg-info/20 text-info' : 'bg-warning/20 text-warning'
                      }`}>
                        {item.status === 'completed' ? <CheckCircle size={20}/> : 
                         item.status === 'scheduled' ? <Clock size={20}/> : <Star size={20}/>}
                      </div>
                      
                      <div className="bg-card/40 hover:bg-card border border-border/40 rounded-3xl p-6 transition-all duration-400 ease-framer ring-1 ring-primary/5 hover:ring-primary/20">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                          <div>
                            <h4 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">{item.treatment}</h4>
                            <p className="text-sm text-muted-foreground flex items-center gap-2 mt-1">
                              <Timeline size={14} className="text-primary/60" />
                              {new Date(item.date).toLocaleDateString('pt-PT', { day: '2-digit', month: 'long', year: 'numeric' })}
                            </p>
                          </div>
                          <span className={`w-fit px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border ${
                            item.status === 'completed' ? 'text-success bg-success/5 border-success/10' : 
                            item.status === 'scheduled' ? 'text-info bg-info/5 border-info/10' : 
                            'text-warning bg-warning/5 border-warning/10'
                          }`}>
                            {item.status === 'completed' ? 'Concluído' : item.status === 'scheduled' ? 'Agendado' : 'Recomendado'}
                          </span>
                        </div>
                        {item.notes && (
                          <div className="bg-secondary/30 rounded-2xl p-4 border border-border/20">
                            <p className="text-sm text-muted-foreground leading-relaxed italic">"{item.notes}"</p>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <div className="py-12 text-center bg-card/20 border border-dashed border-border/40 rounded-[2rem]">
                    <p className="text-muted-foreground">Nenhum evento registado para este período.</p>
                  </div>
                )}
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="bg-card/40 border border-border/40 rounded-[2rem] p-6 ring-1 ring-primary/5">
                <h4 className="text-lg font-bold mb-4 font-montserrat">Resumo Clínico</h4>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 rounded-2xl bg-secondary/30">
                    <span className="text-sm text-muted-foreground">Total de Visitas</span>
                    <span className="font-bold">{editedClient.history?.length || 0}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 rounded-2xl bg-secondary/30">
                    <span className="text-sm text-muted-foreground">Tratamentos Ativos</span>
                    <span className="font-bold text-primary">{filteredTimeline.filter(i => i.status === 'scheduled').length}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 rounded-2xl bg-secondary/30">
                    <span className="text-sm text-muted-foreground">Satisfação Média</span>
                    <div className="flex items-center gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-3 h-3 ${i < editedClient.satisfaction ? 'text-warning fill-warning' : 'text-muted-foreground/20'}`} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="exams" className="mt-0 focus-visible:outline-none">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {(editedClient.exams || []).map((exam, index) => (
              <motion.div 
                key={exam.id} 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.05 * index }}
                className="bg-card/40 hover:bg-card border border-border/40 rounded-[2rem] p-6 transition-all duration-400 ease-framer ring-1 ring-primary/5 hover:ring-primary/20 group"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                    <FileText size={24} />
                  </div>
                  <Button variant="ghost" size="icon" className="rounded-full" onClick={() => handleDownloadExam(exam)}>
                    <Download className="w-5 h-5 text-muted-foreground hover:text-primary" />
                  </Button>
                </div>
                <h4 className="text-xl font-bold mb-1">{exam.title}</h4>
                <p className="text-xs text-muted-foreground mb-4">
                  {new Date(exam.date).toLocaleDateString('pt-PT')} • Ref: {exam.id}
                </p>
                <div className="bg-secondary/30 rounded-2xl p-4 border border-border/20 mb-4 h-24 overflow-y-auto no-scrollbar">
                  <p className="text-sm text-muted-foreground">{exam.results}</p>
                </div>
                <Button variant="outline" className="w-full rounded-full border-border/40 hover:bg-white/5" onClick={() => handleDownloadExam(exam)}>
                  Visualizar Laudo
                </Button>
              </motion.div>
            ))}
            
            <motion.button 
              onClick={() => setIsExamFormOpen(true)}
              className="border-2 border-dashed border-border/40 rounded-[2rem] p-8 flex flex-col items-center justify-center gap-4 text-muted-foreground hover:border-primary/40 hover:text-primary transition-all group"
            >
              <div className="w-16 h-16 rounded-full bg-secondary/50 flex items-center justify-center group-hover:scale-110 transition-transform">
                <FilePlus size={32} />
              </div>
              <p className="font-bold">Registar Novo Exame</p>
            </motion.button>
          </div>
        </TabsContent>

        <TabsContent value="gallery" className="mt-0 focus-visible:outline-none">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {editedClient.gallery?.map((img, index) => (
              <Dialog key={img.id}>
                <DialogTrigger asChild>
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.03 }}
                    whileHover={{ y: -5 }} 
                    className="relative aspect-square rounded-[2rem] overflow-hidden cursor-pointer group ring-1 ring-primary/5 shadow-xl"
                  >
                    <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={img.type} src="https://images.unsplash.com/photo-1595872018818-97555653a011" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                      <p className="text-white font-bold capitalize text-lg">{img.type}</p>
                      <p className="text-white/60 text-xs">{new Date().toLocaleDateString('pt-PT')}</p>
                    </div>
                  </motion.div>
                </DialogTrigger>
                <DialogContent className="max-w-4xl p-0 bg-transparent border-none">
                  <div className="relative group">
                    <img className="w-full rounded-[2.5rem] shadow-2xl" alt={img.type} src="https://images.unsplash.com/photo-1595872018818-97555653a011" />
                    <div className="absolute top-6 left-6 bg-black/40 backdrop-blur-md px-6 py-2 rounded-full border border-white/10">
                      <p className="text-white font-bold capitalize">{img.type}</p>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            ))}
            
            <button 
              onClick={handleFeatureClick}
              className="border-2 border-dashed border-border/40 rounded-[2rem] aspect-square flex flex-col items-center justify-center gap-4 text-muted-foreground hover:border-primary/40 hover:text-primary transition-all group"
            >
              <div className="w-16 h-16 rounded-full bg-secondary/50 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Upload size={32} />
              </div>
              <p className="font-bold">Upload Imagem</p>
            </button>
          </div>
        </TabsContent>
        
        <TabsContent value="history" className="mt-0 focus-visible:outline-none">
          <div className="bg-card/40 border border-border/40 rounded-[2rem] overflow-hidden">
            <div className="p-8 border-b border-border/20 flex items-center justify-between">
              <h3 className="text-2xl font-bold font-montserrat">Histórico de Transações</h3>
              <div className="bg-success/10 text-success px-6 py-2 rounded-full border border-success/20">
                <p className="text-xs font-bold uppercase tracking-widest mb-0.5">Total Investido</p>
                <p className="text-xl font-bold">€{editedClient.history?.reduce((acc, curr) => acc + parseFloat(curr.amount.replace('€', '').replace(',', '.')), 0).toFixed(2).replace('.', ',')}</p>
              </div>
            </div>
            <div className="divide-y divide-border/20">
              {editedClient.history?.map((item, index) => (
                <div key={index} className="p-6 hover:bg-white/5 transition-colors flex items-center justify-between group">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-secondary/50 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Clock size={20} className="text-muted-foreground" />
                    </div>
                    <div>
                      <p className="font-bold text-lg">{item.description}</p>
                      <p className="text-sm text-muted-foreground">{new Date(item.date).toLocaleDateString('pt-PT', { day: '2-digit', month: 'long', year: 'numeric' })}</p>
                    </div>
                  </div>
                  <p className="text-xl font-bold text-success font-montserrat">{item.amount}</p>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="documents" className="mt-0 focus-visible:outline-none">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {editedClient.documents?.map((doc, index) => (
              <motion.div 
                key={doc.id} 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-card/40 hover:bg-card border border-border/40 rounded-[2rem] p-6 transition-all duration-400 ease-framer ring-1 ring-primary/5 hover:ring-primary/20 flex items-center justify-between group"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-500 group-hover:scale-110 transition-transform">
                    <FileText size={28} />
                  </div>
                  <div className="min-w-0">
                    <p className="font-bold text-lg truncate">{doc.name}</p>
                    <p className="text-xs text-muted-foreground">PDF • {new Date(doc.date).toLocaleDateString('pt-PT')}</p>
                  </div>
                </div>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <MoreVertical className="w-5 h-5 text-muted-foreground" />
                </Button>
              </motion.div>
            ))}
            
            <button 
              onClick={handleFeatureClick}
              className="border-2 border-dashed border-border/40 rounded-[2rem] p-6 flex items-center justify-center gap-4 text-muted-foreground hover:border-primary/40 hover:text-primary transition-all group h-26"
            >
              <div className="w-12 h-12 rounded-full bg-secondary/50 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Upload size={24} />
              </div>
              <p className="font-bold">Carregar Documento</p>
            </button>
          </div>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
};

export default ClientProfile;
