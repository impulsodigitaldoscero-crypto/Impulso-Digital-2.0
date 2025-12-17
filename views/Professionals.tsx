import React, { useState } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Professional } from '../types';
import { 
  Search, 
  Plus, 
  Stethoscope, 
  Edit, 
  Phone, 
  Mail, 
  Clock,
  ArrowLeft,
  Save,
  Briefcase,
  Trash2,
  RefreshCw
} from 'lucide-react';

export const Professionals: React.FC = () => {
  const [mode, setMode] = useState<'list' | 'create' | 'edit'>('list');
  const [professionals, setProfessionals] = useState<Professional[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProfId, setSelectedProfId] = useState<string | null>(null);
  
  const initialFormState: Professional = {
    id: '',
    documentType: 'CC',
    documentNumber: '',
    firstName: '',
    lastName: '',
    specialty: '',
    medicalRegistry: '',
    position: '',
    phone: '',
    email: '',
    scheduleStart: '',
    scheduleEnd: '',
    workDays: '',
    status: 'Activo'
  };
  
  const [formData, setFormData] = useState<Professional>(initialFormState);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.documentNumber || !formData.firstName || !formData.lastName || !formData.specialty) {
      alert("Por favor complete los campos obligatorios.");
      return;
    }

    if (mode === 'create') {
      const newProf = { ...formData, id: Date.now().toString() };
      setProfessionals([...professionals, newProf]);
    } else {
      setProfessionals(professionals.map(p => p.id === formData.id ? formData : p));
    }
    
    setMode('list');
    setFormData(initialFormState);
  };

  const startEdit = () => {
    if (!selectedProfId) return;
    const prof = professionals.find(p => p.id === selectedProfId);
    if (prof) {
        setFormData(prof);
        setMode('edit');
    }
  };

  const filteredProfessionals = professionals.filter(p => 
    p.documentNumber.includes(searchTerm) || 
    p.firstName.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.specialty.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (mode === 'list') {
    return (
      <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500 h-full flex flex-col">
        {/* Encabezado */}
        <div className="flex justify-between items-center bg-white p-4 rounded-t-lg border-b border-gray-200">
          <div>
            <h2 className="text-xl font-bold text-tusalu-blue">Gestión de Profesionales</h2>
          </div>
        </div>

        {/* Panel de Filtros */}
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
            <fieldset className="border border-gray-300 rounded p-3">
                <legend className="text-sm font-bold text-gray-700 px-2">Búsqueda de Personal</legend>
                <div className="flex gap-4">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                        <input 
                            type="text" 
                            placeholder="Buscar por nombre, especialidad o documento..." 
                            className="w-full pl-9 rounded border border-gray-300 px-3 py-2 text-sm focus:border-tusalu-blue outline-none"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <Button onClick={() => setSearchTerm('')} variant="outline" className="border-gray-300 text-gray-600">
                        <RefreshCw className="w-4 h-4 mr-2" /> Limpiar
                    </Button>
                </div>
            </fieldset>
        </div>

        {/* Tabla */}
        <div className="flex-1 bg-white border border-gray-300 rounded shadow-sm overflow-hidden flex flex-col">
            <div className="overflow-x-auto flex-1">
                <table className="w-full text-sm text-left">
                    <thead className="bg-gray-100 border-b border-gray-300 text-gray-700 font-semibold">
                        <tr>
                            <th className="px-4 py-3 border-r">Documento</th>
                            <th className="px-4 py-3 border-r">Nombre Completo</th>
                            <th className="px-4 py-3 border-r">Especialidad</th>
                            <th className="px-4 py-3 border-r">Reg. Médico</th>
                            <th className="px-4 py-3 border-r">Teléfono</th>
                            <th className="px-4 py-3 text-center w-24">Estado</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {filteredProfessionals.length === 0 ? (
                            <tr>
                                <td colSpan={6} className="px-4 py-12 text-center text-gray-400">
                                    No hay profesionales registrados.
                                </td>
                            </tr>
                        ) : (
                            filteredProfessionals.map((prof) => (
                                <tr 
                                    key={prof.id} 
                                    className={`cursor-pointer hover:bg-blue-50 transition-colors ${selectedProfId === prof.id ? 'bg-blue-100 ring-1 ring-inset ring-tusalu-blue' : ''}`}
                                    onClick={() => setSelectedProfId(prof.id)}
                                >
                                    <td className="px-4 py-2 border-r">{prof.documentType} {prof.documentNumber}</td>
                                    <td className="px-4 py-2 border-r font-medium">{prof.firstName} {prof.lastName}</td>
                                    <td className="px-4 py-2 border-r text-tusalu-blue">{prof.specialty}</td>
                                    <td className="px-4 py-2 border-r font-mono text-xs">{prof.medicalRegistry}</td>
                                    <td className="px-4 py-2 border-r">{prof.phone}</td>
                                    <td className="px-4 py-2 text-center">
                                        <span className={`inline-block w-2 h-2 rounded-full ${prof.status === 'Activo' ? 'bg-green-500' : 'bg-red-500'}`}></span>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>

        {/* Barra de Acciones */}
        <div className="bg-white p-3 border border-gray-300 rounded-lg shadow-sm flex gap-3">
            <Button onClick={() => { setFormData(initialFormState); setMode('create'); }} className="bg-tusalu-blue hover:bg-tusalu-blue-dark text-white">
                <Plus className="w-4 h-4 mr-2" /> Nuevo Profesional
            </Button>
            <Button onClick={startEdit} disabled={!selectedProfId} className="bg-gray-100 hover:bg-gray-200 text-gray-800 border border-gray-300">
                <Edit className="w-4 h-4 mr-2" /> Editar
            </Button>
            <Button disabled={!selectedProfId} className="bg-gray-100 hover:bg-gray-200 text-gray-800 border border-gray-300">
                <Clock className="w-4 h-4 mr-2" /> Horarios
            </Button>
            <div className="flex-1"></div>
            <Button disabled={!selectedProfId} className="bg-red-50 hover:bg-red-100 text-red-600 border border-red-200">
                <Trash2 className="w-4 h-4 mr-2" /> Inactivar
            </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-4xl mx-auto mt-4">
      <div className="flex items-center gap-4 border-b pb-4">
        <Button variant="ghost" size="icon" onClick={() => setMode('list')}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div>
          <h2 className="text-2xl font-bold text-gray-800">{mode === 'create' ? 'Registrar Profesional' : 'Editar Profesional'}</h2>
          <p className="text-sm text-gray-500">Diligencie la información del talento humano.</p>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-6 bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
        <div className="grid md:grid-cols-2 gap-6">
            {/* Columna 1 */}
            <div className="space-y-4">
                <h3 className="font-bold text-gray-700 text-sm uppercase border-b pb-1">Datos Personales</h3>
                <div className="grid grid-cols-3 gap-2">
                    <div className="col-span-1 space-y-1">
                        <label className="text-xs font-semibold text-gray-600">Tipo Doc.</label>
                        <select 
                            className="w-full rounded border border-gray-300 p-2 text-sm"
                            value={formData.documentType}
                            onChange={e => setFormData({...formData, documentType: e.target.value})}
                        >
                            <option value="CC">CC</option>
                            <option value="CE">CE</option>
                            <option value="PA">PA</option>
                        </select>
                    </div>
                    <div className="col-span-2 space-y-1">
                        <label className="text-xs font-semibold text-gray-600">Número Documento *</label>
                        <input 
                            type="text" 
                            className="w-full rounded border border-gray-300 p-2 text-sm"
                            value={formData.documentNumber}
                            onChange={e => setFormData({...formData, documentNumber: e.target.value})}
                            required
                        />
                    </div>
                </div>
                <div className="space-y-1">
                    <label className="text-xs font-semibold text-gray-600">Nombres *</label>
                    <input 
                        type="text" 
                        className="w-full rounded border border-gray-300 p-2 text-sm"
                        value={formData.firstName}
                        onChange={e => setFormData({...formData, firstName: e.target.value})}
                        required
                    />
                </div>
                <div className="space-y-1">
                    <label className="text-xs font-semibold text-gray-600">Apellidos *</label>
                    <input 
                        type="text" 
                        className="w-full rounded border border-gray-300 p-2 text-sm"
                        value={formData.lastName}
                        onChange={e => setFormData({...formData, lastName: e.target.value})}
                        required
                    />
                </div>
                <div className="space-y-1">
                    <label className="text-xs font-semibold text-gray-600">Teléfono</label>
                    <input 
                        type="tel" 
                        className="w-full rounded border border-gray-300 p-2 text-sm"
                        value={formData.phone}
                        onChange={e => setFormData({...formData, phone: e.target.value})}
                    />
                </div>
                <div className="space-y-1">
                    <label className="text-xs font-semibold text-gray-600">Email</label>
                    <input 
                        type="email" 
                        className="w-full rounded border border-gray-300 p-2 text-sm"
                        value={formData.email}
                        onChange={e => setFormData({...formData, email: e.target.value})}
                    />
                </div>
            </div>

            {/* Columna 2 */}
            <div className="space-y-4">
                <h3 className="font-bold text-gray-700 text-sm uppercase border-b pb-1">Datos Profesionales</h3>
                <div className="space-y-1">
                    <label className="text-xs font-semibold text-gray-600">Registro Médico (RM) *</label>
                    <input 
                        type="text" 
                        className="w-full rounded border border-gray-300 p-2 text-sm"
                        value={formData.medicalRegistry}
                        onChange={e => setFormData({...formData, medicalRegistry: e.target.value})}
                        required
                    />
                </div>
                <div className="space-y-1">
                    <label className="text-xs font-semibold text-gray-600">Especialidad *</label>
                    <input 
                        type="text" 
                        className="w-full rounded border border-gray-300 p-2 text-sm"
                        placeholder="Ej. Medicina General"
                        value={formData.specialty}
                        onChange={e => setFormData({...formData, specialty: e.target.value})}
                        required
                    />
                </div>
                <div className="space-y-1">
                    <label className="text-xs font-semibold text-gray-600">Cargo</label>
                    <input 
                        type="text" 
                        className="w-full rounded border border-gray-300 p-2 text-sm"
                        value={formData.position}
                        onChange={e => setFormData({...formData, position: e.target.value})}
                    />
                </div>
                <div className="space-y-1">
                    <label className="text-xs font-semibold text-gray-600">Días Laborales</label>
                    <input 
                        type="text" 
                        className="w-full rounded border border-gray-300 p-2 text-sm"
                        placeholder="Ej. Lunes a Viernes"
                        value={formData.workDays}
                        onChange={e => setFormData({...formData, workDays: e.target.value})}
                    />
                </div>
                <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                        <label className="text-xs font-semibold text-gray-600">Hora Inicio</label>
                        <input 
                            type="time" 
                            className="w-full rounded border border-gray-300 p-2 text-sm"
                            value={formData.scheduleStart}
                            onChange={e => setFormData({...formData, scheduleStart: e.target.value})}
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-xs font-semibold text-gray-600">Hora Fin</label>
                        <input 
                            type="time" 
                            className="w-full rounded border border-gray-300 p-2 text-sm"
                            value={formData.scheduleEnd}
                            onChange={e => setFormData({...formData, scheduleEnd: e.target.value})}
                        />
                    </div>
                </div>
                <div className="space-y-1">
                    <label className="text-xs font-semibold text-gray-600">Estado</label>
                    <select 
                        className="w-full rounded border border-gray-300 p-2 text-sm"
                        value={formData.status}
                        onChange={e => setFormData({...formData, status: e.target.value as 'Activo' | 'Inactivo'})}
                    >
                        <option value="Activo">Activo</option>
                        <option value="Inactivo">Inactivo</option>
                    </select>
                </div>
            </div>
        </div>

        <div className="flex justify-end gap-3 pt-6 border-t mt-2">
          <Button type="button" variant="outline" onClick={() => setMode('list')}>
            Cancelar
          </Button>
          <Button type="submit" className="bg-tusalu-blue hover:bg-tusalu-blue-dark text-white gap-2 px-6">
            <Save className="w-4 h-4" />
            {mode === 'create' ? 'Guardar Profesional' : 'Actualizar Datos'}
          </Button>
        </div>
      </form>
    </div>
  );
};