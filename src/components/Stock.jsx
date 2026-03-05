import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Package, Plus, Search, AlertTriangle, FileText, ShoppingCart, X } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose, DialogTrigger } from "@/components/ui/dialog";
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { format, differenceInDays, parseISO } from 'date-fns';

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
            title: 'Stock Baixo',
            message: `O stock de ${formData.name} está com apenas ${formData.quantity} unidades.`,
            time: 'Agora',
            read: false,
            details: { product: formData.name, currentStock: formData.quantity, minStock: formData.minStock, supplier: formData.supplier }
        }, ...prev]);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
        <DialogHeader>
            <DialogTitle>{product ? 'Editar Produto' : 'Novo Produto'}</DialogTitle>
            <DialogDescription>Preencha os detalhes do produto em stock.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">Nome</Label>
                <Input id="name" name="name" value={formData.name} onChange={handleInputChange} className="col-span-3" required />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="category" className="text-right">Categoria</Label>
                <Input id="category" name="category" value={formData.category} onChange={handleInputChange} className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="supplier" className="text-right">Fornecedor</Label>
                <Input id="supplier" name="supplier" value={formData.supplier} onChange={handleInputChange} className="col-span-3" />
            </div>
             <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="price" className="text-right">Preço (€)</Label>
                <Input id="price" name="price" type="number" value={formData.price} onChange={handleInputChange} className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="quantity" className="text-right">Quantidade</Label>
                <Input id="quantity" name="quantity" type="number" value={formData.quantity} onChange={handleInputChange} className="col-span-3" required />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="minStock" className="text-right">Stock Mínimo</Label>
                <Input id="minStock" name="minStock" type="number" value={formData.minStock} onChange={handleInputChange} className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="lot" className="text-right">Lote</Label>
                <Input id="lot" name="lot" value={formData.lot} onChange={handleInputChange} className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="expiry" className="text-right">Validade</Label>
                <Input id="expiry" name="expiry" type="date" value={formData.expiry} onChange={handleInputChange} className="col-span-3" />
            </div>
        </div>
        <DialogFooter>
            <DialogClose asChild><Button type="button" variant="ghost" onClick={onCancel}>Cancelar</Button></DialogClose>
            <Button type="submit">Salvar</Button>
        </DialogFooter>
    </form>
  )
}

