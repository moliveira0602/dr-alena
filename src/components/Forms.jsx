import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ClipboardList, Plus, Edit, Send, Eye, FileSignature, CheckCircle, Clock, Trash2, Download } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';
import SignatureCanvas from 'react-signature-canvas';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose, DialogTrigger } from "@/components/ui/dialog";
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const initialFormTemplatesData = [
  { id: 1, name: 'Ficha de Anamnese - Facial', category: 'Anamnese' },
  { id: 2, name: 'Consentimento Informado - Botox', category: 'Consentimento' },
  { id: 3, name: 'Consentimento Informado - Ácido Hialurónico', category: 'Consentimento' },
  { id: 4, name: 'Avaliação Pós-Procedimento', category: 'Avaliação' },
];

const initialSentFormsData = [
    { id: 1, formName: 'Consentimento - Botox', clientName: 'Ana Carolina', sentDate: '2025-09-10', status: 'Preenchido', filledDate: '2025-09-11' },
    { id: 2, formName: 'Anamnese - Facial', clientName: 'Juliana Costa', sentDate: '2025-09-08', status: 'Pendente', filledDate: null },
    { id: 3, name: 'Avaliação Pós-Procedimento', clientName: 'Fernanda Lima', sentDate: '2025-09-05', status: 'Preenchido', filledDate: '2025-09-06' },
];

const SignaturePad = ({ onSave }) => {
    const sigCanvas = useRef({});
    const clear = () => sigCanvas.current.clear();
    const save = () => {
        onSave(sigCanvas.current.getTrimmedCanvas().toDataURL('image/png'));
    };

    return (
        <div className="space-y-4">
            <DialogHeader>
                <DialogTitle>Assinatura Digital</DialogTitle>
                <DialogDescription>Por favor, assine no campo abaixo.</DialogDescription>
            </DialogHeader>
            <div className="border bg-secondary rounded-lg">
                <SignatureCanvas
                    ref={sigCanvas}
                    penColor='black'
                    canvasProps={{ className: 'w-full h-48' }}
                />
            </div>
            <DialogFooter>
                <Button variant="ghost" onClick={clear}>Limpar</Button>
                <DialogClose asChild>
                    <Button onClick={save}><FileSignature className="w-4 h-4 mr-2" /> Guardar Assinatura</Button>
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
        <DialogContent>
            <DialogHeader>
                <DialogTitle>{template ? 'Editar Modelo' : 'Novo Modelo de Formulário'}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <Label htmlFor="template-name">Nome do Modelo</Label>
                    <Input id="template-name" value={name} onChange={e => setName(e.target.value)} required />
                </div>
                <div>
                    <Label htmlFor="template-category">Categoria</Label>
                    <Input id="template-category" value={category} onChange={e => setCategory(e.target.value)} required />
                </div>
                <DialogFooter>
                    <Button type="button" variant="ghost" onClick={onClose}>Cancelar</Button>
                    <Button type="submit">Guardar</Button>
                </DialogFooter>
            </form>
        </DialogContent>
    );
};


