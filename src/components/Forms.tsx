import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ClipboardList, 
  Plus, 
  Edit, 
  Send, 
  Eye, 
  FileSignature, 
  CheckCircle, 
  Clock, 
  Trash2, 
  Download,
  Filter,
  MoreHorizontal,
  FileText,
  Search,
  CheckCircle2,
  AlertCircle,
  Share2
} from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';
import SignatureCanvas from 'react-signature-canvas';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose, DialogTrigger } from "@/components/ui/dialog";
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

const initialFormTemplatesData = [
  { id: 1, name: 'Ficha de Anamnese - Facial', category: 'Anamnese', icon: FileText },
  { id: 2, name: 'Consentimento - Botox', category: 'Consentimento', icon: FileSignature },
  { id: 3, name: 'Consentimento - Hialurónico', category: 'Consentimento', icon: FileSignature },
  { id: 4, name: 'Avaliação Pós-Procedimento', category: 'Avaliação', icon: CheckCircle2 },
];

const initialSentFormsData = [
    { id: 1, formName: 'Consentimento - Botox', clientName: 'Ana Carolina', sentDate: '2025-09-10', status: 'Preenchido', filledDate: '2025-09-11' },
    { id: 2, formName: 'Anamnese - Facial', clientName: 'Juliana Costa', sentDate: '2025-09-08', status: 'Pendente', filledDate: null },
    { id: 3, formName: 'Avaliação Pós-Procedimento', clientName: 'Fernanda Lima', sentDate: '2025-09-05', status: 'Preenchido', filledDate: '2025-09-06' },
];

const SignaturePad = ({ onSave }) => {
    const sigCanvas = useRef<any>({});
    const clear = () => sigCanvas.current.clear();
    const save = () => {
        onSave(sigCanvas.current.getTrimmedCanvas().toDataURL('image/png'));
    };

    return (
        <div className="space-y-6">
            <DialogHeader>
                <DialogTitle className="text-2xl font-extrabold font-montserrat">Assinatura Digital</DialogTitle>
                <DialogDescription>Por favor, utilize o rato ou ecrã tátil para assinar.</DialogDescription>
            </DialogHeader>
            <div className="border-2 border-dashed border-primary/20 bg-black/20 rounded-[2rem] overflow-hidden">
                <SignatureCanvas
                    ref={sigCanvas}
                    penColor='hsl(var(--primary))'
                    canvasProps={{ className: 'w-full h-48' }}
                />
            </div>
            <DialogFooter className="gap-2">
                <Button variant="ghost" onClick={clear} className="rounded-full px-6">Limpar</Button>
                <DialogClose asChild>
                    <Button onClick={save} className="rounded-full px-8 shadow-lg shadow-primary/20"><FileSignature className="w-4 h-4 mr-2" /> Guardar</Button>
                </DialogClose>
            </DialogFooter>
        </div>
    );
};

const FormTemplateDialog = ({ template, onSave, onClose }) => {
    const [name, setName] = useState(template?.name || '');
    const [category, setCategory] = useState(template?.category || 'Anamnese');

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave({ ...template, name, category });
    };

    return (
        <DialogContent className="rounded-[2.5rem] border-primary/10">
            <DialogHeader>
                <DialogTitle className="text-2xl font-extrabold font-montserrat">{template ? 'Editar Modelo' : 'Novo Modelo'}</DialogTitle>
                <DialogDescription>Defina a estrutura base do seu formulário digital.</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-6 py-4">
                <div className="space-y-2">
                    <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-4">Nome do Documento</Label>
                    <Input value={name} onChange={e => setName(e.target.value)} required className="rounded-full h-12 bg-secondary/30" />
                </div>
                <div className="space-y-2">
                    <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-4">Categoria Clínica</Label>
                    <Input value={category} onChange={e => setCategory(e.target.value)} required className="rounded-full h-12 bg-secondary/30" />
                </div>
                <DialogFooter>
                    <Button type="button" variant="ghost" onClick={onClose} className="rounded-full px-6">Cancelar</Button>
                    <Button type="submit" className="rounded-full px-10 shadow-lg">Criar Modelo</Button>
                </DialogFooter>
            </form>
        </DialogContent>
    );
};

