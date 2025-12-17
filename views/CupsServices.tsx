import React, { useState } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { CupsService } from '../types';
import { 
  Search, 
  Plus, 
  BookOpen, 
  Edit, 
  ArrowLeft, 
  Save, 
  CheckCircle2, 
  XCircle
} from 'lucide-react';

export const CupsServices: React.FC = () => {
  const [mode, setMode] = useState<'list' | 'create' | 'edit'>('list');
  const [services, setServices] = useState<CupsService[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  
  const initialFormState: CupsService = {
    id: '',
    code: '',
    name: '',
    description: '',
    category: '',
    baseValue: 0,
    status: 'Activo'
  };
  
  const [formData, setFormData] = useState<CupsService>(initialFormState);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.code || !formData.name) {
      alert("El código y el nombre son obligatorios.");
      return;
    }

    if (mode === 'create') {
      // Validar código único
      if (services.some(s => s.code === formData.code)) {
        alert("Ya existe un servicio con este código CUPS.");
        return;
      }
      const newService = { ...formData, id: Date.now().toString() };
      setServices([...services, newService]);
    } else {
      setServices(services.map(s => s.id === formData.id ? formData : s));
    }
    
    setMode('list');
    setFormData(initialFormState);
  };

  const startEdit = (service: CupsService) => {
    setFormData(service);
    setMode('edit');
  };

  const filteredServices = services.filter(s => 
    s.code.includes(searchTerm) || 
    s.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (mode === 'list') {
    return (
      <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Catálogo de Servicios CUPS</h2>
            <p className="text-muted-foreground mt-1">Gestión de códigos, descripciones y valores base.</p>
          </div>
          <Button onClick={() => { setFormData(initialFormState); setMode('create'); }} className="gap-2 bg-tusalu-blue hover:bg-tusalu-blue-dark">
            <Plus className="w-4 h-4" />
            Nuevo Servicio
          </Button>
        </div>

        <Card className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Buscar por código CUPS o nombre del procedimiento..." 
              className="w-full pl-10 rounded-md border border-input bg-background px-3 py-2 text-sm focus:ring-2 focus:ring-tusalu-blue focus:outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </Card>

        <Card className="overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-sm">
                    <thead className="bg-muted/50 text-muted-foreground font-medium border-b border-border">
                        <tr>
                            <th className="px-4 py-3 text-left w-24">Código</th>
                            <th className="px-4 py-3 text-left">Nombre / Descripción</th>
                            <th className="px-4 py-3 text-left hidden md:table-cell w-32">Categoría</th>
                            <th className="px-4 py-3 text-right w-32">Valor Base</th>
                            <th className="px-4 py-3 text-center w-24">Estado</th>
                            <th className="px-4 py-3 text-center w-20">Acción</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {filteredServices.map(service => (
                            <tr key={service.id} className="hover:bg-muted/10 transition-colors">
                                <td className="px-4 py-3 font-mono font-medium text-tusalu-blue">{service.code}</td>
                                <td className="px-4 py-3">
                                    <div className="flex flex-col">
                                        <span className="font-medium">{service.name}</span>
                                        {service.description && (
                                            <span className="text-xs text-muted-foreground truncate max-w-md">{service.description}</span>
                                        )}
                                    </div>
                                </td>
                                <td className="px-4 py-3 hidden md:table-cell">{service.category || 'N/A'}</td>
                                <td className="px-4 py-3 text-right font-medium">
                                    ${service.baseValue?.toLocaleString() || '0'}
                                </td>
                                <td className="px-4 py-3 text-center">
                                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
                                        service.status === 'Activo' 
                                            ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' 
                                            : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                                    }`}>
                                        {service.status === 'Activo' ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                                        {service.status}
                                    </span>
                                </td>
                                <td className="px-4 py-3 text-center">
                                    <Button variant="ghost" size="icon" onClick={() => startEdit(service)} className="text-tusalu-blue hover:bg-tusalu-blue/10">
                                        <Edit className="w-4 h-4" />
                                    </Button>
                                </td>
                            </tr>
                        ))}
                         {filteredServices.length === 0 && (
                            <tr>
                                <td colSpan={6} className="px-4 py-8 text-center text-muted-foreground">
                                    <BookOpen className="w-8 h-8 mx-auto mb-2 opacity-20" />
                                    No se encontraron servicios.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-3xl mx-auto">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => setMode('list')}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div>
          <h2 className="text-3xl font-bold tracking-tight">{mode === 'create' ? 'Registrar Servicio CUPS' : 'Editar Servicio'}</h2>
          <p className="text-muted-foreground">Información del procedimiento médico.</p>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        <Card title="Detalles del Servicio" className="p-4">
          <div className="grid gap-4 mt-4">
            <div className="grid md:grid-cols-3 gap-4">
                <div className="space-y-2">
                    <label className="text-sm font-medium">Código CUPS *</label>
                    <input 
                        type="text" 
                        className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm font-mono"
                        value={formData.code}
                        onChange={e => setFormData({...formData, code: e.target.value})}
                        required
                        disabled={mode === 'edit'}
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium">Categoría</label>
                    <input 
                        type="text" 
                        placeholder="Ej. Consulta, Laboratorio..."
                        className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                        value={formData.category}
                        onChange={e => setFormData({...formData, category: e.target.value})}
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium">Valor Base ($)</label>
                    <input 
                        type="number" 
                        min="0"
                        className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                        value={formData.baseValue}
                        onChange={e => setFormData({...formData, baseValue: Number(e.target.value)})}
                    />
                </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Nombre del Procedimiento *</label>
              <textarea 
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm min-h-[60px]"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Descripción Adicional</label>
              <textarea 
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm min-h-[80px]"
                placeholder="Detalles técnicos o notas sobre el procedimiento..."
                value={formData.description}
                onChange={e => setFormData({...formData, description: e.target.value})}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Estado</label>
              <select 
                className="w-full md:w-1/3 rounded-md border border-input bg-background px-3 py-2 text-sm block"
                value={formData.status}
                onChange={e => setFormData({...formData, status: e.target.value as 'Activo' | 'Inactivo'})}
              >
                <option value="Activo">Activo</option>
                <option value="Inactivo">Inactivo</option>
              </select>
            </div>
          </div>
        </Card>

        <div className="flex justify-end gap-3 pt-4">
          <Button type="button" variant="outline" onClick={() => setMode('list')}>
            Cancelar
          </Button>
          <Button type="submit" className="bg-tusalu-blue hover:bg-tusalu-blue-dark gap-2">
            <Save className="w-4 h-4" />
            {mode === 'create' ? 'Guardar Servicio' : 'Actualizar Datos'}
          </Button>
        </div>
      </form>
    </div>
  );
};