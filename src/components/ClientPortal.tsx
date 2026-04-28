import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { FileText, Download, LogOut, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import jsPDF from 'jspdf';
import { supabase } from '@/lib/supabase';

const ClientPortal = () => {
  const [examCode, setExamCode] = useState('');
  const [foundExam, setFoundExam] = useState(null);
  const [searched, setSearched] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleSearch = async (e) => {
    e.preventDefault();
    setSearched(true);
    
    // Buscar exame no Supabase
    // Como os exames estão dentro da coluna JSONB 'exams' na tabela clients
    const { data: clientsData, error } = await supabase
      .from('clients')
      .select('name, exams');

    if (error) {
      toast({ title: 'Erro', description: 'Não foi possível consultar a base de dados.', variant: 'destructive' });
      return;
    }

    let examFound = null;
    let clientOfExam = null;

    for (const client of clientsData) {
      const exam = client.exams?.find(ex => ex.id.toLowerCase() === examCode.toLowerCase());
      if (exam) {
        examFound = exam;
        clientOfExam = client;
        break;
      }
    }

    if (examFound) {
      setFoundExam({ ...examFound, clientName: clientOfExam.name });
      toast({ title: '✅ Exame encontrado!' });
    } else {
      setFoundExam(null);
      toast({ title: '❌ Exame não encontrado', description: 'Verifique o código e tente novamente.', variant: 'destructive' });
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('clientAuthenticated');
    navigate('/portal');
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
    doc.text(`Cliente: ${exam.clientName}`, 20, 60);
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

  return (
    <div className="min-h-screen bg-background p-4 sm:p-6 md:p-8">
      <header className="max-w-5xl mx-auto flex justify-between items-center mb-8">
        <div className="flex items-center gap-3">
        <img src="/dr.alena.png" alt="Logo Dr. Alena" className="h-10" />
          <h1 className="text-2xl font-bold gradient-text hidden sm:block">Portal do Cliente</h1>
        </div>
        <Button variant="ghost" onClick={handleLogout}>
          <LogOut className="w-4 h-4 mr-2" />
          Sair
        </Button>
      </header>

      <main className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="metric-card rounded-2xl p-8"
        >
          <h2 className="text-xl font-bold text-center">Consultar Exame</h2>
          <p className="text-muted-foreground text-center mb-6">Insira o código único para ver o seu resultado.</p>
          <form onSubmit={handleSearch} className="flex items-center gap-2">
            <div className="flex-grow">
              <Label htmlFor="exam-code" className="sr-only">Código do Exame</Label>
              <Input
                id="exam-code"
                placeholder="Ex: EXM-AC-123"
                value={examCode}
                onChange={(e) => setExamCode(e.target.value)}
                className="font-mono"
                required
              />
            </div>
            <Button type="submit" size="icon">
              <Search className="w-4 h-4" />
            </Button>
          </form>
        </motion.div>

        <AnimatePresence>
          {searched && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mt-8"
            >
              {foundExam ? (
                <div className="metric-card rounded-2xl p-8">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className="text-2xl font-bold gradient-text">{foundExam.title}</h3>
                      <p className="text-muted-foreground">
                        Data: {new Date(foundExam.date).toLocaleDateString('pt-PT')}
                      </p>
                    </div>
                    <Button onClick={() => handleDownloadExam(foundExam)}>
                      <Download className="w-4 h-4 mr-2" />
                      Descarregar PDF
                    </Button>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-foreground">Cliente</h4>
                      <p className="text-muted-foreground">{foundExam.clientName}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">Resultados</h4>
                      <p className="text-muted-foreground whitespace-pre-wrap">{foundExam.results}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">Profissional Responsável</h4>
                      <p className="text-muted-foreground">{foundExam.professional}</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12">
                  <FileText className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground text-lg">Nenhum resultado encontrado para este código.</p>
                  <p className="text-muted-foreground text-sm mt-2">Por favor, verifique o código e tente novamente.</p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default ClientPortal;