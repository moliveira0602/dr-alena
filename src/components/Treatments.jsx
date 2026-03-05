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
  MoreVertical
} from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose, DialogTrigger } from "@/components/ui/dialog";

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
    <form onSubmit={handleSubmit} className="space-y-4">
      <DialogHeader>
        <DialogTitle>{treatment ? 'Editar Tratamento' : 'Novo Tratamento'}</DialogTitle>
        <DialogDescription>Preencha os detalhes do tratamento.</DialogDescription>
      </DialogHeader>
      <div>
        <label className="text-sm font-medium">Nome</label>
        <input type="text" name="name" value={formData.name} onChange={handleInputChange} required className="w-full mt-1 p-2 bg-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary"/> {/* Usando bg-input */}
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium">Categoria</label>
          <input type="text" name="category" value={formData.category} onChange={handleInputChange} required className="w-full mt-1 p-2 bg-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary"/> {/* Usando bg-input */}
        </div>
        <div>
          <label className="text-sm font-medium">Duração (min)</label>
          <input type="text" name="duration" value={formData.duration} onChange={handleInputChange} required className="w-full mt-1 p-2 bg-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary"/> {/* Usando bg-input */}
        </div>
      </div>
      <div>
        <label className="text-sm font-medium">Preço (€)</label>
        <input type="number" name="price" value={formData.price} onChange={handleInputChange} required className="w-full mt-1 p-2 bg-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary"/> {/* Usando bg-input */}
      </div>
      <div>
        <label className="text-sm font-medium">Descrição</label>
        <textarea name="description" value={formData.description} onChange={handleInputChange} rows="3" className="w-full mt-1 p-2 bg-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary"/> {/* Usando bg-input */}
      </div>
      <DialogFooter>
        <Button type="button" variant="ghost" onClick={onCancel}>Cancelar</Button>
        <Button type="submit"><Save className="mr-2 h-4 w-4"/> Guardar</Button>
      </DialogFooter>
    </form>
  )
}