const Stock = ({ setNotifications, setActiveSection }) => {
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
        title: "🛒 Ordem de Compra Criada",
        description: `Pedido para ${products.map(p => p.name).join(', ')} enviado ao fornecedor.`,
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
    if (!dateString) return { text: 'N/A', color: 'text-muted-foreground' }; // Corrigido para muted-foreground
    const daysLeft = differenceInDays(parseISO(dateString), new Date());
    if (daysLeft < 0) return { text: 'Expirado', color: 'text-destructive' }; // Usando a nova cor semântica
    if (daysLeft <= 30) return { text: `Expira em ${daysLeft} dias`, color: 'text-warning' }; // Usando a nova cor semântica
    return { text: format(parseISO(dateString), 'dd/MM/yyyy'), color: 'text-success' }; // Usando a nova cor semântica
  };

  return (
    <div className="space-y-6">
      <Dialog open={showLowStock} onOpenChange={setShowLowStock}>
        <DialogContent className="sm:max-w-lg">
            <DialogHeader>
                <DialogTitle className="flex items-center"><AlertTriangle className="w-5 h-5 mr-2 text-warning"/>Produtos com Stock Baixo</DialogTitle> {/* Usando a nova cor semântica */}
                <DialogDescription>Os seguintes produtos atingiram ou estão abaixo do nível mínimo de stock. Crie uma ordem de compra.</DialogDescription>
            </DialogHeader>
            <div className="my-4 space-y-3 max-h-60 overflow-y-auto">
                {lowStockItems.map(item => (
                    <div key={item.id} className="p-3 bg-secondary rounded-lg flex justify-between items-center"> {/* Adicionado flex e items-center */}
                        <div>
                            <p className="font-semibold">{item.name}</p>
                            <p className="text-sm text-muted-foreground">Atual: {item.quantity} | Mínimo: {item.minStock}</p>
                        </div>
                        <p className="text-sm font-medium">{item.supplier}</p>
                    </div>
                ))}
            </div>
            <DialogFooter>
                <Button variant="ghost" onClick={() => setShowLowStock(false)}>Fechar</Button>
                <Button onClick={() => handleCreatePurchaseOrder(lowStockItems)}><ShoppingCart className="w-4 h-4 mr-2"/>Criar Ordem de Compra</Button>
            </DialogFooter>
        </DialogContent>
      </Dialog>
      
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold gradient-text">Gestão de Stock</h1>
          <p className="text-muted-foreground mt-1">Controle o inventário da sua clínica de forma proativa.</p>
        </div>
        <Dialog open={isFormOpen} onOpenChange={(isOpen) => { setIsFormOpen(isOpen); if (!isOpen) setEditingProduct(null); }}>
          <DialogTrigger asChild>
            <Button><Plus className="w-4 h-4 mr-2" />Novo Produto</Button>
          </DialogTrigger>
          <DialogContent>
            <ProductForm 
                onSave={handleSaveProduct} 
                onCancel={() => { setIsFormOpen(false); setEditingProduct(null); }} 
                product={editingProduct}
                setNotifications={setNotifications}
            />
          </DialogContent>
        </Dialog>
      </motion.div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0, y: 20, delay: 0.1 }} animate={{ opacity: 1, y: 0 }} className="metric-card rounded-2xl p-6">
            <h3 className="text-muted-foreground text-sm font-medium">Valor Total do Stock</h3>
            <p className="text-3xl font-bold text-foreground mt-2">€{totalValue.toLocaleString('pt-PT', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20, delay: 0.2 }} animate={{ opacity: 1, y: 0 }} className="metric-card rounded-2xl p-6">
            <h3 className="text-muted-foreground text-sm font-medium">Itens Totais</h3>
            <p className="text-3xl font-bold text-foreground mt-2">{stock.length}</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20, delay: 0.3 }} animate={{ opacity: 1, y: 0 }} className={`metric-card rounded-2xl p-6 cursor-pointer hover:border-warning/50 border-2 ${lowStockItems.length > 0 ? 'border-warning/30' : 'border-transparent'}`} onClick={() => lowStockItems.length > 0 && setShowLowStock(true)}> {/* Usando a nova cor semântica */}
            <h3 className="text-muted-foreground text-sm font-medium flex items-center">
                <AlertTriangle className={`w-4 h-4 mr-2 ${lowStockItems.length > 0 ? 'text-warning' : ''}`} /> {/* Usando a nova cor semântica */}
                Itens com Stock Baixo
            </h3>
            <p className={`text-3xl font-bold mt-2 ${lowStockItems.length > 0 ? 'text-warning' : 'text-foreground'}`}>{lowStockItems.length}</p> {/* Usando a nova cor semântica */}
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="metric-card rounded-2xl p-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <Input type="text" placeholder="Procurar por nome, categoria..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-10"/>
          </div>
          <Button variant="outline" onClick={() => setActiveSection('reports')}><FileText className="w-4 h-4 mr-2" />Relatórios de Consumo</Button>
        </div>
      </motion.div>

      {/* Modal de Informações do Produto */}
      <Dialog open={isInfoOpen} onOpenChange={(o) => { setIsInfoOpen(o); if (!o) setSelectedProduct(null); }}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Informações do Produto</DialogTitle>
            <DialogDescription>Detalhes do item selecionado em stock.</DialogDescription>
          </DialogHeader>
          {selectedProduct && (
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">Nome</p>
                <p className="font-semibold">{selectedProduct.name}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Categoria</p>
                  <p className="font-medium">{selectedProduct.category}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Fornecedor</p>
                  <p className="font-medium">{selectedProduct.supplier || '—'}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Stock</p>
                  <div className="flex items-center gap-3">
                    <span className="font-semibold">{selectedProduct.quantity} / {selectedProduct.minStock}</span>
                    <Progress value={(selectedProduct.quantity / (selectedProduct.minStock * 2)) * 100} className="h-2 flex-1" />
                  </div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Preço</p>
                  <p className="font-medium">€{Number(selectedProduct.price || 0).toFixed(2)}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Lote</p>
                  <p className="font-mono">{selectedProduct.lot || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Validade</p>
                  {(() => {
                    const info = getExpiryStatus(selectedProduct.expiry);
                    return <p className={`font-medium ${info.color}`}>{info.text}</p>;
                  })()}
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="ghost" onClick={() => setIsInfoOpen(false)}>Fechar</Button>
                <Button onClick={() => { setIsInfoOpen(false); setEditingProduct(selectedProduct); setIsFormOpen(true); }}>Editar</Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="p-4 font-semibold">Produto</th>
              <th className="p-4 font-semibold">Fornecedor</th>
              <th className="p-4 font-semibold">Stock</th>
              <th className="p-4 font-semibold">Lote</th>
              <th className="p-4 font-semibold">Validade</th>
              <th className="p-4 font-semibold text-right">Ações</th>
            </tr>
          </thead>
          <tbody>
            {filteredStock.map(product => {
                const stockPercentage = (product.quantity / (product.minStock * 2)) * 100;
                const expiryInfo = getExpiryStatus(product.expiry);
              return (
              <motion.tr key={product.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="border-b last:border-0 hover:bg-secondary/50 cursor-pointer" onClick={() => { setSelectedProduct(product); setIsInfoOpen(true); }}>
                <td className="p-4">
                  <p className="font-bold">{product.name}</p>
                  <p className="text-sm text-muted-foreground">{product.category}</p>
                </td>
                <td className="p-4 text-sm">{product.supplier || '—'}</td>
                <td className="p-4">
                  <div className="flex items-center gap-3 w-40">
                    <span className="font-semibold w-12">{product.quantity} / {product.minStock}</span>
                    <Progress value={stockPercentage} className="h-2 flex-1" />
                  </div>
                </td>
                <td className="p-4 font-mono text-sm">{product.lot || 'N/A'}</td>
                <td className={`p-4 font-semibold text-sm ${expiryInfo.color}`}>{expiryInfo.text}</td>
                <td className="p-4 text-right">
                  <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); setEditingProduct(product); setIsFormOpen(true); }}>Editar</Button>
                </td>
              </motion.tr>
            )})}
          </tbody>
        </table>
        {filteredStock.length === 0 && (
          <div className="text-center py-16">
            <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground text-lg">Nenhum produto encontrado.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Stock;