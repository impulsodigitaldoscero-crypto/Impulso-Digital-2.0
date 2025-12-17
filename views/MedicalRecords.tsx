import React, { useState, useEffect } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { MedicalRecord, PrescriptionItem, OrderItem, DiagnosisItem, CupsItem, IpsConfig, Patient } from '../types';
import { 
  Search, 
  Plus, 
  User, 
  Activity, 
  FileText, 
  ArrowLeft, 
  Save, 
  Stethoscope, 
  History,
  Pill,
  FlaskConical,
  X,
  Printer
} from 'lucide-react';

// Base de Datos CIE-10 Ampliada
const CIE10_DATABASE = [
  // A - Infecciosas
  { code: 'A000', name: 'COLERA DEBIDO A VIBRIO CHOLERAE 01, BIOTIPO CHOLERAE' },
  { code: 'A09X', name: 'DIARREA Y GASTROENTERITIS DE PRESUNTO ORIGEN INFECCIOSO' },
  { code: 'A90X', name: 'DENGUE CLASICO' },
  // ... (Resto de la base de datos se mantiene igual, se abrevia para el XML)
  { code: 'R51X', name: 'CEFALEA' },
  { code: 'J00X', name: 'RINOFARINGITIS AGUDA [RESFRIADO COMUN]' },
  { code: 'I10X', name: 'HIPERTENSION ESENCIAL (PRIMARIA)' },
  { code: 'Z000', name: 'EXAMEN MEDICO GENERAL' }
];

const CUPS_DATABASE = [
  { code: '890201', name: 'CONSULTA DE PRIMERA VEZ POR MEDICINA GENERAL' },
  { code: '890301', name: 'CONSULTA DE CONTROL O DE SEGUIMIENTO POR MEDICINA GENERAL' },
  { code: '903841', name: 'GLUCOSA EN SUERO U OTRO FLUIDO DIFERENTE A ORINA' },
  { code: '902207', name: 'HEMOGRAMA I (HEMOGLOBINA HEMATOCRITO Y LEUCOGRAMA) MANUAL' }
];

interface MedicalRecordsProps {
    ipsConfig?: IpsConfig;
    patients: Patient[];
    preSelectedPatientId?: string | null;
    clearPreSelected?: () => void;
}

