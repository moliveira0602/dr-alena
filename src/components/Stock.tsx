import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Package, 
  Plus, 
  Search, 
  AlertTriangle, 
  FileText, 
  ShoppingCart, 
  X,
  Clock,
  Edit,
  Trash2,
  Save,
  ArrowUpRight
} from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose, DialogTrigger } from "@/components/ui/dialog";
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Textarea } from '@/components/ui/textarea';
import { format, differenceInDays, parseISO } from 'date-fns';
import { useApp } from '@/lib/context/AppContext';
import { useNavigate } from 'react-router-dom';

const initialStock = [
  { id: 1, name: 'Botox (50 Unidades)', category: 'Toxina Botulínica', supplier: 'PharmaEstetic', quantity: 2, minStock: 5, price: 150, lot: 'BXT50-2025A', expiry: '2026-08-31' },
  { id: 2, name: 'Ácido Hialurónico (1ml)', category: 'Preenchimento', supplier: 'Galderma', quantity: 15, minStock: 10, price: 80, lot: 'AH-REST-2025B', expiry: '2027-01-15' },
  { id: 3, name: 'Seringas (Caixa 100)', category: 'Consumíveis', supplier: 'MedSupply', quantity: 10, minStock: 4, price: 25, lot: 'SYR100-2024C', expiry: '2028-12-01' },
  { id: 4, name: 'Luvas (Caixa 100)', category: 'Consumíveis', supplier: 'MedSupply', quantity: 8, minStock: 5, price: 15, lot: 'GLV100-2024D', expiry: '2029-05-20' },
  { id: 5, name: 'Creme Anestésico', category: 'Anestésicos', supplier: 'PharmaEstetic', quantity: 25, minStock: 10, price: 30, lot: 'ANES-2025E', expiry: '2025-11-30' },
];

const ProductForm = ({ onSave, onCancel, product, setNotifications }) => {
  const [formData, setFormData] = useState(product || { name: '', category: '', supplier: '', quantity: '', minStock: '', price: '', lot: '', expiry: '' });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
    if(parseInt(formData.quantity) <= parseInt(formData.minStock)) {
        setNotifications(prev => [{
            id: Date.now(),
            type: 'warning',
            icon: 'AlertTriangle',
            title: 'Stock Crítico',
            message: `Inventário de ${formData.name} abaixo do limite de segurança.`,
            time: 'Agora',
            read: false,
            details: { product: formData.name, currentStock: formData.quantity, minStock: formData.minStock, supplier: formData.supplier }
        }, ...prev]);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
        <DialogHeader>
            <DialogTitle className="text-3xl font-extrabold tracking-tight font-montserrat">{product ? 'Editar Produto' : 'Novo Insumo'}</DialogTitle>
            <DialogDescription>Registo técnico de materiais e consumíveis.</DialogDescription>
        </DialogHeader>
        
        <div className="grid gap-6 py-2">
            <div className="space-y-2">
                <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-4">Nome do Produto</Label>
                <Input name="name" value={formData.name} onChange={handleInputChange} required className="rounded-full h-12 bg-secondary/30 border-border/50 px-6 focus:ring-primary/20" />
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-4">Categoria</Label>
                    <Input name="category" value={formData.category} onChange={handleInputChange} className="rounded-full h-12 bg-secondary/30 border-border/50 px-6 focus:ring-primary/20" />
                </div>
                <div className="space-y-2">
                    <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-4">Fornecedor</Label>
                    <Input name="supplier" value={formData.supplier} onChange={handleInputChange} className="rounded-full h-12 bg-secondary/30 border-border/50 px-6 focus:ring-primary/20" />
                </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
                 <div className="space-y-2">
                    <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-4">Preço Custo</Label>
                    <Input name="price" type="number" value={formData.price} onChange={handleInputChange} className="rounded-full h-12 bg-secondary/30 border-border/50 px-6 focus:ring-primary/20" />
                </div>
                <div className="space-y-2">
                    <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-4">Qtd. Atual</Label>
                    <Input name="quantity" type="number" value={formData.quantity} onChange={handleInputChange} required className="rounded-full h-12 bg-secondary/30 border-border/50 px-6 focus:ring-primary/20" />
                </div>
                <div className="space-y-2">
                    <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-4">Stock Mín.</Label>
                    <Input name="minStock" type="number" value={formData.minStock} onChange={handleInputChange} className="rounded-full h-12 bg-secondary/30 border-border/50 px-6 focus:ring-primary/20" />
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-4">Lote / ID</Label>
                    <Input name="lot" value={formData.lot} onChange={handleInputChange} className="rounded-full h-12 bg-secondary/30 border-border/50 px-6 focus:ring-primary/20" />
                </div>
                <div className="space-y-2">
                    <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-4">Data Validade</Label>
                    <Input name="expiry" type="date" value={formData.expiry} onChange={handleInputChange} className="rounded-full h-12 bg-secondary/30 border-border/50 px-6 focus:ring-primary/20" />
                </div>
            </div>
        </div>

        <DialogFooter className="gap-2">
            <Button type="button" variant="ghost" onClick={onCancel} className="rounded-full px-8 h-12">Cancelar</Button>
            <Button type="submit" className="rounded-full px-8 h-12 shadow-lg shadow-primary/20">Guardar Alterações</Button>
        </DialogFooter>
    </form>
  )
}