const Forms = () => {
  const { toast } = useToast();
  const [signature, setSignature] = useState(null);
  
  const [formTemplates, setFormTemplates] = useState(() => {
    const saved = localStorage.getItem('crmFormTemplates');
    return saved ? JSON.parse(saved) : initialFormTemplatesData;
  });

  const [sentForms, setSentForms] = useState(() => {
    const saved = localStorage.getItem('crmSentForms');
    return saved ? JSON.parse(saved) : initialSentFormsData;
  });
  
  const [isTemplateDialogOpen, setIsTemplateDialogOpen] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [selectedSentForm, setSelectedSentForm] = useState(null);

  useEffect(() => localStorage.setItem('crmFormTemplates', JSON.stringify(formTemplates)), [formTemplates]);
  useEffect(() => localStorage.setItem('crmSentForms', JSON.stringify(sentForms)), [sentForms]);
  
  const handleSaveTemplate = (templateData) => {
    if (templateData.id) {
        setFormTemplates(prev => prev.map(t => t.id === templateData.id ? templateData : t));
        toast({ title: '✅ Modelo atualizado!' });
    } else {
        setFormTemplates(prev => [...prev, { ...templateData, id: Date.now() }]);
        toast({ title: '✅ Modelo criado!' });
    }
    closeTemplateDialog();
  };

  const openTemplateDialog = (template = null) => {
    setEditingTemplate(template);
    setIsTemplateDialogOpen(true);
  };
  
  const closeTemplateDialog = () => {
    setEditingTemplate(null);
    setIsTemplateDialogOpen(false);
  };

  const handleDeleteTemplate = (id) => {
      setFormTemplates(prev => prev.filter(t => t.id !== id));
      toast({ title: '🗑️ Modelo apagado.' });
  };
  
  const handleSendForm = (template) => {
    // This is a simulation. In a real app, you'd select a client.
    const clientName = "Cliente Exemplo";
    const newSentForm = {
        id: Date.now(),
        formName: template.name,
        clientName: clientName,
        sentDate: new Date().toISOString().split('T')[0],
        status: 'Pendente',
        filledDate: null
    };
    setSentForms(prev => [newSentForm, ...prev]);
    toast({ title: `✉️ Formulário enviado para ${clientName}` });
  };

  const handleResendForm = (id) => {
    setSentForms(prev => prev.map(f => f.id === id ? { ...f, sentDate: new Date().toISOString().split('T')[0] } : f));
    toast({ title: '📨 Formulário reenviado!' });
  };

  const handleMarkFilled = (id) => {
    setSentForms(prev => prev.map(f => f.id === id ? { ...f, status: 'Preenchido', filledDate: new Date().toISOString().split('T')[0] } : f));
    toast({ title: '✅ Formulário marcado como preenchido.' });
  };

  const handleDeleteSentForm = (id) => {
    setSentForms(prev => prev.filter(f => f.id !== id));
    toast({ title: '🗑️ Formulário enviado apagado.' });
  };

  const handleViewForm = (form) => {
    setSelectedSentForm(form);
    setIsViewDialogOpen(true);
  };

  const downloadFormJson = (form) => {
    const blob = new Blob([JSON.stringify(form, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${form.formName.replace(/\s+/g,'_')}-${form.clientName.replace(/\s+/g,'_')}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSaveSignature = (dataUrl) => {
    setSignature(dataUrl);
    toast({
        title: "✅ Assinatura guardada!",
        description: "A sua assinatura digital foi capturada com sucesso."
    });
  }

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold gradient-text">Formulários e Consentimentos</h1>
        <p className="text-muted-foreground mt-1">Digitalize a sua documentação clínica de forma segura.</p>
      </motion.div>
      
      <Dialog open={isTemplateDialogOpen} onOpenChange={setIsTemplateDialogOpen}>
        {isTemplateDialogOpen && <FormTemplateDialog template={editingTemplate} onSave={handleSaveTemplate} onClose={closeTemplateDialog} />}
      </Dialog>
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Detalhes do Formulário</DialogTitle>
            <DialogDescription>Resumo do envio e estado do preenchimento.</DialogDescription>
          </DialogHeader>
          {selectedSentForm && (
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">Formulário</p>
                <p className="font-semibold">{selectedSentForm.formName}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Cliente</p>
                  <p className="font-medium">{selectedSentForm.clientName}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Status</p>
                  <p className={`font-medium ${selectedSentForm.status === 'Preenchido' ? 'text-success' : 'text-warning'}`}>{selectedSentForm.status}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Enviado em</p>
                  <p className="font-medium">{new Date(selectedSentForm.sentDate).toLocaleDateString('pt-PT')}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Preenchido em</p>
                  <p className="font-medium">{selectedSentForm.filledDate ? new Date(selectedSentForm.filledDate).toLocaleDateString('pt-PT') : '—'}</p>
                </div>
              </div>
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => downloadFormJson(selectedSentForm)}><Download className="w-4 h-4 mr-2"/> Exportar JSON</Button>
                <div className="flex gap-2">
                  {selectedSentForm.status !== 'Preenchido' && (
                    <Button onClick={() => { handleMarkFilled(selectedSentForm.id); setIsViewDialogOpen(false); }}><CheckCircle className="w-4 h-4 mr-2" /> Marcar Preenchido</Button>
                  )}
                  <Button variant="ghost" onClick={() => setIsViewDialogOpen(false)}>Fechar</Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
      
      <motion.div initial={{ opacity: 0, y: 20, delay: 0.1 }} animate={{ opacity: 1, y: 0 }} className="metric-card rounded-2xl p-6">
        <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold">Modelos de Formulários</h3>
            <Button onClick={() => openTemplateDialog()}>
                <Plus className="w-4 h-4 mr-2" />
                Novo Modelo
            </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {formTemplates.map(template => (
                <div key={template.id} className="p-4 bg-secondary rounded-lg flex flex-col justify-between">
                    <div>
                        <ClipboardList className="w-8 h-8 text-primary mb-2" />
                        <h4 className="font-bold">{template.name}</h4>
                        <p className="text-sm text-muted-foreground">{template.category}</p>
                    </div>
                    <div className="flex items-center justify-between mt-4">
                        <div>
                            <Button variant="ghost" size="icon" onClick={() => openTemplateDialog(template)}><Edit className="w-4 h-4" /></Button>
                            <Button variant="ghost" size="icon" onClick={() => handleDeleteTemplate(template.id)}><Trash2 className="w-4 h-4 text-destructive" /></Button>
                        </div>
                        <Button onClick={() => handleSendForm(template)}><Send className="w-4 h-4 mr-2"/> Enviar</Button>
                    </div>
                </div>
            ))}
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20, delay: 0.2 }} animate={{ opacity: 1, y: 0 }} className="metric-card rounded-2xl p-6">
        <h3 className="text-xl font-bold mb-6">Formulários Enviados</h3>
        <div className="overflow-x-auto">
            <table className="w-full text-left">
                <thead>
                    <tr className="border-b">
                        <th className="p-4 font-semibold">Formulário</th>
                        <th className="p-4 font-semibold">Cliente</th>
                        <th className="p-4 font-semibold">Status</th>
                        <th className="p-4 font-semibold">Data de Envio</th>
                        <th className="p-4 font-semibold text-right">Ações</th>
                    </tr>
                </thead>
                <tbody>
                    {sentForms.map(form => (
                        <tr key={form.id} className="border-b last:border-0 hover:bg-secondary/50">
                            <td className="p-4 font-medium">{form.formName}</td>
                            <td className="p-4">{form.clientName}</td>
                            <td className="p-4">
                                <span className={`flex items-center text-sm font-medium ${form.status === 'Preenchido' ? 'text-success' : 'text-warning'}`}> {/* Usando as novas cores semânticas */}
                                    {form.status === 'Preenchido' ? <CheckCircle className="w-4 h-4 mr-2" /> : <Clock className="w-4 h-4 mr-2" />}
                                    {form.status}
                                </span>
                            </td>
                            <td className="p-4 text-muted-foreground">{new Date(form.sentDate).toLocaleDateString('pt-PT')}</td>
                            <td className="p-4 text-right">
                                <div className="flex items-center justify-end gap-1">
                                  <Button variant="ghost" size="icon" onClick={() => handleViewForm(form)}><Eye className="w-4 h-4" /></Button>
                                  <Button variant="ghost" size="icon" onClick={() => downloadFormJson(form)} title="Exportar JSON"><Download className="w-4 h-4" /></Button>
                                  <Button variant="ghost" size="icon" onClick={() => handleResendForm(form.id)} title="Reenviar"><Send className="w-4 h-4" /></Button>
                                  {form.status !== 'Preenchido' && (
                                    <Button variant="ghost" size="icon" onClick={() => handleMarkFilled(form.id)} title="Marcar Preenchido"><CheckCircle className="w-4 h-4" /></Button>
                                  )}
                                  <Button variant="ghost" size="icon" onClick={() => handleDeleteSentForm(form.id)} title="Apagar"><Trash2 className="w-4 h-4 text-destructive" /></Button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
      </motion.div>
      
      <motion.div initial={{ opacity: 0, y: 20, delay: 0.3 }} animate={{ opacity: 1, y: 0 }} className="metric-card rounded-2xl p-6">
        <h3 className="text-xl font-bold mb-4">Teste de Assinatura Digital</h3>
        <p className="text-muted-foreground mb-4">
            Experimente a funcionalidade de assinatura digital. Clique no botão para abrir o painel de assinatura.
            A sua assinatura será exibida abaixo após guardar.
        </p>
        <div className="flex flex-col md:flex-row items-center gap-6">
            <Dialog>
                <DialogTrigger asChild>
                    <Button><FileSignature className="w-4 h-4 mr-2" /> Abrir Painel de Assinatura</Button>
                </DialogTrigger>
                <DialogContent>
                    <SignaturePad onSave={handleSaveSignature}/>
                </DialogContent>
            </Dialog>
            {signature && (
                <div className="p-4 border-2 border-dashed rounded-lg">
                    <h4 className="font-semibold mb-2">Assinatura Capturada:</h4>
                    <img src={signature} alt="Assinatura" className="h-24 bg-white" />
                </div>
            )}
        </div>
      </motion.div>

    </div>
  );
};

export default Forms;