export const MedicalRecords: React.FC<MedicalRecordsProps> = ({ ipsConfig, patients, preSelectedPatientId, clearPreSelected }) => {
  const [mode, setMode] = useState<'history' | 'attention'>('history');
  const [activeSection, setActiveSection] = useState<'anamnesis' | 'vitals' | 'exam' | 'diagnosis' | 'orders'>('anamnesis');
  
  const [patientSearch, setPatientSearch] = useState('');
  const [selectedPatient, setSelectedPatient] = useState<any>(null); 
  
  const [diagnosisSearch, setDiagnosisSearch] = useState('');
  const [showDiagnosisSuggestions, setShowDiagnosisSuggestions] = useState(false);

  const [cupsSearch, setCupsSearch] = useState('');
  const [showCupsSuggestions, setShowCupsSuggestions] = useState(false);
  
  const [records, setRecords] = useState<MedicalRecord[]>([
    {
        id: 'HC-2025-001',
        patientId: '1',
        patientName: 'ALEJANDRO PÉREZ',
        patientDoc: '1000123456',
        professionalName: 'Dr. Carlos Ruiz',
        date: '2025-08-10 09:30',
        attentionType: 'Consulta',
        vitals: { bp: '120/80', hr: '72', rr: '18', temp: '36.5', weight: '70', height: '175' },
        reason: 'Dolor de cabeza recurrente',
        currentIllness: 'Paciente refiere cefalea de 3 días de evolución...',
        physicalExam: 'Neurológico conservado...',
        diagnosis: 'R51X - CEFALEA',
        diagnoses: [{ code: 'R51X', name: 'CEFALEA', type: 'Principal' }],
        cups: [{ code: '890201', name: 'CONSULTA DE PRIMERA VEZ POR MEDICINA GENERAL' }],
        analysis: 'Se considera cefalea tensional.',
        treatmentPlan: 'Acetaminofén 500mg...',
        status: 'Cerrada'
    }
  ]);

  const initialFormState: MedicalRecord = {
    id: '',
    patientId: '',
    patientName: '',
    patientDoc: '',
    professionalName: 'Dr. Usuario Actual',
    date: new Date().toISOString().slice(0, 16).replace('T', ' '),
    attentionType: 'Consulta',
    vitals: { bp: '', hr: '', rr: '', temp: '', weight: '', height: '' },
    reason: '',
    currentIllness: '',
    physicalExam: '',
    diagnosis: '',
    diagnoses: [],
    cups: [],
    analysis: '',
    treatmentPlan: '',
    prescriptions: [],
    orders: [],
    status: 'Abierta'
  };

  const [formData, setFormData] = useState<MedicalRecord>(initialFormState);

  // EFECTO: Cargar paciente preseleccionado desde otro módulo
  useEffect(() => {
    if (preSelectedPatientId && patients.length > 0) {
        const foundPatient = patients.find(p => p.id === preSelectedPatientId);
        if (foundPatient) {
            setSelectedPatient({
                id: foundPatient.id,
                name: `${foundPatient.firstName} ${foundPatient.lastName} ${foundPatient.secondLastName || ''}`,
                doc: foundPatient.documentNumber,
                age: foundPatient.age,
                gender: foundPatient.gender === 'M' ? 'Masculino' : foundPatient.gender === 'F' ? 'Femenino' : 'Otro',
                eps: foundPatient.eps,
                bloodType: foundPatient.bloodType
            });
            setFormData(prev => ({
                ...prev, 
                patientName: `${foundPatient.firstName} ${foundPatient.lastName}`, 
                patientDoc: foundPatient.documentNumber,
                patientId: foundPatient.id
            }));
            setMode('attention');
            // Limpiar la preselección para evitar bucles o re-selecciones no deseadas si el usuario cancela
            if(clearPreSelected) clearPreSelected();
        }
    }
  }, [preSelectedPatientId, patients]);

  const formLabels = {
    reason: formData.attentionType === 'Procedimiento' ? 'Indicación del Procedimiento' : 'Motivo de Consulta',
    history: formData.attentionType === 'Procedimiento' ? 'Descripción del Procedimiento / Técnica Utilizada' : 'Enfermedad Actual'
  };

  const [tempPrescription, setTempPrescription] = useState<Partial<PrescriptionItem>>({
    medication: '', dosage: '', frequency: '', duration: '', route: 'Oral', quantity: 1
  });
  
  const [tempOrder, setTempOrder] = useState<Partial<OrderItem>>({
    type: 'Laboratorio', description: '', justification: '', priority: 'Rutinaria'
  });

  const handleSearchPatient = () => {
    if (!patientSearch) return;

    // Buscar en la lista global de pacientes
    const foundPatient = patients.find(p => p.documentNumber === patientSearch || p.firstName.includes(patientSearch.toUpperCase()));

    if (foundPatient) {
        setSelectedPatient({
            id: foundPatient.id,
            name: `${foundPatient.firstName} ${foundPatient.lastName} ${foundPatient.secondLastName || ''}`,
            doc: foundPatient.documentNumber,
            age: foundPatient.age,
            gender: foundPatient.gender === 'M' ? 'Masculino' : foundPatient.gender === 'F' ? 'Femenino' : 'Otro',
            eps: foundPatient.eps,
            bloodType: foundPatient.bloodType
        });
        setFormData(prev => ({
            ...prev, 
            patientName: `${foundPatient.firstName} ${foundPatient.lastName}`, 
            patientDoc: foundPatient.documentNumber,
            patientId: foundPatient.id
        }));
    } else {
        alert("Paciente no encontrado. Por favor verifique el número de documento o registre al paciente en el módulo de Pacientes.");
        setSelectedPatient(null);
    }
  };

  const handleAddPrescription = () => {
    if (!tempPrescription.medication || !tempPrescription.dosage) {
        alert("Ingrese nombre y dosis del medicamento.");
        return;
    }
    const newItem: PrescriptionItem = {
        id: Date.now().toString(),
        medication: tempPrescription.medication!,
        dosage: tempPrescription.dosage!,
        frequency: tempPrescription.frequency || 'Según indicación',
        duration: tempPrescription.duration || 'N/A',
        route: tempPrescription.route || 'Oral',
        quantity: tempPrescription.quantity || 1,
        observations: tempPrescription.observations
    };
    setFormData(prev => ({ ...prev, prescriptions: [...(prev.prescriptions || []), newItem] }));
    setTempPrescription({ medication: '', dosage: '', frequency: '', duration: '', route: 'Oral', quantity: 1, observations: '' });
  };

  const handleRemovePrescription = (id: string) => {
    setFormData(prev => ({ ...prev, prescriptions: prev.prescriptions?.filter(p => p.id !== id) }));
  };

  const handleAddOrder = () => {
    if (!tempOrder.description) {
        alert("Describa el procedimiento o laboratorio solicitado.");
        return;
    }
    const newItem: OrderItem = {
        id: Date.now().toString(),
        type: tempOrder.type as any,
        description: tempOrder.description!,
        justification: tempOrder.justification || '',
        priority: tempOrder.priority as any
    };
    setFormData(prev => ({ ...prev, orders: [...(prev.orders || []), newItem] }));
    setTempOrder({ type: 'Laboratorio', description: '', justification: '', priority: 'Rutinaria' });
  };

  const handleRemoveOrder = (id: string) => {
    setFormData(prev => ({ ...prev, orders: prev.orders?.filter(o => o.id !== id) }));
  };

  const handleSave = () => {
    if (!formData.reason) {
        alert(`El campo "${formLabels.reason}" es obligatorio`);
        return;
    }
    if ((formData.diagnoses?.length || 0) === 0) {
        alert("Debe registrar al menos un diagnóstico principal.");
        return;
    }

    const newRecord = { 
        ...formData, 
        id: `HC-${new Date().getFullYear()}-00${records.length + 2}`,
        date: new Date().toISOString().slice(0, 16).replace('T', ' '),
        status: 'Cerrada' as const 
    };
    setRecords([newRecord, ...records]);
    setMode('history');
    setFormData(initialFormState);
    alert(`Historia Clínica ${newRecord.id} guardada exitosamente.`);
  };

  const filteredDiagnoses = diagnosisSearch && showDiagnosisSuggestions
    ? CIE10_DATABASE.filter(d => 
        d.code.toLowerCase().includes(diagnosisSearch.toLowerCase()) || 
        d.name.toLowerCase().includes(diagnosisSearch.toLowerCase())
      ).slice(0, 15) 
    : [];
    
  const filteredCups = cupsSearch && showCupsSuggestions
    ? CUPS_DATABASE.filter(c => 
        c.code.includes(cupsSearch) || 
        c.name.toLowerCase().includes(cupsSearch.toLowerCase())
      ).slice(0, 15)
    : [];

  const handleAddDiagnosis = (code: string, name: string) => {
    if ((formData.diagnoses?.length || 0) >= 10) return;
    if (formData.diagnoses?.some(d => d.code === code)) return;
    
    const isFirst = (formData.diagnoses?.length || 0) === 0;
    const newDiagnosis: DiagnosisItem = { 
        code, 
        name, 
        type: isFirst ? 'Principal' : 'Relacionado' 
    };
    
    setFormData(prev => ({
        ...prev,
        diagnoses: [...(prev.diagnoses || []), newDiagnosis],
        diagnosis: isFirst ? `${code} - ${name}` : prev.diagnosis 
    }));
    
    setDiagnosisSearch('');
    setShowDiagnosisSuggestions(false);
  };

  const handleRemoveDiagnosis = (code: string) => {
    const updatedDiagnoses = formData.diagnoses?.filter(d => d.code !== code) || [];
    if (updatedDiagnoses.length > 0 && !updatedDiagnoses.some(d => d.type === 'Principal')) {
         updatedDiagnoses[0].type = 'Principal';
    }
    const principal = updatedDiagnoses.find(d => d.type === 'Principal');
    setFormData(prev => ({
        ...prev,
        diagnoses: updatedDiagnoses,
        diagnosis: principal ? `${principal.code} - ${principal.name}` : ''
    }));
  };

  const handleChangeDiagnosisType = (code: string, newType: 'Principal' | 'Relacionado') => {
      if (newType === 'Principal') {
          const updatedDiagnoses = formData.diagnoses?.map(d => ({
              ...d,
              type: (d.code === code ? 'Principal' : 'Relacionado') as 'Principal' | 'Relacionado'
          })) || [];
          const principal = updatedDiagnoses.find(d => d.type === 'Principal');
          setFormData(prev => ({
              ...prev,
              diagnoses: updatedDiagnoses,
              diagnosis: principal ? `${principal.code} - ${principal.name}` : ''
          }));
      }
  };

  const handleAddCups = (code: string, name: string) => {
      if (formData.cups?.some(c => c.code === code)) return;

      const newCup: CupsItem = { code, name };
      let orderType: OrderItem['type'] = 'Procedimiento';
      if (code.startsWith('90') || code.startsWith('91')) orderType = 'Laboratorio';
      else if (code.startsWith('87') || code.startsWith('88')) orderType = 'Imagenología';

      const newOrder: OrderItem = {
          id: `AUTO-${code}-${Date.now()}`,
          type: orderType,
          description: `${code} - ${name}`,
          code: code,
          justification: 'Generado desde atención',
          priority: 'Rutinaria'
      };

      setFormData(prev => ({
          ...prev,
          cups: [...(prev.cups || []), newCup],
          orders: [...(prev.orders || []), newOrder]
      }));

      setCupsSearch('');
      setShowCupsSuggestions(false);
  };

  const handleRemoveCups = (code: string) => {
      setFormData(prev => ({
          ...prev,
          cups: prev.cups?.filter(c => c.code !== code),
          orders: prev.orders?.filter(o => o.code !== code)
      }));
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex flex-col h-full animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* HEADER AZUL (Visible solo en pantalla, no en impresión si se desea controlar) */}
      <div className="bg-tusalu-blue text-white p-4 rounded-t-lg shadow-md flex items-center justify-between shrink-0 print:hidden">
        <div className="flex items-center gap-4">
            <Button variant="ghost" className="text-white hover:bg-white/20 p-2 h-auto" onClick={() => setMode('history')}>
                <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
                <h1 className="text-xl font-bold uppercase tracking-wider">Historia Clínica Electrónica</h1>
                <p className="text-xs text-blue-100">Gestión Asistencial</p>
            </div>
        </div>
        {mode === 'history' && (
            <Button className="bg-tusalu-green hover:bg-green-600 text-white font-bold shadow-lg" onClick={() => setMode('attention')}>
                <Plus className="w-5 h-5 mr-2" /> Nueva Atención
            </Button>
        )}
      </div>

      {/* CONTEXTO DEL PACIENTE (Visible siempre) */}
      <div className="bg-white border-x border-b border-gray-300 p-4 flex flex-col md:flex-row gap-4 items-center justify-between shadow-sm shrink-0 print:border-none">
        <div className="flex-1 w-full md:w-auto">
            {!selectedPatient ? (
                <div className="flex gap-2 max-w-xl print:hidden">
                    <div className="relative flex-1">
                        <User className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                        <input 
                            type="text" 
                            className="w-full pl-9 rounded border border-gray-300 px-3 py-2 text-sm focus:border-tusalu-blue outline-none"
                            placeholder="Buscar paciente por documento o nombre..."
                            value={patientSearch}
                            onChange={(e) => setPatientSearch(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSearchPatient()}
                        />
                    </div>
                    <Button onClick={handleSearchPatient} className="bg-tusalu-blue hover:bg-tusalu-blue-dark text-white">
                        <Search className="w-4 h-4 mr-2" /> Buscar
                    </Button>
                </div>
            ) : (
                <div className="flex items-center gap-6 w-full">
                    {/* Header para impresión */}
                    {ipsConfig && (
                        <div className="hidden print:block w-full text-center mb-4 border-b pb-2">
                             <h2 className="text-xl font-bold uppercase">{ipsConfig.name}</h2>
                             <p className="text-sm">NIT: {ipsConfig.nit}</p>
                             <p className="text-xs">{ipsConfig.address} - {ipsConfig.city}</p>
                        </div>
                    )}
                    
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-tusalu-blue border-2 border-white shadow-sm print:hidden">
                            <User className="w-6 h-6" />
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-gray-800">{selectedPatient.name}</h2>
                            <div className="flex gap-3 text-xs text-gray-500">
                                <span className="flex items-center gap-1"><FileText className="w-3 h-3" /> {selectedPatient.doc}</span>
                                <span className="flex items-center gap-1"><Activity className="w-3 h-3" /> {selectedPatient.age}</span>
                                <span className="flex items-center gap-1"><User className="w-3 h-3" /> {selectedPatient.gender}</span>
                            </div>
                        </div>
                    </div>
                    <div className="hidden lg:flex gap-6 border-l pl-6 print:flex print:border-none print:pl-0 print:ml-auto">
                        <div>
                            <p className="text-xs text-gray-400 uppercase font-bold">EPS</p>
                            <p className="text-sm font-medium text-gray-700">{selectedPatient.eps}</p>
                        </div>
                        <div>
                            <p className="text-xs text-gray-400 uppercase font-bold">Grupo Sang.</p>
                            <p className="text-sm font-medium text-gray-700">{selectedPatient.bloodType}</p>
                        </div>
                        <div className="print:hidden">
                            <Button variant="ghost" size="sm" onClick={() => { setSelectedPatient(null); setMode('history'); }} className="text-red-500 hover:bg-red-50 ml-auto">
                                Cambiar
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
      </div>

      {/* CUERPO PRINCIPAL */}
      <div className="flex-1 bg-gray-100 p-4 overflow-hidden flex gap-4 print:bg-white print:p-0 print:block">
        
        {/* PANEL IZQUIERDO: HISTORIAL (Oculto en impresión y modo atención móvil) */}
        <div className={`w-full lg:w-80 bg-white rounded-lg border border-gray-300 shadow-sm flex flex-col print:hidden ${mode === 'attention' ? 'hidden lg:flex' : 'flex'}`}>
            <div className="p-3 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
                <h3 className="font-bold text-gray-700 flex items-center gap-2">
                    <History className="w-4 h-4" /> Historial
                </h3>
            </div>
            <div className="flex-1 overflow-y-auto p-2 space-y-2">
                {records.length === 0 ? (
                    <p className="text-center text-sm text-gray-400 py-4">No hay registros</p>
                ) : (
                    records.map((rec) => (
                        <div key={rec.id} className="p-3 rounded-lg border border-gray-200 hover:border-tusalu-blue hover:bg-blue-50 cursor-pointer transition-colors group">
                            <div className="flex justify-between items-start mb-1">
                                <span className="text-xs font-bold text-gray-600">{rec.date.split(' ')[0]}</span>
                                <span className={`text-[10px] px-2 py-0.5 rounded-full border ${rec.attentionType === 'Procedimiento' ? 'bg-purple-100 text-purple-700 border-purple-200' : 'bg-green-100 text-green-700 border-green-200'}`}>{rec.attentionType}</span>
                            </div>
                            <p className="text-sm font-medium text-tusalu-blue mb-1 truncate">{rec.diagnosis ? rec.diagnosis.split(' - ')[0] : 'Sin Dx'}</p>
                            <p className="text-xs text-gray-500 truncate">{rec.professionalName}</p>
                        </div>
                    ))
                )}
            </div>
        </div>

        {/* PANEL DERECHO: CONTENIDO */}
        <div className={`flex-1 bg-white rounded-lg border border-gray-300 shadow-sm flex flex-col overflow-hidden print:border-none print:shadow-none print:block ${mode === 'history' ? 'hidden lg:flex items-center justify-center' : 'flex'}`}>
            
            {mode === 'history' ? (
                <div className="text-center text-gray-400 print:hidden">
                    <Activity className="w-16 h-16 mx-auto mb-4 opacity-20" />
                    <h3 className="text-xl font-bold text-gray-500">Seleccione una atención o inicie una nueva</h3>
                </div>
            ) : (
                <>
                    {/* Toolbar de Atención (Oculto en Impresión) */}
                    <div className="bg-gray-50 border-b border-gray-300 p-2 flex gap-2 overflow-x-auto print:hidden">
                        <button onClick={() => setActiveSection('anamnesis')} className={`px-4 py-2 rounded-md text-sm font-medium whitespace-nowrap flex items-center gap-2 ${activeSection === 'anamnesis' ? 'bg-tusalu-blue text-white shadow' : 'text-gray-600 hover:bg-gray-200'}`}><User className="w-4 h-4" /> Anamnesis</button>
                        <button onClick={() => setActiveSection('vitals')} className={`px-4 py-2 rounded-md text-sm font-medium whitespace-nowrap flex items-center gap-2 ${activeSection === 'vitals' ? 'bg-tusalu-blue text-white shadow' : 'text-gray-600 hover:bg-gray-200'}`}><Activity className="w-4 h-4" /> Signos Vitales</button>
                        <button onClick={() => setActiveSection('exam')} className={`px-4 py-2 rounded-md text-sm font-medium whitespace-nowrap flex items-center gap-2 ${activeSection === 'exam' ? 'bg-tusalu-blue text-white shadow' : 'text-gray-600 hover:bg-gray-200'}`}><Stethoscope className="w-4 h-4" /> Examen Físico</button>
                        <button onClick={() => setActiveSection('diagnosis')} className={`px-4 py-2 rounded-md text-sm font-medium whitespace-nowrap flex items-center gap-2 ${activeSection === 'diagnosis' ? 'bg-tusalu-blue text-white shadow' : 'text-gray-600 hover:bg-gray-200'}`}><FileText className="w-4 h-4" /> Diagnóstico</button>
                        <button onClick={() => setActiveSection('orders')} className={`px-4 py-2 rounded-md text-sm font-medium whitespace-nowrap flex items-center gap-2 ${activeSection === 'orders' ? 'bg-tusalu-blue text-white shadow' : 'text-gray-600 hover:bg-gray-200'}`}><FlaskConical className="w-4 h-4" /> Órdenes</button>
                    </div>

                    {/* Formulario Scrolleable (Visible todo en impresión) */}
                    <div className="flex-1 overflow-y-auto p-6 print:overflow-visible print:h-auto">
                        
                        {/* Secciones renderizadas condicionalmente para editar, pero TODAS para imprimir si se guardara el estado "vista previa" */}
                        {/* Para simplificar, en modo edición mostramos por tabs. */}
                        
                        {(activeSection === 'anamnesis' || mode === 'history') && (
                            <div className="space-y-6 mb-6">
                                <h3 className="text-lg font-bold border-b pb-1 text-gray-800">Anamnesis</h3>
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-gray-700">Tipo de Atención</label>
                                        <select 
                                            className="w-full rounded border border-gray-300 p-2 text-sm"
                                            value={formData.attentionType}
                                            onChange={e => setFormData({...formData, attentionType: e.target.value as any})}
                                        >
                                            <option value="Consulta">Consulta Externa</option>
                                            <option value="Urgencia">Urgencia</option>
                                            <option value="Control">Control</option>
                                            <option value="Procedimiento">Procedimiento</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700">{formLabels.reason} *</label>
                                    <textarea className="w-full rounded border border-gray-300 p-2 text-sm min-h-[80px]" value={formData.reason} onChange={e => setFormData({...formData, reason: e.target.value})} />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700">{formLabels.history}</label>
                                    <textarea className="w-full rounded border border-gray-300 p-2 text-sm min-h-[150px]" value={formData.currentIllness} onChange={e => setFormData({...formData, currentIllness: e.target.value})} />
                                </div>
                            </div>
                        )}

                        {(activeSection === 'vitals' || mode === 'history') && (
                            <div className="space-y-6 mb-6">
                                <h3 className="text-lg font-bold border-b pb-1 text-gray-800">Signos Vitales</h3>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    <div className="space-y-1"><label className="text-xs font-bold text-gray-500">TA</label><input type="text" className="w-full border-b border-gray-300 p-1" value={formData.vitals.bp} onChange={e=>setFormData({...formData, vitals:{...formData.vitals, bp: e.target.value}})} /></div>
                                    <div className="space-y-1"><label className="text-xs font-bold text-gray-500">FC</label><input type="text" className="w-full border-b border-gray-300 p-1" value={formData.vitals.hr} onChange={e=>setFormData({...formData, vitals:{...formData.vitals, hr: e.target.value}})} /></div>
                                    <div className="space-y-1"><label className="text-xs font-bold text-gray-500">FR</label><input type="text" className="w-full border-b border-gray-300 p-1" value={formData.vitals.rr} onChange={e=>setFormData({...formData, vitals:{...formData.vitals, rr: e.target.value}})} /></div>
                                    <div className="space-y-1"><label className="text-xs font-bold text-gray-500">Temp</label><input type="text" className="w-full border-b border-gray-300 p-1" value={formData.vitals.temp} onChange={e=>setFormData({...formData, vitals:{...formData.vitals, temp: e.target.value}})} /></div>
                                </div>
                            </div>
                        )}
                        
                        {(activeSection === 'exam' || mode === 'history') && (
                            <div className="space-y-6 mb-6">
                                 <h3 className="text-lg font-bold border-b pb-1 text-gray-800">Examen Físico</h3>
                                 <textarea className="w-full rounded border border-gray-300 p-2 text-sm min-h-[150px]" value={formData.physicalExam} onChange={e => setFormData({...formData, physicalExam: e.target.value})} placeholder="Hallazgos..." />
                            </div>
                        )}

                        {(activeSection === 'diagnosis' || mode === 'history') && (
                            <div className="space-y-6 mb-6">
                                <h3 className="text-lg font-bold border-b pb-1 text-gray-800">Diagnóstico y Plan</h3>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700">Análisis</label>
                                    <textarea className="w-full rounded border border-gray-300 p-2 text-sm min-h-[80px]" value={formData.analysis} onChange={e => setFormData({...formData, analysis: e.target.value})} />
                                </div>
                                
                                {/* BUSCADOR CIE10 y CUPS */}
                                <div className="print:hidden space-y-4">
                                   <div className="relative">
                                      <input type="text" className="w-full border p-2 rounded" placeholder="Agregar Diagnóstico CIE-10..." value={diagnosisSearch} onChange={e => { setDiagnosisSearch(e.target.value); setShowDiagnosisSuggestions(true); }} />
                                      {showDiagnosisSuggestions && diagnosisSearch && (
                                         <div className="absolute z-10 bg-white border w-full max-h-40 overflow-y-auto">
                                            {filteredDiagnoses.map((d, i) => <div key={i} className="p-2 hover:bg-gray-100 cursor-pointer" onClick={() => handleAddDiagnosis(d.code, d.name)}>{d.code} - {d.name}</div>)}
                                         </div>
                                      )}
                                   </div>
                                   <div className="relative">
                                      <input type="text" className="w-full border p-2 rounded" placeholder="Agregar Procedimiento CUPS..." value={cupsSearch} onChange={e => { setCupsSearch(e.target.value); setShowCupsSuggestions(true); }} />
                                      {showCupsSuggestions && cupsSearch && (
                                         <div className="absolute z-10 bg-white border w-full max-h-40 overflow-y-auto">
                                            {filteredCups.map((c, i) => <div key={i} className="p-2 hover:bg-gray-100 cursor-pointer" onClick={() => handleAddCups(c.code, c.name)}>{c.code} - {c.name}</div>)}
                                         </div>
                                      )}
                                   </div>
                                </div>

                                {/* Listados Diagnósticos */}
                                <div className="space-y-2">
                                    <h4 className="font-bold text-sm">Diagnósticos:</h4>
                                    <ul className="list-disc pl-5 text-sm">
                                        {formData.diagnoses?.map((d, i) => (
                                            <li key={i} className="flex justify-between">
                                                <span><strong>{d.code}</strong> - {d.name} ({d.type})</span>
                                                <button onClick={() => handleRemoveDiagnosis(d.code)} className="text-red-500 print:hidden"><X className="w-4 h-4"/></button>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Listados CUPS */}
                                <div className="space-y-2">
                                    <h4 className="font-bold text-sm">Procedimientos:</h4>
                                    <ul className="list-disc pl-5 text-sm">
                                        {formData.cups?.map((c, i) => (
                                            <li key={i} className="flex justify-between">
                                                <span><strong>{c.code}</strong> - {c.name}</span>
                                                <button onClick={() => handleRemoveCups(c.code)} className="text-red-500 print:hidden"><X className="w-4 h-4"/></button>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700">Plan de Manejo</label>
                                    <textarea className="w-full rounded border border-gray-300 p-2 text-sm min-h-[100px]" value={formData.treatmentPlan} onChange={e => setFormData({...formData, treatmentPlan: e.target.value})} />
                                </div>
                            </div>
                        )}
                        
                        {(activeSection === 'orders' || mode === 'history') && (
                            <div className="space-y-6 mb-6">
                                <h3 className="text-lg font-bold border-b pb-1 text-gray-800">Órdenes Médicas</h3>
                                {/* Formulario simple para añadir (Oculto en print) */}
                                <div className="print:hidden bg-gray-50 p-4 rounded mb-4">
                                   <div className="grid grid-cols-2 gap-2 mb-2">
                                      <input placeholder="Medicamento" className="border p-1 rounded" value={tempPrescription.medication} onChange={e => setTempPrescription({...tempPrescription, medication: e.target.value})} />
                                      <input placeholder="Dosis" className="border p-1 rounded" value={tempPrescription.dosage} onChange={e => setTempPrescription({...tempPrescription, dosage: e.target.value})} />
                                   </div>
                                   <Button size="sm" onClick={handleAddPrescription}>Agregar Medicamento</Button>
                                </div>

                                {/* Listas */}
                                <div className="space-y-4">
                                    {formData.prescriptions && formData.prescriptions.length > 0 && (
                                        <div>
                                            <h4 className="font-bold text-sm bg-gray-100 p-1">Recetario</h4>
                                            <table className="w-full text-sm border-collapse border border-gray-200 mt-2">
                                                <thead><tr><th className="border p-1 text-left">Medicamento</th><th className="border p-1 text-left">Dosis</th><th className="border p-1 text-left">Cantidad</th></tr></thead>
                                                <tbody>
                                                    {formData.prescriptions.map((p,i) => (
                                                        <tr key={i}>
                                                            <td className="border p-1">{p.medication}</td>
                                                            <td className="border p-1">{p.dosage} - {p.frequency}</td>
                                                            <td className="border p-1">{p.quantity}</td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    )}
                                    {formData.orders && formData.orders.length > 0 && (
                                        <div>
                                            <h4 className="font-bold text-sm bg-gray-100 p-1">Órdenes y Paraclínicos</h4>
                                            <ul className="list-disc pl-5 text-sm mt-2">
                                                {formData.orders.map((o, i) => (
                                                    <li key={i}>{o.type}: {o.description}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                    </div>

                    {/* Footer de Acciones (Oculto en impresión) */}
                    <div className="bg-gray-50 border-t border-gray-300 p-4 flex justify-between items-center print:hidden">
                        <Button variant="ghost" className="text-gray-500 hover:bg-gray-200" onClick={() => setMode('history')}>
                            Cancelar
                        </Button>
                        <div className="flex gap-3">
                            <Button variant="outline" onClick={handlePrint} className="border-gray-300 text-gray-600 bg-white">
                                <Printer className="w-4 h-4 mr-2" /> Imprimir / PDF
                            </Button>
                            <Button className="bg-tusalu-green hover:bg-green-600 text-white font-bold px-6 shadow-md" onClick={handleSave}>
                                <Save className="w-4 h-4 mr-2" /> Guardar Historia
                            </Button>
                        </div>
                    </div>
                </>
            )}
        </div>
      </div>
    </div>
  );
};