const Stock = () => {
  const { setNotifications } = useApp();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [stock, setStock] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [showLowStock, setShowLowStock] = useState(false);
  const [isInfoOpen, setIsInfoOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  
  useEffect(() => {
    const savedStock = localStorage.getItem('crmStock');
    setStock(savedStock ? JSON.parse(savedStock) : initialStock);
  }, []);

  const updateStock = (newStock) => {
    setStock(newStock);
    localStorage.setItem('crmStock', JSON.stringify(newStock));
  };
  
  const handleSaveProduct = (productData) => {
    if (editingProduct) {
      updateStock(stock.map(p => p.id === editingProduct.id ? { ...p, ...productData } : p));
      toast({ title: "✅ Produto atualizado!" });
    } else {
      updateStock([...stock, { ...productData, id: Date.now() }]);
      toast({ title: "✅ Produto adicionado!" });
    }
    setEditingProduct(null);
    setIsFormOpen(false);
  };
  
  const handleCreatePurchaseOrder = (products) => {
    toast({
        title: "🛒 Ordem de Compra Gerada",
        description: `${products.length} itens adicionados à requisição pendente.`,
    });
    setShowLowStock(false);
  };

  const filteredStock = stock.filter(product =>
    (product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const lowStockItems = stock.filter(p => p.quantity <= p.minStock);
  const totalValue = stock.reduce((acc, p) => acc + (p.quantity * p.price), 0);

  const getExpiryStatus = (dateString) => {
    if (!dateString) return { text: 'N/A', color: 'text-muted-foreground', bg: 'bg-muted/10' };
    const daysLeft = differenceInDays(parseISO(dateString), new Date());
    if (daysLeft < 0) return { text: 'Expirado', color: 'text-destructive', bg: 'bg-destructive/10' };
    if (daysLeft <= 30) return { text: `${daysLeft} dias`, color: 'text-warning', bg: 'bg-warning/10' };
    return { text: format(parseISO(dateString), 'dd/MM/yyyy'), color: 'text-success', bg: 'bg-success/10' };
  };

  return (
    <div className="space-y-8 pb-12">
      <Dialog open={showLowStock} onOpenChange={setShowLowStock}>
        <DialogContent className="sm:max-w-lg rounded-[2.5rem] border-warning/20">
            <DialogHeader>
                <DialogTitle className="flex items-center text-2xl font-extrabold font-montserrat">
                  <AlertTriangle className="w-6 h-6 mr-3 text-warning"/>
                  Alerta de Reposição
                </DialogTitle>
                <DialogDescription>Os itens abaixo estão operando em níveis críticos de stock.</DialogDescription>
            </DialogHeader>
            <div className="my-6 space-y-3 max-h-80 overflow-y-auto px-1">
                {lowStockItems.map(item => (
                    <div key={item.id} className="p-4 bg-secondary/30 backdrop-blur-sm border border-border/50 rounded-3xl flex justify-between items-center group hover:bg-secondary/50 transition-colors">
                        <div>
                            <p className="font-bold text-foreground group-hover:text-primary transition-colors">{item.name}</p>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mt-1">
                              Atual: <span className="text-warning">{item.quantity}</span> | Mínimo: {item.minStock}
                            </p>
                        </div>
                        <span className="text-xs font-bold text-muted-foreground bg-black/20 px-3 py-1 rounded-full">{item.supplier}</span>
                    </div>
                ))}
            </div>
            <DialogFooter className="gap-2">
                <Button variant="ghost" className="rounded-full px-6" onClick={() => setShowLowStock(false)}>Fechar</Button>
                <Button className="rounded-full px-8 shadow-lg shadow-primary/20" onClick={() => handleCreatePurchaseOrder(lowStockItems)}>
                  <ShoppingCart className="w-4 h-4 mr-2"/>
                  Gerar Ordem de Compra
                </Button>
            </DialogFooter>
        </DialogContent>
      </Dialog>
      
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-extrabold tracking-[-0.05em] font-montserrat text-foreground">Gestão de Inventário</h1>
          <p className="text-muted-foreground mt-2 text-lg font-medium">Monitorização e controlo de insumos clínicos.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="rounded-full px-6 h-12 border-border/50 hover:bg-white/5" onClick={() => navigate('/reports')}>
            <FileText className="w-4 h-4 mr-2 text-primary/60" />
            Relatórios
          </Button>
          <Dialog open={isFormOpen} onOpenChange={(isOpen) => { setIsFormOpen(isOpen); if (!isOpen) setEditingProduct(null); }}>
            <DialogTrigger asChild>
              <Button className="rounded-full px-8 h-12 shadow-xl shadow-primary/20 hover:scale-[1.02] transition-all">
                <Plus className="w-5 h-5 mr-2" />
                Novo Produto
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px] rounded-[2.5rem] border-primary/10">
              <ProductForm 
                  onSave={handleSaveProduct} 
                  onCancel={() => { setIsFormOpen(false); setEditingProduct(null); }} 
                  product={editingProduct}
                  setNotifications={setNotifications}
              />
            </DialogContent>
          </Dialog>
        </div>
      </motion.div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }} className="bg-card/40 backdrop-blur-xl border border-border/40 rounded-[2.5rem] p-8 ring-1 ring-primary/5">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground mb-4">Capital em Stock</h3>
            <p className="text-4xl font-extrabold text-foreground font-montserrat tracking-tighter">€{totalValue.toLocaleString('pt-PT', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
            <div className="mt-4 h-1.5 w-full bg-secondary/50 rounded-full overflow-hidden">
               <div className="h-full bg-primary/40 w-[65%]" />
            </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} className="bg-card/40 backdrop-blur-xl border border-border/40 rounded-[2.5rem] p-8 ring-1 ring-primary/5">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground mb-4">SKUs Registados</h3>
            <p className="text-4xl font-extrabold text-foreground font-montserrat tracking-tighter">{stock.length}</p>
            <div className="mt-4 flex gap-1">
              {[1,2,3,4,5,6].map(i => <div key={i} className="h-1.5 flex-1 bg-primary/20 rounded-full" />)}
            </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }} 
          animate={{ opacity: 1, scale: 1 }} 
          transition={{ delay: 0.3 }} 
          className={`bg-card/40 backdrop-blur-xl border-2 rounded-[2.5rem] p-8 cursor-pointer transition-all duration-500 hover:scale-[1.02] ${lowStockItems.length > 0 ? 'border-warning/30 ring-4 ring-warning/5 shadow-2xl shadow-warning/10' : 'border-border/40 ring-1 ring-primary/5'}`} 
          onClick={() => lowStockItems.length > 0 && setShowLowStock(true)}
        >
            <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground mb-4 flex items-center">
                <AlertTriangle className={`w-4 h-4 mr-2 ${lowStockItems.length > 0 ? 'text-warning animate-pulse' : ''}`} />
                Rupturas Críticas
            </h3>
            <p className={`text-4xl font-extrabold font-montserrat tracking-tighter ${lowStockItems.length > 0 ? 'text-warning' : 'text-foreground'}`}>{lowStockItems.length}</p>
            <p className="text-xs text-muted-foreground mt-4 font-medium">Itens abaixo do stock de segurança</p>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="bg-card/30 backdrop-blur-md border border-border/50 rounded-full p-2 pl-6">
        <div className="flex items-center gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-0 top-1/2 transform -translate-y-1/2 text-muted-foreground/60 w-5 h-5 pointer-events-none" />
            <input 
              type="text" 
              placeholder="Pesquisar por SKU, categoria ou fornecedor..." 
              value={searchTerm} 
              onChange={(e) => setSearchTerm(e.target.value)} 
              className="w-full pl-8 pr-4 py-2 bg-transparent border-none focus:ring-0 text-foreground placeholder:text-muted-foreground/40 text-sm"
            />
          </div>
          <Button variant="ghost" className="rounded-full px-6 text-muted-foreground hover:text-foreground hover:bg-white/5 font-bold text-xs uppercase tracking-widest">
            Exportar CSV
          </Button>
        </div>
      </motion.div>

      {/* Modal de Detalhes do Produto */}
      <Dialog open={isInfoOpen} onOpenChange={(o) => { setIsInfoOpen(o); if (!o) setSelectedProduct(null); }}>
        <DialogContent className="sm:max-w-lg rounded-[2.5rem] border-primary/10 p-8 shadow-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-extrabold font-montserrat">Ficha do Produto</DialogTitle>
            <DialogDescription>Análise técnica detalhada e gestão de inventário.</DialogDescription>
          </DialogHeader>
          {selectedProduct && (
            <div className="space-y-8 mt-6">
              <div className="flex items-center gap-4 bg-secondary/20 p-6 rounded-[2rem] border border-border/30">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center">
                  <Package className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-foreground font-montserrat">{selectedProduct.name}</h4>
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mt-1">{selectedProduct.category}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-4">
                   <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1">Fornecedor Principal</p>
                    <p className="font-bold text-foreground">{selectedProduct.supplier || '—'}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1">Validade Clínica</p>
                    {(() => {
                      const info = getExpiryStatus(selectedProduct.expiry);
                      return <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${info.bg} ${info.color}`}>{info.text}</span>;
                    })()}
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1">Nível de Stock</p>
                    <div className="flex items-center gap-3">
                      <span className="font-bold font-montserrat text-lg">{selectedProduct.quantity} / {selectedProduct.minStock}</span>
                    </div>
                    <Progress value={(selectedProduct.quantity / (selectedProduct.minStock * 2)) * 100} className="h-2 w-32 mt-2" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1">Lote de Segurança</p>
                    <code className="text-xs font-bold font-mono bg-black/30 px-2 py-1 rounded-md border border-white/5">{selectedProduct.lot || 'N/A'}</code>
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <Button variant="ghost" className="rounded-full px-6" onClick={() => setIsInfoOpen(false)}>Fechar</Button>
                <Button className="rounded-full px-8 shadow-lg shadow-primary/20" onClick={() => { setIsInfoOpen(false); setEditingProduct(selectedProduct); setIsFormOpen(true); }}>
                  Editar Produto
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
      
      <div className="bg-card/20 backdrop-blur-xl border border-border/40 rounded-[2.5rem] overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-border/40 bg-white/5">
              <th className="p-6 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">Produto / SKU</th>
              <th className="p-6 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">Fornecedor</th>
              <th className="p-6 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">Inventário</th>
              <th className="p-6 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">Validade</th>
              <th className="p-6 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground text-right">Ações</th>
            </tr>
          </thead>
          <tbody>
            <AnimatePresence mode="popLayout">
              {filteredStock.map((product, index) => {
                  const stockPercentage = (product.quantity / (product.minStock * 2)) * 100;
                  const expiryInfo = getExpiryStatus(product.expiry);
                return (
                <motion.tr 
                  key={product.id} 
                  layout 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  transition={{ delay: index * 0.05 }}
                  className="border-b border-border/20 last:border-0 hover:bg-white/5 cursor-pointer transition-colors group" 
                  onClick={() => { setSelectedProduct(product); setIsInfoOpen(true); }}
                >
                  <td className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-primary/5 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <Package className="w-5 h-5 text-primary/60 group-hover:text-primary transition-colors" />
                      </div>
                      <div>
                        <p className="font-bold text-foreground font-montserrat">{product.name}</p>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{product.category}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-6">
                    <span className="text-sm font-medium text-muted-foreground">{product.supplier || '—'}</span>
                  </td>
                  <td className="p-6">
                    <div className="flex items-center gap-4 min-w-[140px]">
                      <span className={`text-sm font-bold font-montserrat ${product.quantity <= product.minStock ? 'text-warning' : 'text-foreground'}`}>
                        {product.quantity} <span className="text-muted-foreground/40 font-normal">/ {product.minStock}</span>
                      </span>
                      <div className="flex-1 h-1.5 bg-secondary/30 rounded-full overflow-hidden max-w-[100px]">
                         <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${Math.min(stockPercentage, 100)}%` }}
                          className={`h-full ${product.quantity <= product.minStock ? 'bg-warning' : 'bg-primary'}`} 
                        />
                      </div>
                    </div>
                  </td>
                  <td className="p-6">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${expiryInfo.bg} ${expiryInfo.color}`}>
                      {expiryInfo.text}
                    </span>
                  </td>
                  <td className="p-6 text-right">
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="rounded-full hover:bg-primary/10 hover:text-primary transition-all"
                      onClick={(e) => { e.stopPropagation(); setEditingProduct(product); setIsFormOpen(true); }}
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  </td>
                </motion.tr>
              )})}
            </AnimatePresence>
          </tbody>
        </table>
        {filteredStock.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <Package className="w-20 h-20 text-muted-foreground/20 mb-6" />
            <h3 className="text-xl font-bold text-muted-foreground">Inventário não localizado</h3>
            <p className="text-sm text-muted-foreground/60 max-w-xs mt-2">
              Não encontramos resultados para os critérios de pesquisa informados.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Stock;