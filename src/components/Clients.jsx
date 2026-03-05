import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Plus, Filter, MoreVertical, Phone, Mail, User, Star, List, Grid, ArrowLeft, Heart, FileText, Image as ImageIcon, Edit, Upload, Calendar as Timeline, CheckCircle, Clock, Trash2, Save, Camera, Ticket, Megaphone, FilePlus, Download } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import jsPDF from 'jspdf';

const initialClients = [
  {
    id: 1,
    name: 'Ana Carolina Silva',
    email: 'ana.silva@email.com',
    phone: '+351 912 345 678',
    lastVisit: '2025-09-10',
    nextAppointment: '2025-09-22',
    status: 'Ativo',
    satisfaction: 5,
    avatar: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e',
    loyalty: {
        points: 980,
        level: 'Ouro',
        vouchers: [
            { id: 1, code: 'NIVER2025', description: 'Voucher Aniversário - €20 OFF' }
        ]
    },
    treatmentPlan: [
      { date: '2025-07-15', treatment: 'Botox', status: 'completed', notes: 'Resultado excelente, sem reações.' },
      { date: '2025-08-20', treatment: 'Ácido Hialurónico', status: 'completed', notes: 'Aplicação na região malar.' },
      { date: '2025-09-22', treatment: 'Retoque Botox', status: 'scheduled', notes: 'Agendado.' },
      { date: '2025-10-15', treatment: 'Skincare Facial', status: 'recommended', notes: 'Recomendado para hidratação.' },
    ],
    gallery: [
      { id: 'g1', type: 'antes', url: 'https://images.unsplash.com/photo-1580489944761-15a19d654956', date: '2025-07-15' },
      { id: 'g2', type: 'depois', url: 'https://images.unsplash.com/photo-1552699645-f80730435836', date: '2025-07-25' },
    ],
    documents: [
      { id: 'd1', name: 'Consentimento Botox.pdf', date: '2025-07-15', url: '#' },
    ],
    exams: [
  { id: 'EXM-AC-001', date: '2025-07-10', title: 'Análise Sanguínea Pré-procedimento', results: 'Todos os valores dentro dos parâmetros normais. Apta para o procedimento.', professional: 'Dr. Alena' },
    ],
    history: [
      { date: '2025-09-10', description: 'Consulta de acompanhamento', amount: '€ 150,00' },
      { date: '2025-08-20', description: 'Aplicação de Ácido Hialurónico', amount: '€ 800,00' },
    ]
  },
];

const ExamForm = ({ onSave, onCancel, clientName }) => {
  const [examData, setExamData] = useState({ title: '', results: '', professional: '' });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setExamData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const examId = `EXM-${clientName.substring(0, 2).toUpperCase()}-${Math.random().toString(36).substr(2, 3).toUpperCase()}`;
    onSave({ ...examData, id: examId, date: new Date().toISOString().split('T')[0] });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <DialogHeader>
        <DialogTitle>Adicionar Novo Exame</DialogTitle>
        <DialogDescription>Registe os resultados do exame para {clientName}.</DialogDescription>
      </DialogHeader>
      <div>
        <Label htmlFor="exam-title">Título do Exame</Label>
        <Input id="exam-title" name="title" value={examData.title} onChange={handleInputChange} required />
      </div>
      <div>
        <Label htmlFor="exam-professional">Profissional Responsável</Label>
        <Input id="exam-professional" name="professional" value={examData.professional} onChange={handleInputChange} required />
      </div>
      <div>
        <Label htmlFor="exam-results">Resultados</Label>
        <Textarea id="exam-results" name="results" value={examData.results} onChange={handleInputChange} required rows={5} />
      </div>
      <DialogFooter>
        <Button type="button" variant="ghost" onClick={onCancel}>Cancelar</Button>
        <Button type="submit">Guardar Exame</Button>
      </DialogFooter>
    </form>
  );
};

