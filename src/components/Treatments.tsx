import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, 
  Plus, 
  Search, 
  Filter,
  Edit,
  Trash2,
  Save,
  MoreVertical,
  Clock
} from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';
import { useApp } from '@/lib/context/AppContext';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose, DialogTrigger } from "@/components/ui/dialog";
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';

const initialTreatments = [
    {
      id: 1,
      name: 'Ácido Hialurónico',
      category: 'Preenchimento',
      duration: '60 min',
      price: '800',
      description: 'Preenchimento facial para rugas e sulcos, visando restaurar o volume e a hidratação da pele.',
    },
    {
      id: 2,
      name: 'Botox',
      category: 'Toxina Botulínica',
      duration: '30 min',
      price: '600',
      description: 'Aplicação de toxina botulínica para suavizar rugas de expressão e prevenir o envelhecimento.',
    },
    {
      id: 3,
      name: 'Preenchimento Labial',
      category: 'Preenchimento',
      duration: '45 min',
      price: '700',
      description: 'Aumento e definição dos lábios com ácido hialurónico, para um contorno mais jovem e hidratado.',
    },
    {
      id: 4,
      name: 'Programa Perda de Peso',
      category: 'Emagrecimento',
      duration: '90 min',
      price: '1200',
      description: 'Programa completo e personalizado de emagrecimento com acompanhamento médico e nutricional.',
    },
    {
      id: 5,
      name: 'Skincare Facial',
      category: 'Cuidados',
      duration: '75 min',
      price: '400',
      description: 'Tratamento facial completo para rejuvenescimento, incluindo limpeza profunda, hidratação e renovação celular.',
    }
];

const TreatmentForm = ({ onSave, onCancel, treatment }) => {
  const [formData, setFormData] = useState(treatment || { name: '', category: '', duration: '', price: '', description: '' });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };
  
  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <DialogHeader>
        <DialogTitle className="text-3xl font-extrabold tracking-tight font-montserrat">{treatment ? 'Editar Protocolo' : 'Novo Protocolo'}</DialogTitle>
        <DialogDescription>Configure os parâmetros técnicos e financeiros do tratamento.</DialogDescription>
      </DialogHeader>
      
      <div className="grid gap-6 py-2">
        <div className="space-y-2">
          <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-4">Nome do Tratamento</Label>
          <Input name="name" value={formData.name} onChange={handleInputChange} required className="rounded-full h-12 bg-secondary/30 border-border/50 px-6 focus:ring-primary/20" />
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-4">Categoria</Label>
            <Input name="category" value={formData.category} onChange={handleInputChange} required className="rounded-full h-12 bg-secondary/30 border-border/50 px-6 focus:ring-primary/20" />
          </div>
          <div className="space-y-2">
            <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-4">Duração</Label>
            <Input name="duration" value={formData.duration} onChange={handleInputChange} required placeholder="Ex: 60 min" className="rounded-full h-12 bg-secondary/30 border-border/50 px-6 focus:ring-primary/20" />
          </div>
        </div>

        <div className="space-y-2">
          <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-4">Preço (€)</Label>
          <Input type="number" name="price" value={formData.price} onChange={handleInputChange} required className="rounded-full h-12 bg-secondary/30 border-border/50 px-6 focus:ring-primary/20" />
        </div>

        <div className="space-y-2">
          <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-4">Descrição Clínica</Label>
          <Textarea name="description" value={formData.description} onChange={handleInputChange} rows={3} className="rounded-3xl bg-secondary/30 border-border/50 p-6 focus:ring-primary/20" />
        </div>
      </div>

      <DialogFooter className="gap-2">
        <Button type="button" variant="ghost" onClick={onCancel} className="rounded-full px-8 h-12">Cancelar</Button>
        <Button type="submit" className="rounded-full px-8 h-12 shadow-lg shadow-primary/20">
          <Save className="mr-2 h-4 w-4"/> Guardar Tratamento
        </Button>
      </DialogFooter>
    </form>
  )
}