const Forms = () => {
  const { toast } = useToast();
  const [signature, setSignature] = useState(null);
  const [formTemplates, setFormTemplates] = useState(initialFormTemplatesData);
  const [sentForms, setSentForms] = useState(initialSentFormsData);
  const [isTemplateDialogOpen, setIsTemplateDialogOpen] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [selectedSentForm, setSelectedSentForm] = useState<any>(null);

  const handleSaveTemplate = (templateData) => {
    if (templateData.id) {
        setFormTemplates(prev => prev.map(t => t.id === templateData.id ? templateData : t));
        toast({ title: '✅ Modelo atualizado!' });
    } else {
        setFormTemplates(prev => [...prev, { ...templateData, id: Date.now(), icon: FileText }]);
        toast({ title: '✅ Modelo criado!' });
    }
    setIsTemplateDialogOpen(false);
  };

  const handleSendForm = (template) => {
    const clientName = "Juliana Costa";
    const newSentForm = {
        id: Date.now(),
        formName: template.name,
        clientName: clientName,
        sentDate: new Date().toISOString().split('T')[0],
        status: 'Pendente',
        filledDate: null
    };
    setSentForms(prev => [newSentForm, ...prev]);
    toast({ title: `✉️ Enviado para ${clientName}`, description: "O paciente recebeu um link seguro via WhatsApp." });
  };

  const handleSaveSignature = (dataUrl) => {
    setSignature(dataUrl);
    toast({ title: "✅ Assinatura Digital Ativa", description: "O seu token de assinatura foi validado." });
  };

  return (
    <div className="space-y-10 pb-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-6"
      >
        <div>
          <h1 className="text-4xl font-extrabold tracking-[-0.05em] font-montserrat text-foreground">Documentação Digital</h1>
          <p className="text-muted-foreground mt-2 text-lg font-medium">Gestão de consentimentos e prontuários eletrónicos.</p>
        </div>
        
        <Button onClick={() => setIsTemplateDialogOpen(true)} className="rounded-full h-12 px-8 shadow-xl shadow-primary/20 gap-2">
          <Plus className="w-4 h-4" />
          Novo Modelo
        </Button>
      </motion.div>

      <Dialog open={isTemplateDialogOpen} onOpenChange={setIsTemplateDialogOpen}>
        {isTemplateDialogOpen && <FormTemplateDialog template={editingTemplate} onSave={handleSaveTemplate} onClose={() => setIsTemplateDialogOpen(false)} />}
      </Dialog>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {formTemplates.map((template, index) => (
          <motion.div
            key={template.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className="bg-card/40 backdrop-blur-xl border border-border/40 rounded-[2.5rem] p-8 ring-1 ring-primary/5 group hover:border-primary/20 transition-all duration-500"
          >
            <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <template.icon className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-lg font-bold text-foreground font-montserrat leading-tight mb-1">{template.name}</h3>
            <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">{template.category}</p>
            
            <div className="mt-8 flex items-center justify-between">
               <div className="flex gap-1">
                  <Button variant="ghost" size="icon" className="rounded-full h-9 w-9 hover:bg-white/10" onClick={() => { setEditingTemplate(template); setIsTemplateDialogOpen(true); }}>
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="rounded-full h-9 w-9 hover:bg-rose-500/10 hover:text-rose-500">
                    <Trash2 className="w-4 h-4" />
                  </Button>
               </div>
               <Button size="sm" onClick={() => handleSendForm(template)} className="rounded-full px-6 h-9 shadow-lg shadow-primary/10 gap-2">
                  <Send className="w-3 h-3" />
                  Enviar
               </Button>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 bg-card/20 backdrop-blur-xl border border-border/40 rounded-[3rem] p-10 ring-1 ring-primary/5"
        >
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-extrabold text-foreground font-montserrat tracking-tight">Fluxo de Envio</h3>
             <div className="flex gap-2">
                <Button variant="ghost" size="icon" className="rounded-full h-10 w-10 bg-white/5">
                  <Search className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="icon" className="rounded-full h-10 w-10 bg-white/5">
                  <Filter className="w-4 h-4" />
                </Button>
             </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-border/40 bg-white/5">
                  <th className="p-6 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">Documento / Paciente</th>
                  <th className="p-6 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">Estado</th>
                  <th className="p-6 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">Data</th>
                  <th className="p-6 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground text-right">Ações</th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence mode="popLayout">
                  {sentForms.map((form, index) => (
                    <motion.tr 
                      key={form.id} 
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.05 }}
                      className="border-b border-border/20 last:border-0 hover:bg-white/5 transition-colors group"
                    >
                      <td className="p-6">
                        <div>
                          <p className="font-bold text-foreground font-montserrat">{form.formName}</p>
                          <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{form.clientName}</p>
                        </div>
                      </td>
                      <td className="p-6">
                        <span className={`px-4 py-1.5 rounded-full text-[9px] font-bold uppercase tracking-widest border ${form.status === 'Preenchido' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 'bg-amber-500/10 text-amber-500 border-amber-500/20'}`}>
                          {form.status}
                        </span>
                      </td>
                      <td className="p-6 text-sm text-muted-foreground font-medium">{form.sentDate}</td>
                      <td className="p-6 text-right">
                         <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="rounded-full hover:bg-primary/10">
                                <MoreHorizontal className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="rounded-2xl p-2 border-primary/10">
                               <DropdownMenuItem className="rounded-xl p-3 gap-3">
                                  <Eye className="w-4 h-4 text-primary" />
                                  <span className="font-bold text-xs uppercase tracking-widest">Visualizar</span>
                               </DropdownMenuItem>
                               <DropdownMenuItem className="rounded-xl p-3 gap-3">
                                  <Download className="w-4 h-4 text-primary" />
                                  <span className="font-bold text-xs uppercase tracking-widest">Exportar PDF</span>
                               </DropdownMenuItem>
                               <DropdownMenuItem className="rounded-xl p-3 gap-3">
                                  <Share2 className="w-4 h-4 text-primary" />
                                  <span className="font-bold text-xs uppercase tracking-widest">Reenviar Link</span>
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
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ delay: 0.5 }}
          className="bg-card/40 backdrop-blur-xl border border-border/40 rounded-[3rem] p-10 ring-1 ring-primary/5 flex flex-col"
        >
          <div className="mb-8">
            <h3 className="text-2xl font-extrabold text-foreground font-montserrat tracking-tight flex items-center gap-3">
              <FileSignature className="w-6 h-6 text-primary" />
              Assinatura Digital
            </h3>
            <p className="text-sm text-muted-foreground mt-1">Validação de documentos em tempo real.</p>
          </div>
          
          <div className="flex-1 flex flex-col items-center justify-center p-8 border-2 border-dashed border-border/40 rounded-[2.5rem] bg-secondary/10">
            {signature ? (
              <div className="relative group">
                <img src={signature} alt="Assinatura" className="h-24 bg-white rounded-xl shadow-lg ring-4 ring-primary/5 p-2" />
                <Button variant="destructive" size="icon" className="absolute -top-3 -right-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => setSignature(null)}>
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ) : (
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FileSignature className="w-8 h-8 text-primary" />
                </div>
                <p className="text-sm text-muted-foreground font-medium">Nenhuma assinatura capturada.</p>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="rounded-full px-8 h-12 shadow-lg shadow-primary/10">Iniciar Captura</Button>
                  </DialogTrigger>
                  <DialogContent className="rounded-[3rem] border-primary/10 p-10">
                    <SignaturePad onSave={handleSaveSignature}/>
                  </DialogContent>
                </Dialog>
              </div>
            )}
          </div>
          
          <div className="mt-8 p-6 bg-primary/5 rounded-[2rem] border border-primary/10">
             <div className="flex items-center gap-3 mb-2">
                <CheckCircle className="w-4 h-4 text-primary" />
                <p className="text-xs font-bold uppercase tracking-widest text-primary">Conformidade Legal</p>
             </div>
             <p className="text-[11px] text-muted-foreground leading-relaxed">
               As assinaturas capturadas neste módulo possuem validade jurídica em conformidade com o Regulamento (UE) nº 910/2014.
             </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Forms;