
import React, { useState, useEffect } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Entity } from '../types';
import { calculateVerificationDigit, isValidEmail, isValidEAPBCode, isValidDaneCode } from '../utils/validators';
import { 
  Search, 
  Plus, 
  Edit, 
  Trash2,
  RefreshCw,
  FileText,
  Settings,
  ArrowLeft,
  X,
  Save,
  Building2,
  AlertCircle
} from 'lucide-react';

export const Entities: React.FC = () => {
  const [entities, setEntities] = useState<Entity[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedEntityId, setSelectedEntityId] = useState<string | null>(null);
  
  // Estado para el Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'create' | 'edit'>('create');

  // Estado para errores de validación
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const initialFormState: Entity = {
    id: '',
    entityType: 'EPS',
    documentType: 'NI',
    nit: '',
    verificationDigit: '',
    name: '',
    commercialName: '',
    fiscalRegime: '',
    code: '',
    branchCode: '',
    daneDept: '',
    daneMuni: '',
    address: '',
    phone: '',
    emailFev: '',
    ripsRegulation: 'JSON',
    digitalSupports: false,
    status: 'Activa'
  };
  
  const [formData, setFormData] = useState<Entity>(initialFormState);

  // Efecto para calcular el DV automáticamente cuando cambia el NIT
  useEffect(() => {
    if (formData.documentType === 'NI' && formData.nit && formData.nit.length >= 5) {
      const dv = calculateVerificationDigit(formData.nit);
      if (dv !== formData.verificationDigit) {
        setFormData(prev => ({ ...prev, verificationDigit: dv }));
      }
    }
  }, [formData.nit, formData.documentType]);

  const handleOpenModal = (mode: 'create' | 'edit') => {
    setFormErrors({});
    if (mode === 'create') {
      setFormData(initialFormState);
      setModalMode('create');
    } else {
      if (!selectedEntityId) return;
      const ent = entities.find(e => e.id === selectedEntityId);
      if (ent) {
        setFormData(ent);
        setModalMode('edit');
      }
    }
    setIsModalOpen(true);
  };

  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};
    let isValid = true;

    if (!formData.name.trim()) {
      errors.name = 'La Razón Social es obligatoria.';
      isValid = false;
    }

    if (!formData.nit.trim()) {
      errors.nit = 'El NIT es obligatorio.';
      isValid = false;
    }

    if (formData.documentType === 'NI' && !formData.verificationDigit) {
      errors.verificationDigit = 'DV requerido.';
      isValid = false;
    }

    if (!formData.code) {
      errors.code = 'El código EAPB es obligatorio.';
      isValid = false;
    } else if (!isValidEAPBCode(formData.code)) {
      errors.code = 'Debe tener 6 caracteres alfanuméricos.';
      isValid = false;
    }

    if (formData.emailFev && !isValidEmail(formData.emailFev)) {
      errors.emailFev = 'Formato de correo inválido.';
      isValid = false;
    }

    if (formData.daneDept && !isValidDaneCode(formData.daneDept, 'dept')) {
      errors.daneDept = 'Debe ser 2 dígitos.';
      isValid = false;
    }

    if (formData.daneMuni && !isValidDaneCode(formData.daneMuni, 'muni')) {
      errors.daneMuni = 'Debe ser 3 dígitos.';
      isValid = false;
    }

    setFormErrors(errors);
    return isValid;
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    if (modalMode === 'create') {
      const newEntity = { ...formData, id: Date.now().toString(), contractStatus: 'Vigente' };
      setEntities([...entities, newEntity]);
    } else {
      setEntities(entities.map(e => e.id === formData.id ? formData : e));
    }
    
    setIsModalOpen(false);
  };

  const handleDelete = () => {
    if (!selectedEntityId) return;
    if (window.confirm('¿Está seguro de eliminar esta entidad?')) {
      setEntities(entities.filter(e => e.id !== selectedEntityId));
      setSelectedEntityId(null);
    }
  };

  const filteredEntities = entities.filter(e => 
    e.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    e.nit.includes(searchTerm) ||
    e.code?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedEntity = entities.find(e => e.id === selectedEntityId);

  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500 h-full flex flex-col relative">
      {/* Encabezado */}
      <div className="flex justify-between items-center bg-white p-4 rounded-t-lg border-b border-border">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Gestión de Entidades Pagadoras - RIPS v2.0</h2>
        </div>
      </div>

      {/* Tabla Principal */}
      <div className="flex-1 bg-white border border-gray-300 rounded shadow-sm overflow-hidden flex flex-col">
        <div className="overflow-x-auto flex-1">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-100 border-b text-gray-700 font-semibold">
              <tr>
                <th className="px-4 py-2 border-r text-center w-16">ID</th>
                <th className="px-4 py-2 border-r">Razón Social</th>
                <th className="px-4 py-2 border-r w-32">Código EAPB</th>
                <th className="px-4 py-2 border-r w-32">Tipo Entidad</th>
                <th className="px-4 py-2 border-r w-32">NIT</th>
                <th className="px-4 py-2 border-r w-24 text-center">Normativa</th>
                <th className="px-4 py-2 border-r w-32 text-center">Contrato Vigente</th>
                <th className="px-4 py-2 border-r w-24 text-center">Estado</th>
                <th className="px-4 py-2 text-center w-24">Soportes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredEntities.length === 0 ? (
                <tr>
                  <td colSpan={9} className="px-4 py-12 text-center text-gray-400">
                    No hay entidades registradas.
                  </td>
                </tr>
              ) : (
                filteredEntities.map((ent, idx) => (
                  <tr 
                    key={ent.id} 
                    className={`cursor-pointer hover:bg-blue-50 transition-colors ${selectedEntityId === ent.id ? 'bg-blue-100 ring-1 ring-inset ring-tusalu-blue' : ''}`}
                    onClick={() => setSelectedEntityId(ent.id)}
                  >
                    <td className="px-4 py-2 text-center border-r font-mono text-xs">{idx + 1}</td>
                    <td className="px-4 py-2 border-r font-medium">{ent.name}</td>
                    <td className="px-4 py-2 border-r">{ent.code}</td>
                    <td className="px-4 py-2 border-r">{ent.entityType}</td>
                    <td className="px-4 py-2 border-r">{ent.nit}{ent.verificationDigit ? `-${ent.verificationDigit}` : ''}</td>
                    <td className="px-4 py-2 border-r text-center">{ent.ripsRegulation}</td>
                    <td className="px-4 py-2 border-r text-center">
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800">
                            {ent.contractStatus || 'N/A'}
                        </span>
                    </td>
                    <td className="px-4 py-2 border-r text-center">
                        <span className={`inline-block w-2 h-2 rounded-full ${ent.status === 'Activa' ? 'bg-green-500' : 'bg-red-500'}`}></span>
                    </td>
                    <td className="px-4 py-2 text-center">
                        {ent.digitalSupports ? 'Sí' : 'No'}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Barra de Herramientas */}
      <div className="flex gap-2 flex-wrap">
        <Button onClick={() => handleOpenModal('create')} className="bg-tusalu-blue hover:bg-tusalu-blue-dark text-white gap-2">
            <Plus className="w-4 h-4" /> Nueva Entidad
        </Button>
        <Button onClick={() => handleOpenModal('edit')} disabled={!selectedEntityId} variant="secondary" className="gap-2 bg-gray-200 hover:bg-gray-300 text-gray-800">
            <Edit className="w-4 h-4" /> Editar
        </Button>
        <Button disabled={!selectedEntityId} variant="secondary" className="gap-2 bg-gray-200 hover:bg-gray-300 text-gray-800">
            <FileText className="w-4 h-4" /> Contratos
        </Button>
        <Button disabled={!selectedEntityId} variant="secondary" className="gap-2 bg-gray-200 hover:bg-gray-300 text-gray-800">
            <FileText className="w-4 h-4" /> Generar RIPS
        </Button>
        <Button disabled={!selectedEntityId} variant="secondary" className="gap-2 bg-gray-200 hover:bg-gray-300 text-gray-800">
            <Settings className="w-4 h-4" /> Cambiar Normativa
        </Button>
        <Button onClick={handleDelete} disabled={!selectedEntityId} variant="secondary" className="gap-2 bg-gray-200 hover:bg-gray-300 text-gray-800">
            <Trash2 className="w-4 h-4" /> Eliminar
        </Button>
        <div className="flex-1"></div>
        <Button onClick={() => setSearchTerm('')} className="bg-tusalu-blue hover:bg-tusalu-blue-dark text-white gap-2">
            <RefreshCw className="w-4 h-4" /> Refrescar
        </Button>
      </div>

      {/* Panel de Detalles */}
      <div className="bg-white border border-gray-300 rounded p-4 shadow-sm h-48 overflow-y-auto">
        <h3 className="text-sm font-bold text-gray-700 border-b pb-2 mb-3">Información de la Entidad Seleccionada</h3>
        {selectedEntity ? (
            <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm">
                <div className="grid grid-cols-3">
                    <span className="text-gray-500">Razón Social:</span>
                    <span className="col-span-2 font-medium">{selectedEntity.name}</span>
                </div>
                <div className="grid grid-cols-3">
                    <span className="text-gray-500">Código EAPB:</span>
                    <span className="col-span-2 font-medium">{selectedEntity.code}</span>
                </div>
                <div className="grid grid-cols-3">
                    <span className="text-gray-500">NIT:</span>
                    <span className="col-span-2 font-medium">{selectedEntity.nit}-{selectedEntity.verificationDigit}</span>
                </div>
                <div className="grid grid-cols-3">
                    <span className="text-gray-500">Normativa RIPS:</span>
                    <span className="col-span-2 font-medium">{selectedEntity.ripsRegulation}</span>
                </div>
                <div className="grid grid-cols-3">
                    <span className="text-gray-500">Contrato Vigente:</span>
                    <span className="col-span-2 font-medium">{selectedEntity.contractStatus}</span>
                </div>
                <div className="grid grid-cols-3">
                    <span className="text-gray-500">Modalidad:</span>
                    <span className="col-span-2 font-medium">Pago por Evento</span>
                </div>
            </div>
        ) : (
            <p className="text-gray-400 text-sm italic">Seleccione una entidad de la lista para ver los detalles.</p>
        )}
      </div>

      {/* MODAL / DIALOG */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] flex flex-col">
                {/* Header Modal */}
                <div className="flex justify-between items-center p-4 border-b">
                    <h3 className="text-lg font-bold flex items-center gap-2">
                        <Building2 className="w-5 h-5 text-tusalu-blue" />
                        {modalMode === 'create' ? 'Nueva Entidad Pagadora' : 'Editar Entidad Pagadora'}
                    </h3>
                    <button onClick={() => setIsModalOpen(false)} className="text-gray-500 hover:text-gray-700">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Body Modal */}
                <div className="p-6 overflow-y-auto flex-1 space-y-6">
                    <form id="entityForm" onSubmit={handleSave} className="space-y-6">
                        
                        {/* Grupo A */}
                        <fieldset className="border border-gray-300 rounded-md p-4">
                            <legend className="text-sm font-bold text-gray-700 px-2">Grupo A: Identificación Fiscal y Rol</legend>
                            <div className="grid gap-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <label className="text-xs font-medium text-gray-600">Tipo de Entidad:</label>
                                        <select 
                                            className="w-full border rounded px-2 py-1.5 text-sm"
                                            value={formData.entityType}
                                            onChange={e => setFormData({...formData, entityType: e.target.value as any})}
                                        >
                                            <option value="EPS">EPS</option>
                                            <option value="ARL">ARL</option>
                                            <option value="Prepagada">Medicina Prepagada</option>
                                            <option value="Particular">Particular</option>
                                        </select>
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-medium text-gray-600">Tipo de Documento:</label>
                                        <select 
                                            className="w-full border rounded px-2 py-1.5 text-sm"
                                            value={formData.documentType}
                                            onChange={e => setFormData({...formData, documentType: e.target.value})}
                                        >
                                            <option value="NI">NI (NIT)</option>
                                            <option value="CC">CC</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="grid grid-cols-3 gap-4">
                                    <div className="col-span-2 space-y-1">
                                        <label className="text-xs font-medium text-gray-600">Número de Identificación:</label>
                                        <input 
                                            type="text" 
                                            className={`w-full border rounded px-2 py-1.5 text-sm ${formErrors.nit ? 'border-red-500 bg-red-50' : ''}`}
                                            value={formData.nit}
                                            onChange={e => setFormData({...formData, nit: e.target.value.replace(/\D/g, '')})}
                                            maxLength={15}
                                        />
                                        {formErrors.nit && <p className="text-xs text-red-500">{formErrors.nit}</p>}
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-medium text-gray-600">Dígito Verificación:</label>
                                        <input 
                                            type="text" 
                                            className={`w-full border rounded px-2 py-1.5 text-sm bg-gray-100 ${formErrors.verificationDigit ? 'border-red-500' : ''}`}
                                            maxLength={1}
                                            value={formData.verificationDigit}
                                            readOnly
                                        />
                                        {formErrors.verificationDigit && <p className="text-xs text-red-500">{formErrors.verificationDigit}</p>}
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-medium text-gray-600">Razón Social:</label>
                                    <input 
                                        type="text" 
                                        className={`w-full border rounded px-2 py-1.5 text-sm ${formErrors.name ? 'border-red-500 bg-red-50' : ''}`}
                                        value={formData.name}
                                        onChange={e => setFormData({...formData, name: e.target.value})}
                                    />
                                    {formErrors.name && <p className="text-xs text-red-500">{formErrors.name}</p>}
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-medium text-gray-600">Nombre Comercial:</label>
                                    <input 
                                        type="text" 
                                        className="w-full border rounded px-2 py-1.5 text-sm"
                                        value={formData.commercialName}
                                        onChange={e => setFormData({...formData, commercialName: e.target.value})}
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-medium text-gray-600">Régimen Fiscal:</label>
                                    <input 
                                        type="text" 
                                        className="w-full border rounded px-2 py-1.5 text-sm"
                                        value={formData.fiscalRegime}
                                        onChange={e => setFormData({...formData, fiscalRegime: e.target.value})}
                                    />
                                </div>
                            </div>
                        </fieldset>

                        {/* Grupo B */}
                        <fieldset className="border border-gray-300 rounded-md p-4">
                            <legend className="text-sm font-bold text-gray-700 px-2">Grupo B: Codificación Salud y RIPS</legend>
                            <div className="grid gap-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <label className="text-xs font-medium text-gray-600">Código EAPB:</label>
                                        <input 
                                            type="text" 
                                            className={`w-full border rounded px-2 py-1.5 text-sm ${formErrors.code ? 'border-red-500 bg-red-50' : ''}`}
                                            value={formData.code}
                                            onChange={e => setFormData({...formData, code: e.target.value.toUpperCase()})}
                                            maxLength={6}
                                        />
                                        {formErrors.code && <p className="text-xs text-red-500">{formErrors.code}</p>}
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-medium text-gray-600">Código Sucursal:</label>
                                        <input 
                                            type="text" 
                                            className="w-full border rounded px-2 py-1.5 text-sm"
                                            value={formData.branchCode}
                                            onChange={e => setFormData({...formData, branchCode: e.target.value})}
                                        />
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <label className="text-xs font-medium text-gray-600">Código DANE Departamento:</label>
                                        <input 
                                            type="text" 
                                            className={`w-full border rounded px-2 py-1.5 text-sm ${formErrors.daneDept ? 'border-red-500' : ''}`}
                                            value={formData.daneDept}
                                            onChange={e => setFormData({...formData, daneDept: e.target.value})}
                                            maxLength={2}
                                        />
                                        {formErrors.daneDept && <p className="text-xs text-red-500">{formErrors.daneDept}</p>}
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-medium text-gray-600">Código DANE Municipio:</label>
                                        <input 
                                            type="text" 
                                            className={`w-full border rounded px-2 py-1.5 text-sm ${formErrors.daneMuni ? 'border-red-500' : ''}`}
                                            value={formData.daneMuni}
                                            onChange={e => setFormData({...formData, daneMuni: e.target.value})}
                                            maxLength={3}
                                        />
                                        {formErrors.daneMuni && <p className="text-xs text-red-500">{formErrors.daneMuni}</p>}
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-medium text-gray-600">Dirección Fiscal:</label>
                                    <input 
                                        type="text" 
                                        className="w-full border rounded px-2 py-1.5 text-sm"
                                        value={formData.address}
                                        onChange={e => setFormData({...formData, address: e.target.value})}
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-medium text-gray-600">Teléfono:</label>
                                    <input 
                                        type="text" 
                                        className="w-full border rounded px-2 py-1.5 text-sm"
                                        value={formData.phone}
                                        onChange={e => setFormData({...formData, phone: e.target.value})}
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-medium text-gray-600">Email Recepción FEV:</label>
                                    <input 
                                        type="email" 
                                        className={`w-full border rounded px-2 py-1.5 text-sm ${formErrors.emailFev ? 'border-red-500' : ''}`}
                                        value={formData.emailFev}
                                        onChange={e => setFormData({...formData, emailFev: e.target.value})}
                                    />
                                    {formErrors.emailFev && <p className="text-xs text-red-500">{formErrors.emailFev}</p>}
                                </div>
                            </div>
                        </fieldset>

                        {/* Grupo C */}
                        <fieldset className="border border-gray-300 rounded-md p-4">
                            <legend className="text-sm font-bold text-gray-700 px-2">Grupo C: Contratación y Reglas de Negocio</legend>
                            <div className="grid gap-4">
                                <div className="space-y-1">
                                    <label className="text-xs font-medium text-gray-600">Normativa RIPS:</label>
                                    <select 
                                        className="w-full border rounded px-2 py-1.5 text-sm"
                                        value={formData.ripsRegulation}
                                        onChange={e => setFormData({...formData, ripsRegulation: e.target.value as 'PLANO' | 'JSON'})}
                                    >
                                        <option value="PLANO">PLANO</option>
                                        <option value="JSON">JSON (Res 2275)</option>
                                    </select>
                                </div>
                                <div className="flex items-center gap-2 pt-2">
                                    <input 
                                        type="checkbox" 
                                        id="digitalSupports"
                                        className="rounded border-gray-300 text-tusalu-blue focus:ring-tusalu-blue"
                                        checked={formData.digitalSupports}
                                        onChange={e => setFormData({...formData, digitalSupports: e.target.checked})}
                                    />
                                    <label htmlFor="digitalSupports" className="text-sm text-gray-700">Exige Soportes Digitales</label>
                                </div>
                            </div>
                        </fieldset>

                    </form>
                </div>

                {/* Footer Modal */}
                <div className="border-t p-4 flex justify-end gap-3 bg-gray-50 rounded-b-lg">
                    {Object.keys(formErrors).length > 0 && (
                      <div className="flex items-center text-red-500 text-xs mr-auto">
                        <AlertCircle className="w-4 h-4 mr-1" />
                        Revise los errores
                      </div>
                    )}
                    <Button variant="outline" onClick={() => setIsModalOpen(false)}>
                        Cancelar
                    </Button>
                    <Button type="submit" form="entityForm" className="bg-tusalu-blue hover:bg-tusalu-blue-dark">
                        <Save className="w-4 h-4 mr-2" /> Guardar
                    </Button>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};