const Treatments = () => {
  const { toast } = useToast();
  const { treatments, addTreatment, updateTreatment, deleteTreatment } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTreatment, setEditingTreatment] = useState(null);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [priceMin, setPriceMin] = useState('');
  const [priceMax, setPriceMax] = useState('');
  const [durationMin, setDurationMin] = useState('');
  const [durationMax, setDurationMax] = useState('');

  const handleSaveTreatment = (treatmentData) => {
    if (editingTreatment) {
      updateTreatment({ ...editingTreatment, ...treatmentData });
      toast({ title: "✅ Tratamento atualizado!" });
    } else {
      const newTreatment = { ...treatmentData, id: Date.now() };
      addTreatment(newTreatment);
      toast({ title: "✅ Tratamento adicionado!" });
    }
    setEditingTreatment(null);
    setIsFormOpen(false);
  };
  
  const handleDeleteTreatment = (treatmentId) => {
    deleteTreatment(treatmentId);
    toast({ title: "🗑️ Tratamento apagado." });
  }


  const categoriesAll = Array.from(new Set(treatments.map(t => t.category))).sort();

  const parsePrice = (p) => {
    const n = Number(String(p).replace(/[^0-9.-]/g, ''));
    return isNaN(n) ? 0 : n;
  };

  const parseDurationMin = (d) => {
    const n = parseInt(String(d), 10);
    return isNaN(n) ? 0 : n;
  };

  const filteredTreatments = treatments.filter(treatment => {
    const matchesSearch = (
      treatment.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      treatment.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(treatment.category);
    const price = parsePrice(treatment.price);
    const minOk = priceMin === '' || price >= Number(priceMin);
    const maxOk = priceMax === '' || price <= Number(priceMax);
    const dur = parseDurationMin(treatment.duration);
    const dminOk = durationMin === '' || dur >= Number(durationMin);
    const dmaxOk = durationMax === '' || dur <= Number(durationMax);

    return matchesSearch && matchesCategory && minOk && maxOk && dminOk && dmaxOk;
  });

  return (
    <div className="space-y-8 pb-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-6"
      >
        <div>
          <h1 className="text-4xl font-extrabold tracking-[-0.05em] font-montserrat text-foreground">
            Catálogo de Tratamentos
          </h1>
          <p className="text-muted-foreground mt-2 text-lg">
            Definição de protocolos clínicos, precificação e durações.
          </p>
        </div>
        <Dialog open={isFormOpen} onOpenChange={(isOpen) => { setIsFormOpen(isOpen); if (!isOpen) setEditingTreatment(null); }}>
          <DialogTrigger asChild>
            <Button className="rounded-full px-8 h-12 shadow-xl shadow-primary/20 hover:scale-[1.02] transition-all">
              <Plus className="w-5 h-5 mr-2" />
              Novo Tratamento
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px] rounded-[2.5rem] border-primary/10">
            <TreatmentForm onSave={handleSaveTreatment} onCancel={() => { setIsFormOpen(false); setEditingTreatment(null); }} treatment={editingTreatment} />
          </DialogContent>
        </Dialog>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-card/30 backdrop-blur-md border border-border/50 rounded-full p-2 pl-6 flex flex-col md:flex-row items-center gap-4"
      >
        <div className="flex-1 relative w-full">
          <Search className="absolute left-0 top-1/2 transform -translate-y-1/2 text-muted-foreground/60 w-5 h-5 pointer-events-none" />
          <input
            type="text"
            placeholder="Pesquisar por protocolo ou categoria..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-8 pr-4 py-2 bg-transparent border-none focus:ring-0 text-foreground placeholder:text-muted-foreground/40 text-sm"
          />
        </div>
        
        <Dialog open={isFilterOpen} onOpenChange={setIsFilterOpen}>
          <DialogTrigger asChild>
            <Button variant="ghost" className="rounded-full h-10 px-6 hover:bg-white/5 text-muted-foreground hover:text-foreground">
              <Filter className="w-4 h-4 mr-2" />
              Filtros Avançados
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px] rounded-[2.5rem] p-8 border-primary/10 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="text-2xl font-extrabold font-montserrat">Filtros de Catálogo</DialogTitle>
              <DialogDescription>Refine a visualização dos tratamentos disponíveis.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-6 py-6">
              <div className="space-y-3">
                <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-4">Categorias</Label>
                <div className="flex flex-wrap gap-2 px-2">
                  {categoriesAll.map(cat => (
                    <Button 
                      key={cat}
                      variant={selectedCategories.includes(cat) ? 'default' : 'outline'}
                      size="sm"
                      className="rounded-full px-4 text-xs font-bold"
                      onClick={() => {
                        setSelectedCategories(prev => 
                          prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
                        );
                      }}
                    >
                      {cat}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-4">Preço Mín (€)</Label>
                  <Input type="number" value={priceMin} onChange={(e) => setPriceMin(e.target.value)} className="rounded-full h-10 bg-secondary/30 border-border/40" />
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-4">Preço Máx (€)</Label>
                  <Input type="number" value={priceMax} onChange={(e) => setPriceMax(e.target.value)} className="rounded-full h-10 bg-secondary/30 border-border/40" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-4">Dur. Mín (min)</Label>
                  <Input type="number" value={durationMin} onChange={(e) => setDurationMin(e.target.value)} className="rounded-full h-10 bg-secondary/30 border-border/40" />
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-4">Dur. Máx (min)</Label>
                  <Input type="number" value={durationMax} onChange={(e) => setDurationMax(e.target.value)} className="rounded-full h-10 bg-secondary/30 border-border/40" />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="ghost" className="rounded-full px-6" onClick={() => { setSelectedCategories([]); setPriceMin(''); setPriceMax(''); setDurationMin(''); setDurationMax(''); }}>Limpar Filtros</Button>
              <Button className="rounded-full px-8" onClick={() => setIsFilterOpen(false)}>Aplicar</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredTreatments.map((treatment, index) => (
            <motion.div
              key={treatment.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ delay: index * 0.05, duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
              className="bg-card/40 backdrop-blur-xl border border-border/40 rounded-[2.5rem] p-8 transition-all duration-400 ease-framer ring-1 ring-primary/5 hover:ring-primary/20 group relative overflow-hidden flex flex-col"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl -mr-16 -mt-16 group-hover:bg-primary/10 transition-colors" />
              
              <div className="flex items-start justify-between mb-6 relative">
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                  <Sparkles className="w-7 h-7 text-primary" />
                </div>
                
                <div className="flex gap-2">
                   <Button 
                    variant="ghost" 
                    size="icon" 
                    className="rounded-full h-10 w-10 hover:bg-primary/10 hover:text-primary transition-colors"
                    onClick={() => { setEditingTreatment(treatment); setIsFormOpen(true); }}
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="ghost" size="icon" className="rounded-full h-10 w-10 hover:bg-destructive/10 hover:text-destructive transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="rounded-[2rem] border-destructive/20">
                      <DialogHeader>
                        <DialogTitle className="text-2xl font-bold font-montserrat">Eliminar Tratamento</DialogTitle>
                        <DialogDescription>
                          Deseja remover "{treatment.name}" do catálogo? Esta ação não pode ser desfeita.
                        </DialogDescription>
                      </DialogHeader>
                      <DialogFooter className="gap-2">
                        <DialogClose asChild><Button variant="ghost" className="rounded-full px-6">Cancelar</Button></DialogClose>
                        <Button variant="destructive" className="rounded-full px-6" onClick={() => handleDeleteTreatment(treatment.id)}>Confirmar</Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>

              <div className="flex-grow">
                <h3 className="text-2xl font-extrabold text-foreground group-hover:text-primary transition-colors font-montserrat tracking-tight mb-1">
                  {treatment.name}
                </h3>
                <span className="px-3 py-1 rounded-full bg-secondary/50 border border-border/20 text-[10px] font-bold uppercase tracking-widest text-muted-foreground inline-block mb-4">
                  {treatment.category}
                </span>
                <p className="text-sm text-muted-foreground leading-relaxed mb-8">
                  {treatment.description}
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-4 border-t border-border/20 pt-6 mt-auto">
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold mb-1">Duração</p>
                  <p className="text-lg font-bold font-montserrat tracking-tight flex items-center gap-2">
                    <Clock className="w-4 h-4 text-primary/60" />
                    {treatment.duration}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold mb-1">Valor Médio</p>
                  <p className="text-2xl font-extrabold text-primary font-montserrat tracking-tighter">
                    €{treatment.price}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filteredTreatments.length === 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center justify-center py-24 text-center bg-card/10 border border-dashed border-border/40 rounded-[2.5rem]"
        >
          <div className="w-20 h-20 bg-secondary/50 rounded-full flex items-center justify-center mb-6">
            <Sparkles className="w-10 h-10 text-muted-foreground/30" />
          </div>
          <h3 className="text-xl font-bold text-foreground mb-2">Nenhum protocolo encontrado</h3>
          <p className="text-muted-foreground max-w-xs">
            Ajuste os filtros ou o termo de pesquisa para encontrar o tratamento desejado.
          </p>
        </motion.div>
      )}
    </div>
  );
};

export default Treatments;