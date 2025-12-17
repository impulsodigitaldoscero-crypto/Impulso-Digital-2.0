import React, { useState } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Supply } from '../types';
import { 
  Search, 
  Plus, 
  Package, 
  Edit, 
  Trash2, 
  AlertTriangle,
  ArrowLeft,
  Filter
} from 'lucide-react';

export const Inventory: React.FC = () => {
  const [mode, setMode] = useState<'list' | 'create'>('list');
  const [supplies, setSupplies] = useState<Supply[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  
  const initialFormState: Supply = {
    id: '',
    code: '',
    name: '',
    type: 'Insumo',
    stock: 0,
    minStock: 10,
    unit: 'Unidad',
    status: 'Disponible'
  };
  
  const [formData, setFormData] = useState<Supply>(initialFormState);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.code || !formData.name) return;

    const newSupply = { ...formData, id: Date.now().toString() };
    setSupplies([...supplies, newSupply]);
    setMode('list');
    setFormData(initialFormState);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Inventario</h2>
          <p className="text-muted-foreground mt-1">Gestión de insumos, medicamentos y equipos.</p>
        </div>
        <Button onClick={() => setMode('create')} className="gap-2 bg-tusalu-blue hover:bg-tusalu-blue-dark">
          <Plus className="w-4 h-4" />
          Nuevo Ítem
        </Button>
      </div>

      {mode === 'create' ? (
        <Card className="max-w-2xl mx-auto p-6">
            <div className="flex items-center gap-4 mb-6">
                <Button variant="ghost" size="icon" onClick={() => setMode('list')}>
                    <ArrowLeft className="w-5 h-5" />
                </Button>
                <h3 className="text-lg font-bold">Registrar Nuevo Ítem</h3>
            </div>
            <form onSubmit={handleSave} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Código</label>
                        <input 
                            type="text" 
                            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                            value={formData.code}
                            onChange={e => setFormData({...formData, code: e.target.value})}
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Tipo</label>
                        <select 
                            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                            value={formData.type}
                            onChange={e => setFormData({...formData, type: e.target.value as any})}
                        >
                            <option value="Insumo">Insumo</option>
                            <option value="Medicamento">Medicamento</option>
                            <option value="Equipo">Equipo</option>
                        </select>
                    </div>
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium">Nombre / Descripción</label>
                    <input 
                        type="text" 
                        className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                        value={formData.name}
                        onChange={e => setFormData({...formData, name: e.target.value})}
                        required
                    />
                </div>
                <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Stock Actual</label>
                        <input 
                            type="number" 
                            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                            value={formData.stock}
                            onChange={e => setFormData({...formData, stock: Number(e.target.value)})}
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Stock Mínimo</label>
                        <input 
                            type="number" 
                            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                            value={formData.minStock}
                            onChange={e => setFormData({...formData, minStock: Number(e.target.value)})}
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Unidad</label>
                        <input 
                            type="text" 
                            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                            placeholder="Unidad, Caja, Lt..."
                            value={formData.unit}
                            onChange={e => setFormData({...formData, unit: e.target.value})}
                        />
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Lote (Opcional)</label>
                        <input 
                            type="text" 
                            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                            value={formData.batch || ''}
                            onChange={e => setFormData({...formData, batch: e.target.value})}
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Vencimiento (Opcional)</label>
                        <input 
                            type="date" 
                            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                            value={formData.expirationDate || ''}
                            onChange={e => setFormData({...formData, expirationDate: e.target.value})}
                        />
                    </div>
                </div>
                <div className="pt-4 flex justify-end gap-3">
                    <Button type="button" variant="outline" onClick={() => setMode('list')}>Cancelar</Button>
                    <Button type="submit" className="bg-tusalu-blue hover:bg-tusalu-blue-dark">Guardar Ítem</Button>
                </div>
            </form>
        </Card>
      ) : (
        <div className="space-y-4">
            <Card className="p-4">
                <div className="flex gap-4">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                        <input 
                            type="text" 
                            placeholder="Buscar por código o nombre..." 
                            className="w-full pl-9 rounded-md border border-input bg-background px-3 py-2 text-sm"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <Button variant="secondary" className="gap-2">
                        <Filter className="w-4 h-4" /> Filtros
                    </Button>
                </div>
            </Card>

            <Card className="overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-muted/50 text-muted-foreground font-medium border-b border-border">
                            <tr>
                                <th className="px-4 py-3">Código</th>
                                <th className="px-4 py-3">Nombre</th>
                                <th className="px-4 py-3">Tipo</th>
                                <th className="px-4 py-3 text-center">Stock</th>
                                <th className="px-4 py-3 text-center">Unidad</th>
                                <th className="px-4 py-3 text-center">Vencimiento</th>
                                <th className="px-4 py-3 text-center">Estado</th>
                                <th className="px-4 py-3 text-center">Acciones</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {supplies.length === 0 ? (
                                <tr>
                                    <td colSpan={8} className="px-4 py-12 text-center text-muted-foreground">
                                        <Package className="w-12 h-12 mx-auto mb-3 opacity-20" />
                                        No hay ítems registrados en el inventario.
                                    </td>
                                </tr>
                            ) : (
                                supplies.filter(s => s.name.toLowerCase().includes(searchTerm.toLowerCase())).map(item => (
                                    <tr key={item.id} className="hover:bg-muted/10 transition-colors">
                                        <td className="px-4 py-3 font-mono text-xs">{item.code}</td>
                                        <td className="px-4 py-3 font-medium">{item.name}</td>
                                        <td className="px-4 py-3">{item.type}</td>
                                        <td className="px-4 py-3 text-center font-bold">{item.stock}</td>
                                        <td className="px-4 py-3 text-center text-muted-foreground">{item.unit}</td>
                                        <td className="px-4 py-3 text-center">{item.expirationDate || '-'}</td>
                                        <td className="px-4 py-3 text-center">
                                            {item.stock <= item.minStock ? (
                                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium bg-red-100 text-red-700">
                                                    <AlertTriangle className="w-3 h-3" /> Bajo
                                                </span>
                                            ) : (
                                                <span className="inline-flex px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-700">
                                                    OK
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-4 py-3 text-center">
                                            <div className="flex justify-center gap-2">
                                                <button className="p-1 hover:text-tusalu-blue"><Edit className="w-4 h-4" /></button>
                                                <button className="p-1 hover:text-red-500"><Trash2 className="w-4 h-4" /></button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
      )}
    </div>
  );
};