const ClientProfile = ({ client, onBack, onSave, onDelete }) => {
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
  
  // Removido: manipulação de avatar

  const handleSaveExam = (newExam) => {
    const updatedClient = { ...editedClient, exams: [...(editedClient.exams || []), newExam] };
    setEditedClient(updatedClient);
    onSave(updatedClient);
    setIsExamFormOpen(false);
    toast({ title: '✅ Exame adicionado!', description: `O código do exame é: ${newExam.id}` });
  };

  const handleDownloadExam = (exam) => {
    const doc = new jsPDF();
    
    // Add logo - assuming it's available. Using a placeholder.
    // In a real scenario, you'd load the image data.
    // For this demo, we'll just add text.
    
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

      {/* Filtros da Linha do Tempo */}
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
                <Button variant={statusFilters.completed ? 'default' : 'outline'} size="sm" onClick={() => toggleStatusFilter('completed')}>Concluído</Button>
                <Button variant={statusFilters.scheduled ? 'default' : 'outline'} size="sm" onClick={() => toggleStatusFilter('scheduled')}>Agendado</Button>
                <Button variant={statusFilters.recommended ? 'default' : 'outline'} size="sm" onClick={() => toggleStatusFilter('recommended')}>Recomendado</Button>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <Label htmlFor="dateFrom">De</Label>
                <Input id="dateFrom" type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} />
              </div>
              <div>
                <Label htmlFor="dateTo">Até</Label>
                <Input id="dateTo" type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} />
              </div>
            </div>
            <div>
              <Label htmlFor="searchTerm">Pesquisar por tratamento</Label>
              <Input id="searchTerm" placeholder="Ex.: Botox" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="ghost">Fechar</Button>
            </DialogClose>
            <Button variant="secondary" onClick={() => { setStatusFilters({ completed: true, scheduled: true, recommended: true }); setDateFrom(''); setDateTo(''); setSearchTerm(''); }}>Limpar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Adicionar item à Linha do Tempo */}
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
                <Input id="newDate" type="date" value={newItem.date} onChange={(e) => setNewItem(prev => ({ ...prev, date: e.target.value }))} />
              </div>
              <div>
                <Label htmlFor="newStatus">Status</Label>
                <select id="newStatus" className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={newItem.status} onChange={(e) => setNewItem(prev => ({ ...prev, status: e.target.value }))}>
                  <option value="scheduled">Agendado</option>
                  <option value="completed">Concluído</option>
                  <option value="recommended">Recomendado</option>
                </select>
              </div>
            </div>
            <div>
              <Label htmlFor="newTreatment">Tratamento</Label>
              <Input id="newTreatment" placeholder="Ex.: Botox" value={newItem.treatment} onChange={(e) => setNewItem(prev => ({ ...prev, treatment: e.target.value }))} />
            </div>
            <div>
              <Label htmlFor="newNotes">Notas</Label>
              <Textarea id="newNotes" placeholder="Detalhes adicionais" value={newItem.notes} onChange={(e) => setNewItem(prev => ({ ...prev, notes: e.target.value }))} />
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="ghost">Cancelar</Button>
            </DialogClose>
            <Button onClick={handleAddTimelineItem}>Guardar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <div className="flex items-center mb-6">
        <Button variant="ghost" size="icon" onClick={onBack} className="mr-4">
          <ArrowLeft className="h-6 w-6" />
        </Button>
        <h1 className="text-3xl font-bold gradient-text">Perfil do Cliente</h1>
      </div>

      <div className="metric-card rounded-2xl p-6 mb-6">
        <div className="flex flex-col md:flex-row items-start gap-6">
          <div className="flex-1">
            <div className="flex justify-between items-start">
              {isEditing ? (
                 <input name="name" value={editedClient.name} onChange={handleInputChange} className="text-2xl font-bold text-foreground bg-transparent border-b-2 border-primary focus:outline-none"/>
              ) : (
                <div className="flex items-center gap-3">
                  <h2 className="text-2xl font-bold text-foreground">{editedClient.name}</h2>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium border ${editedClient.status === 'Ativo' ? 'bg-success/10 text-success border-success/20' : 'bg-muted text-muted-foreground border-border'}`}>{editedClient.status}</span>
                </div>
              )}
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => window.open(`tel:${editedClient.phone}`)}><Phone className="w-4 h-4 mr-2" /> Ligar</Button>
                <Button variant="outline" onClick={() => window.open(`mailto:${editedClient.email}`)}><Mail className="w-4 h-4 mr-2" /> Email</Button>
                {isEditing ? (
                  <Button onClick={handleSave}><Save className="w-4 h-4 mr-2" /> Guardar</Button>
                ) : (
                  <Button onClick={() => setIsEditing(true)}><Edit className="w-4 h-4 mr-2" /> Editar Perfil</Button>
                )}
                 <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="destructive"><Trash2 className="w-4 h-4 mr-2" /> Apagar</Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Apagar Cliente</DialogTitle>
                      <DialogDescription>Tem a certeza que deseja apagar este cliente? Esta ação não pode ser revertida.</DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                      <DialogClose asChild><Button variant="ghost">Cancelar</Button></DialogClose>
                      <Button variant="destructive" onClick={() => onDelete(client.id)}>Sim, Apagar</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
            {isEditing ? (
              <div className="grid grid-cols-2 gap-4 mt-4">
                <input name="email" value={editedClient.email} onChange={handleInputChange} placeholder="Email" className="bg-secondary p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-primary" />
                <input name="phone" value={editedClient.phone} onChange={handleInputChange} placeholder="Telefone" className="bg-secondary p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-primary" />
              </div>
            ) : (
              <>
                <div className="flex items-center space-x-4 text-muted-foreground mt-1">
                  <span className="flex items-center"><Mail className="w-4 h-4 mr-1" /> {editedClient.email}</span>
                  <span className="flex items-center"><Phone className="w-4 h-4 mr-1" /> {editedClient.phone}</span>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <span className="px-2 py-1 rounded-full text-xs bg-success/10 text-success flex items-center"><CheckCircle className="w-4 h-4 mr-1" /> Última: {new Date(editedClient.lastVisit).toLocaleDateString('pt-PT')}</span>
                  <span className="px-2 py-1 rounded-full text-xs bg-info/10 text-info flex items-center"><Clock className="w-4 h-4 mr-1" /> Próxima: {new Date(editedClient.nextAppointment).toLocaleDateString('pt-PT')}</span>
                </div>
              </>
            )}
            <Separator className="my-4" />
          </div>
        </div>
      </div>

      <Tabs defaultValue="timeline" className="w-full">
        <TabsList className="rounded-xl p-2.5 md:p-3 flex flex-wrap items-center gap-3 mb-6 !bg-transparent !border-0 !shadow-none !h-auto">
          <TabsTrigger 
            value="timeline" 
            className="inline-flex items-center justify-center rounded-full px-4 md:px-5 py-2 md:py-2.5 text-sm md:text-base font-medium transition-colors duration-150 border border-transparent 
                       focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 
                       data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:shadow-sm data-[state=active]:border data-[state=active]:border-primary data-[state=active]:ring-1 data-[state=active]:ring-primary/20 
                       data-[state=inactive]:text-foreground hover:bg-primary/5 hover:text-primary"
          >
            <span>Tratamento</span>
          </TabsTrigger>
          <TabsTrigger 
            value="exams" 
            className="inline-flex items-center justify-center rounded-full px-4 md:px-5 py-2 md:py-2.5 text-sm md:text-base font-medium transition-colors duration-150 border border-transparent 
                       focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 
                       data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:shadow-sm data-[state=active]:border data-[state=active]:border-primary data-[state=active]:ring-1 data-[state=active]:ring-primary/20 
                       data-[state=inactive]:text-foreground hover:bg-primary/5 hover:text-primary"
          >
            <span>Exames</span>
          </TabsTrigger>
          <TabsTrigger 
            value="gallery" 
            className="inline-flex items-center justify-center rounded-full px-4 md:px-5 py-2 md:py-2.5 text-sm md:text-base font-medium transition-colors duration-150 border border-transparent 
                       focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 
                       data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:shadow-sm data-[state=active]:border data-[state=active]:border-primary data-[state=active]:ring-1 data-[state=active]:ring-primary/20 
                       data-[state=inactive]:text-foreground hover:bg-primary/5 hover:text-primary"
          >
            <span>Galeria</span>
          </TabsTrigger>
          <TabsTrigger 
            value="history" 
            className="inline-flex items-center justify-center rounded-full px-4 md:px-5 py-2 md:py-2.5 text-sm md:text-base font-medium transition-colors duration-150 border border-transparent 
                       focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 
                       data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:shadow-sm data-[state=active]:border data-[state=active]:border-primary data-[state=active]:ring-1 data-[state=active]:ring-primary/20 
                       data-[state=inactive]:text-foreground hover:bg-primary/5 hover:text-primary"
          >
            <span>Histórico</span>
          </TabsTrigger>
          <TabsTrigger 
            value="loyalty" 
            className="inline-flex items-center justify-center rounded-full px-4 md:px-5 py-2 md:py-2.5 text-sm md:text-base font-medium transition-colors duration-150 border border-transparent 
                       focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 
                       data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:shadow-sm data-[state=active]:border data-[state=active]:border-primary data-[state=active]:ring-1 data-[state=active]:ring-primary/20 
                       data-[state=inactive]:text-foreground hover:bg-primary/5 hover:text-primary"
          >
            <span>Fidelidade</span>
          </TabsTrigger>
          <TabsTrigger 
            value="documents" 
            className="inline-flex items-center justify-center rounded-full px-4 md:px-5 py-2 md:py-2.5 text-sm md:text-base font-medium transition-colors duration-150 border border-transparent 
                       focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 
                       data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:shadow-sm data-[state=active]:border data-[state=active]:border-primary data-[state=active]:ring-1 data-[state=active]:ring-primary/20 
                       data-[state=inactive]:text-foreground hover:bg-primary/5 hover:text-primary"
          >
            <span>Documentos</span>
          </TabsTrigger>
          {/* Grupo de ações dentro do campo das abas */}
          <div className="ml-auto flex gap-2 shrink-0 order-last">
            <Button variant="outline" size="sm" className="rounded-full" onClick={() => setIsFilterOpen(true)}>
              <Filter className="w-4 h-4 mr-2" /> Filtros
            </Button>
            <Button variant="outline" size="sm" className="rounded-full" onClick={() => setIsAddOpen(true)}>
              <Plus className="w-4 h-4 mr-2" /> Adicionar
            </Button>
          </div>
        </TabsList>
        
        <TabsContent value="timeline" className="metric-card rounded-2xl p-6">
          <h3 className="text-xl font-bold mb-4 flex items-center"><Timeline className="mr-2"/> Linha do Tempo Visual</h3>
          <div className="relative pl-8">
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-primary/20"></div>
            {filteredTimeline.map((item, index) => (
              <motion.div 
                key={index} 
                initial={{ opacity: 0, y: 10 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ delay: 0.02 * index }} 
                className="mb-6 relative"
              >
                <div className={`absolute -left-11 top-2 w-9 h-9 rounded-full flex items-center justify-center text-white ring-2 ring-background shadow-sm ${item.status === 'completed' ? 'bg-success' : item.status === 'scheduled' ? 'bg-info' : 'bg-warning'}`}>
                  {item.status === 'completed' ? <CheckCircle size={18}/> : item.status === 'scheduled' ? <Clock size={18}/> : <Star size={18}/>}
                </div>
                <div className={`p-4 rounded-xl border bg-card hover:bg-accent transition-colors ${item.status === 'completed' ? 'border-l-4 border-success' : item.status === 'scheduled' ? 'border-l-4 border-info' : 'border-l-4 border-warning'}`}>
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-bold text-lg text-foreground">{item.treatment}</p>
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${item.status === 'completed' ? 'text-success bg-success/10 border-success' : item.status === 'scheduled' ? 'text-info bg-info/10 border-info' : 'text-warning bg-warning/10 border-warning'}`}>
                      {item.status === 'completed' ? 'Concluído' : item.status === 'scheduled' ? 'Agendado' : 'Recomendado'}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{new Date(item.date).toLocaleDateString('pt-PT', { day: '2-digit', month: 'long', year: 'numeric' })}</p>
                  <p className="text-muted-foreground mt-2">{item.notes}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="exams" className="metric-card rounded-2xl p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold flex items-center"><FileText className="mr-2"/> Exames</h3>
            <Button variant="outline" onClick={() => setIsExamFormOpen(true)}><FilePlus className="w-4 h-4 mr-2"/> Adicionar Exame</Button>
          </div>
          <div className="space-y-3">
            {(editedClient.exams || []).map(exam => (
              <div key={exam.id} className="p-4 bg-secondary rounded-lg">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-bold text-foreground">{exam.title}</p>
                    <p className="text-sm text-muted-foreground">Data: {new Date(exam.date).toLocaleDateString('pt-PT')} | Código: <span className="font-mono text-primary">{exam.id}</span></p>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => handleDownloadExam(exam)}>
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
                <p className="mt-2 text-sm">{exam.results}</p>
              </div>
            ))}
            {(editedClient.exams || []).length === 0 && (
              <p className="text-muted-foreground text-center py-4">Nenhum exame registado.</p>
            )}
          </div>
        </TabsContent>

        <TabsContent value="gallery" className="metric-card rounded-2xl p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold flex items-center"><ImageIcon className="mr-2"/> Galeria de Imagens</h3>
            <Button variant="outline" onClick={handleFeatureClick}><Upload className="w-4 h-4 mr-2"/> Adicionar Imagem</Button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {client.gallery.map(img => (
              <Dialog key={img.id}>
                <DialogTrigger asChild>
                  <motion.div whileHover={{scale: 1.05}} className="relative rounded-lg overflow-hidden cursor-pointer group">
                    <img class="w-full h-40 object-cover" alt={`${img.type} - ${new Date(img.date).toLocaleDateString('pt-PT')}`} src="https://images.unsplash.com/photo-1595872018818-97555653a011" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <p className="text-white font-bold capitalize">{img.type}</p>
                    </div>
                  </motion.div>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Imagem - {img.type} ({new Date(img.date).toLocaleDateString('pt-PT')})</DialogTitle>
                  </DialogHeader>
                  <img className="w-full rounded-lg" alt={`${img.type} - ${new Date(img.date).toLocaleDateString()}`} src="https://images.unsplash.com/photo-1595872018818-97555653a011" />
                </DialogContent>
              </Dialog>
            ))}
          </div>
        </TabsContent>
        
        <TabsContent value="loyalty" className="metric-card rounded-2xl p-6">
            <h3 className="text-xl font-bold mb-4 flex items-center"><Star className="mr-2 text-warning fill-current"/> Programa de Fidelidade</h3> {/* Usando a nova cor semântica */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-6 bg-secondary rounded-lg">
                    <p className="text-4xl font-bold text-primary">{client.loyalty?.points || 0}</p>
                    <p className="text-muted-foreground">Pontos Atuais</p>
                </div>
                 <div className="text-center p-6 bg-secondary rounded-lg">
                    <p className="text-4xl font-bold text-foreground">{client.loyalty?.level || 'Bronze'}</p>
                    <p className="text-muted-foreground">Nível</p>
                </div>
                <div className="p-6 bg-secondary rounded-lg">
                    <h4 className="font-bold mb-2">Vouchers Ativos</h4>
                    {client.loyalty?.vouchers.length > 0 ? (
                        <ul className="space-y-2">
                        {client.loyalty.vouchers.map(v => (
                            <li key={v.id} className="flex items-center gap-2 text-sm"><Ticket className="w-4 h-4 text-success"/> {v.description}</li>
                        ))}
                        </ul>
                    ) : (
                        <p className="text-sm text-muted-foreground">Nenhum voucher ativo.</p>
                    )}
                </div>
            </div>
            <div className="mt-6 flex gap-4">
                <Button onClick={handleFeatureClick}><Plus className="w-4 h-4 mr-2"/>Adicionar Pontos</Button>
                <Button variant="outline" onClick={handleFeatureClick}><Ticket className="w-4 h-4 mr-2"/>Emitir Voucher</Button>
            </div>
        </TabsContent>

        <TabsContent value="history" className="metric-card rounded-2xl p-6">
           <h3 className="text-xl font-bold mb-4">Histórico Completo</h3>
           <ul className="space-y-3">
            {client.history.map((item, index) => (
              <li key={index} className="flex justify-between items-center p-3 bg-secondary rounded-lg">
                <div>
                  <p className="font-semibold">{item.description}</p>
                  <p className="text-sm text-muted-foreground">{new Date(item.date).toLocaleDateString('pt-PT')}</p>
                </div>
                <p className="font-bold text-success">{item.amount}</p> {/* Usando a nova cor semântica */}
              </li>
            ))}
           </ul>
        </TabsContent>

        <TabsContent value="documents" className="metric-card rounded-2xl p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold flex items-center"><FileText className="mr-2"/> Documentos</h3>
            <Button variant="outline" onClick={handleFeatureClick}><Upload className="w-4 h-4 mr-2"/> Adicionar Documento</Button>
          </div>
          <ul className="space-y-2">
            {client.documents.map(doc => (
              <li key={doc.id} className="flex items-center justify-between p-3 hover:bg-secondary rounded-lg cursor-pointer" onClick={handleFeatureClick}>
                <div className="flex items-center">
                  <FileText className="w-5 h-5 mr-3 text-primary"/>
                  <div>
                    <p className="font-semibold">{doc.name}</p>
                    <p className="text-sm text-muted-foreground">Adicionado em: {new Date(doc.date).toLocaleDateString('pt-PT')}</p>
                  </div>
                </div>
                <MoreVertical className="w-5 h-5 text-muted-foreground"/>
              </li>
            ))}
          </ul>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
};