const Treatments = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [treatments, setTreatments] = useState([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTreatment, setEditingTreatment] = useState(null);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [priceMin, setPriceMin] = useState('');
  const [priceMax, setPriceMax] = useState('');
  const [durationMin, setDurationMin] = useState('');
  const [durationMax, setDurationMax] = useState('');

  useEffect(() => {
    const savedTreatments = localStorage.getItem('crmTreatments');
    setTreatments(savedTreatments ? JSON.parse(savedTreatments) : initialTreatments);
  }, []);

  const updateTreatments = (newTreatments) => {
    setTreatments(newTreatments);
    localStorage.setItem('crmTreatments', JSON.stringify(newTreatments));
  };
  
  const handleSaveTreatment = (treatmentData) => {
    if (editingTreatment) {
      const updatedTreatments = treatments.map(t => t.id === editingTreatment.id ? { ...t, ...treatmentData } : t);
      updateTreatments(updatedTreatments);
      toast({ title: "✅ Tratamento atualizado!" });
    } else {
      const newTreatment = { ...treatmentData, id: Date.now() };
      updateTreatments([...treatments, newTreatment]);
      toast({ title: "✅ Tratamento adicionado!" });
    }
    setEditingTreatment(null);
    setIsFormOpen(false);
  };
  
  const handleDeleteTreatment = (treatmentId) => {
    const updatedTreatments = treatments.filter(t => t.id !== treatmentId);
    updateTreatments(updatedTreatments);
    toast({ title: "🗑️ Tratamento apagado." });
  }

  const handleFeatureClick = () => {
    setIsFilterOpen(true);
  };

  const categoriesAll = Array.from(new Set(treatments.map(t => t.category))).sort();

  const parsePrice = (p) => {
    const n = Number(String(p).replace(/[^0-9.-]/g, ''));
    return isNaN(n) ? 0 : n;
  };

  const parseDurationMin = (d) => {
    // Expect formats like "60 min" or "90 min"
    const n = parseInt(String(d), 10);
    return isNaN(n) ? 0 : n;
  };

  const filteredTreatments = treatments.filter(treatment => {
    const matchesSearch = (
      treatment.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      treatment.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Category filter
    const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(treatment.category);

    // Price filter
    const price = parsePrice(treatment.price);
    const minOk = priceMin === '' || price >= Number(priceMin);
    const maxOk = priceMax === '' || price <= Number(priceMax);

    // Duration filter (minutes)
    const dur = parseDurationMin(treatment.duration);
    const dminOk = durationMin === '' || dur >= Number(durationMin);
    const dmaxOk = durationMax === '' || dur <= Number(durationMax);

    return matchesSearch && matchesCategory && minOk && maxOk && dminOk && dmaxOk;
  });

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold gradient-text">Tratamentos</h1>
          <p className="text-muted-foreground mt-1">Gira os procedimentos e protocolos estéticos</p>
        </div>
        <Dialog open={isFormOpen} onOpenChange={(isOpen) => { setIsFormOpen(isOpen); if (!isOpen) setEditingTreatment(null); }}>
          <DialogTrigger asChild>
            <Button><Plus className="w-4 h-4 mr-2" />Novo Tratamento</Button>
          </DialogTrigger>
          <DialogContent>
            <TreatmentForm onSave={handleSaveTreatment} onCancel={() => { setIsFormOpen(false); setEditingTreatment(null); }} treatment={editingTreatment} />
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
              placeholder="Procurar tratamentos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-input border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          <Dialog open={isFilterOpen} onOpenChange={setIsFilterOpen}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Filter className="w-4 h-4 mr-2" />
                Filtros
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[520px]">
              <DialogHeader>
                <DialogTitle>Filtros de Tratamentos</DialogTitle>
                <DialogDescription>Refine os resultados por categoria, preço e duração.</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <p className="text-sm font-medium mb-2">Categorias</p>
                  <div className="grid grid-cols-2 gap-2">
                    {categoriesAll.map(cat => (
                      <label key={cat} className="flex items-center gap-2 text-sm">
                        <input
                          type="checkbox"
                          checked={selectedCategories.includes(cat)}
                          onChange={(e) => {
                            setSelectedCategories(prev => {
                              if (e.target.checked) return [...prev, cat];
                              return prev.filter(c => c !== cat);
                            });
                          }}
                        />
                        <span>{cat}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Preço mínimo (€)</label>
                    <input type="number" value={priceMin} onChange={(e) => setPriceMin(e.target.value)} className="w-full mt-1 p-2 bg-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary" />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Preço máximo (€)</label>
                    <input type="number" value={priceMax} onChange={(e) => setPriceMax(e.target.value)} className="w-full mt-1 p-2 bg-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Duração mínima (min)</label>
                    <input type="number" value={durationMin} onChange={(e) => setDurationMin(e.target.value)} className="w-full mt-1 p-2 bg-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary" />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Duração máxima (min)</label>
                    <input type="number" value={durationMax} onChange={(e) => setDurationMax(e.target.value)} className="w-full mt-1 p-2 bg-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary" />
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="ghost" onClick={() => { setSelectedCategories([]); setPriceMin(''); setPriceMax(''); setDurationMin(''); setDurationMax(''); }}>Limpar</Button>
                <Button onClick={() => setIsFilterOpen(false)}>Aplicar</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredTreatments.map((treatment, index) => (
          <motion.div
            key={treatment.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + index * 0.05 }}
            className="metric-card rounded-2xl p-6 card-hover flex flex-col"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-foreground">{treatment.name}</h3>
                  <p className="text-sm text-muted-foreground">{treatment.category}</p>
                </div>
              </div>
              <Dialog>
                <DialogTrigger asChild>
                    <Button variant="ghost" size="icon"><MoreVertical className="w-5 h-5"/></Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle>Ações</DialogTitle>
                    </DialogHeader>
                    <div className="flex flex-col space-y-2">
                        <Button variant="outline" onClick={() => { setEditingTreatment(treatment); setIsFormOpen(true); }}><Edit className="mr-2 h-4 w-4"/>Editar</Button>
                        <Dialog>
                            <DialogTrigger asChild>
                                <Button variant="destructive"><Trash2 className="mr-2 h-4 w-4"/>Apagar</Button>
                            </DialogTrigger>
                            <DialogContent>
                                <DialogHeader>
                                    <DialogTitle>Apagar Tratamento</DialogTitle>
                                    <DialogDescription>Tem a certeza que quer apagar o tratamento "{treatment.name}"? Esta ação não pode ser revertida.</DialogDescription>
                                </DialogHeader>
                                <DialogFooter>
                                    <DialogClose asChild><Button variant="ghost">Cancelar</Button></DialogClose>
                                    <Button variant="destructive" onClick={() => handleDeleteTreatment(treatment.id)}>Sim, Apagar</Button>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>
                    </div>
                </DialogContent>
              </Dialog>
            </div>

            <p className="text-foreground text-sm mb-4 flex-grow">{treatment.description}</p>
            
            <div className="grid grid-cols-2 gap-4 text-left border-t pt-4">
                <div>
                    <p className="text-xs text-muted-foreground">Preço</p>
                    <p className="text-md font-semibold text-foreground">€ {treatment.price}</p>
                </div>
                <div>
                    <p className="text-xs text-muted-foreground">Duração</p>
                    <p className="text-md font-semibold text-foreground">{treatment.duration}</p>
                </div>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredTreatments.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <Sparkles className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground text-lg">Nenhum tratamento encontrado</p>
          <p className="text-muted-foreground text-sm mt-2">Tente ajustar os filtros de busca</p>
        </motion.div>
      )}
    </div>
  );
};

export default Treatments;