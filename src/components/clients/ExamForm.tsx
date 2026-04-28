import React, { useState } from 'react';
import { DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from '@/components/ui/button';
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface ExamFormProps {
  onSave: (exam: any) => void;
  onCancel: () => void;
  clientName: string;
}

const ExamForm: React.FC<ExamFormProps> = ({ onSave, onCancel, clientName }) => {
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
    <form onSubmit={handleSubmit} className="space-y-6">
      <DialogHeader>
        <DialogTitle className="text-3xl font-bold tracking-tight font-montserrat">Registo de Exame</DialogTitle>
        <DialogDescription className="text-muted-foreground">
          Introduza os resultados clínicos para o protocolo de {clientName}.
        </DialogDescription>
      </DialogHeader>
      
      <div className="grid gap-6 py-2">
        <div className="space-y-2">
          <Label htmlFor="exam-title" className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-4">Título do Exame</Label>
          <Input 
            id="exam-title" 
            name="title" 
            placeholder="Ex: Hemograma Completo"
            value={examData.title} 
            onChange={handleInputChange} 
            required 
            className="rounded-full h-12 bg-secondary/30 border-border/50 px-6 focus:ring-primary/20"
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="exam-professional" className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-4">Médico / Técnico Responsável</Label>
          <Input 
            id="exam-professional" 
            name="professional" 
            placeholder="Nome do profissional"
            value={examData.professional} 
            onChange={handleInputChange} 
            required 
            className="rounded-full h-12 bg-secondary/30 border-border/50 px-6 focus:ring-primary/20"
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="exam-results" className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-4">Laudo e Observações</Label>
          <Textarea 
            id="exam-results" 
            name="results" 
            placeholder="Descreva os resultados detalhadamente..."
            value={examData.results} 
            onChange={handleInputChange} 
            required 
            rows={5} 
            className="rounded-[2rem] bg-secondary/30 border-border/50 p-6 focus:ring-primary/20 resize-none"
          />
        </div>
      </div>

      <DialogFooter className="gap-2 sm:gap-0">
        <Button type="button" variant="ghost" onClick={onCancel} className="rounded-full px-8 h-12 hover:bg-white/5">Cancelar</Button>
        <Button type="submit" className="rounded-full px-8 h-12 shadow-lg shadow-primary/20">Finalizar Registo</Button>
      </DialogFooter>
    </form>
  );
};

export default ExamForm;