const NewClientForm = ({ onSave, onCancel }) => {
  const [newClient, setNewClient] = useState({ name: '', email: '', phone: '' });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewClient(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(newClient);
  };
  
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <DialogHeader>
        <DialogTitle>Adicionar Novo Cliente</DialogTitle>
        <DialogDescription>Preencha os dados do novo cliente.</DialogDescription>
      </DialogHeader>
      <div>
        <label className="text-sm font-medium">Nome</label>
        <input type="text" name="name" value={newClient.name} onChange={handleInputChange} required className="w-full mt-1 p-2 bg-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary"/> {/* Usando bg-input */}
      </div>
      <div>
        <label className="text-sm font-medium">Email</label>
        <input type="email" name="email" value={newClient.email} onChange={handleInputChange} required className="w-full mt-1 p-2 bg-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary"/> {/* Usando bg-input */}
      </div>
       <div>
        <label className="text-sm font-medium">Telefone</label>
        <input type="tel" name="phone" value={newClient.phone} onChange={handleInputChange} required className="w-full mt-1 p-2 bg-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary"/> {/* Usando bg-input */}
      </div>
      <DialogFooter>
        <Button type="button" variant="ghost" onClick={onCancel}>Cancelar</Button>
        <Button type="submit">Guardar Cliente</Button>
      </DialogFooter>
    </form>
  )
}

const Clients = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('list');
  const [selectedClient, setSelectedClient] = useState(null);
  const [clients, setClients] = useState([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  
  useEffect(() => {
    const savedClients = localStorage.getItem('crmClients');
    setClients(savedClients ? JSON.parse(savedClients) : initialClients);

    const openModal = () => setIsFormOpen(true);
    window.addEventListener('openAddClientModal', openModal);

    return () => {
      window.removeEventListener('openAddClientModal', openModal);
    };
  }, []);

  const updateClients = (newClients) => {
    setClients(newClients);
    localStorage.setItem('crmClients', JSON.stringify(newClients));
  };

  const handleAddClient = (newClientData) => {
    if(!newClientData.name || !newClientData.email || !newClientData.phone) {
        toast({ title: "❌ Erro", description: "Nome, email e telefone são obrigatórios.", variant: "destructive" });
        return;
    }
    const newClient = {
      ...newClientData,
      id: Date.now(),
      status: 'Ativo',
      satisfaction: 0,
      avatar: `https://i.pravatar.cc/150?u=${newClientData.email}`,
      lastVisit: new Date().toISOString().split('T')[0],
      loyalty: { points: 0, level: 'Bronze', vouchers: [] },
      treatmentPlan: [], gallery: [], documents: [], history: [], exams: [],
    };
    updateClients([...clients, newClient]);
    setIsFormOpen(false);
    toast({ title: "✅ Cliente adicionado!", description: `${newClient.name} foi adicionado à sua lista de clientes.` });
  };
  
  const handleUpdateClient = (updatedClient) => {
    const newClients = clients.map(c => c.id === updatedClient.id ? updatedClient : c);
    updateClients(newClients);
    setSelectedClient(updatedClient);
  }

  const handleDeleteClient = (clientId) => {
    const newClients = clients.filter(c => c.id !== clientId);
    updateClients(newClients);
    setSelectedClient(null);
    toast({ title: "🗑️ Cliente apagado.", description: "O cliente foi removido da sua lista." });
  };

  const handleFeatureClick = () => {
    toast({
      title: "🚧 Funcionalidade em desenvolvimento!",
      description: "Pode solicitar esta funcionalidade no seu próximo prompt! 🚀"
    });
  };

  const filteredClients = clients.filter(client =>
    client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (selectedClient) {
    return <ClientProfile client={selectedClient} onBack={() => setSelectedClient(null)} onSave={handleUpdateClient} onDelete={handleDeleteClient}/>;
  }

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold gradient-text">Clientes</h1>
          <p className="text-muted-foreground mt-1">Gira os seus clientes e o histórico de tratamentos</p>
        </div>
        <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
          <DialogTrigger asChild>
             <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-primary text-primary-foreground px-6 py-3 rounded-xl font-medium flex items-center space-x-2 shadow-lg hover:shadow-primary/80 transition-all"
            >
              <Plus className="w-5 h-5" />
              <span>Novo Cliente</span>
            </motion.button>
          </DialogTrigger>
          <DialogContent>
            <NewClientForm onSave={handleAddClient} onCancel={() => setIsFormOpen(false)} />
          </DialogContent>
        </Dialog>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="metric-card rounded-2xl p-6"
      >
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <input
              type="text"
              placeholder="Procurar clientes por nome ou email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-input border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={handleFeatureClick} className="h-full">
              <Filter className="w-5 h-5 mr-2" /> Filtros
            </Button>
            <div className="p-1 bg-secondary border-input rounded-xl">
              <Button variant={viewMode === 'list' ? 'default' : 'ghost'} size="icon" onClick={() => setViewMode('list')}>
                <List className="w-5 h-5" />
              </Button>
              <Button variant={viewMode === 'grid' ? 'default' : 'ghost'} size="icon" onClick={() => setViewMode('grid')}>
                <Grid className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {viewMode === 'list' ? (
          <motion.div className="grid gap-4">
            {filteredClients.map((client, index) => (
              <motion.div
                key={client.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: index * 0.05 }}
                className="metric-card rounded-2xl p-4 card-hover cursor-pointer"
                onClick={() => setSelectedClient(client)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <p className="font-bold text-foreground">{client.name}</p>
                  </div>
                  <p className="text-sm text-muted-foreground hidden md:block">{client.email}</p>
                  <div className="hidden lg:flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => <Star key={i} className={`w-4 h-4 ${i < client.satisfaction ? 'text-warning fill-current' : 'text-muted'}`} />)}
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium border ${client.status === 'Ativo' ? 'bg-success/10 text-success border-success/20' : 'bg-muted text-muted-foreground border-border'}`}>{client.status}</span>
                  <Button variant="ghost" size="icon" onClick={(e) => { e.stopPropagation(); handleFeatureClick(); }}><MoreVertical className="w-5 h-5" /></Button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredClients.map((client, index) => (
              <motion.div
                key={client.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.05 }}
                className="metric-card rounded-2xl p-6 card-hover cursor-pointer flex flex-col text-center items-center"
                onClick={() => setSelectedClient(client)}
              >
                {/* Foto de perfil removida */}
                <h3 className="text-xl font-bold text-foreground">{client.name}</h3>
                <p className="text-sm text-muted-foreground mb-3">{client.email}</p>
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className={`w-4 h-4 ${i < client.satisfaction ? 'text-warning fill-current' : 'text-muted'}`} />)}
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium border ${client.status === 'Ativo' ? 'bg-success/10 text-success border-success/20' : 'bg-muted text-muted-foreground border-border'}`}>{client.status}</span>
                  <Button variant="ghost" size="icon" onClick={(e) => { e.stopPropagation(); handleFeatureClick(); }}><MoreVertical className="w-5 h-5" /></Button>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {filteredClients.length === 0 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
          <User className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground text-lg">Nenhum cliente encontrado</p>
        </motion.div>
      )}
    </div>
  );
};

export default Clients;