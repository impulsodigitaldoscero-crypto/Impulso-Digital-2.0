
import React, { useState } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Appointment, Patient } from '../types';
import { 
  Calendar, 
  Search, 
  CheckCircle2, 
  XCircle,
  Save,
  ArrowLeft,
  User,
  Clock
} from 'lucide-react';

interface AppointmentsProps {
  patients: Patient[];
}

export const Appointments: React.FC<AppointmentsProps> = ({ patients }) => {
  // Estado de datos
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [selectedAppointmentId, setSelectedAppointmentId] = useState<string | null>(null);

  // Estados de formularios
  const [patientSearchDoc, setPatientSearchDoc] = useState('');
  const [selectedPatient, setSelectedPatient] = useState<{name: string, id: string, doc: string} | null>(null);
  
  const [formData, setFormData] = useState({
    professional: '',
    date: new Date().toISOString().split('T')[0],
    time: '08:00',
    reason: ''
  });

  const [filters, setFilters] = useState({
    dateFrom: new Date().toISOString().split('T')[0],
    dateTo: new Date().toISOString().split('T')[0],
    professional: 'Todos'
  });

  // Mock de profesionales para el select
  const professionalsList = [
    "Dra. Ana Martínez - Medicina General",
    "Dr. Carlos Ruiz - Cardiología",
    "Dra. Laura Gomez - Pediatría",
    "Dr. Ivan Andres Orozco - Odontología"
  ];

  // Lógica de búsqueda de paciente usando la prop patients
  const handleSearchPatient = () => {
    if (!patientSearchDoc) return;
    
    const foundPatient = patients.find(p => p.documentNumber === patientSearchDoc);
    
    if (foundPatient) {
        setSelectedPatient({
            id: foundPatient.id,
            name: `${foundPatient.firstName} ${foundPatient.lastName} ${foundPatient.secondLastName || ''}`,
            doc: foundPatient.documentNumber
        });
    } else {
        alert("Paciente no encontrado. Por favor verifique el número de documento o registre al paciente en el módulo de Pacientes.");
        setSelectedPatient(null);
    }
  };

  // Lógica de Agendar Cita
  const handleSchedule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPatient) {
      alert("Por favor, busque y seleccione un paciente primero.");
      return;
    }
    if (!formData.professional || !formData.reason) {
      alert("Complete todos los campos de la cita.");
      return;
    }

    const newAppt: Appointment = {
      id: (1000 + appointments.length).toString(),
      doctorName: formData.professional,
      specialty: 'General', // Simplificado
      date: formData.date,
      time: formData.time,
      reason: formData.reason,
      status: 'Agendada'
    };

    // Añadimos propiedades extra para simular la tabla completa
    const apptWithPatient = {
      ...newAppt,
      patientName: selectedPatient.name,
      patientDoc: selectedPatient.doc
    };

    setAppointments([...appointments, apptWithPatient as any]);
    
    // Resetear formulario parcial
    setFormData(prev => ({ ...prev, reason: '', time: '08:00' }));
    alert("Cita agendada exitosamente.");
  };

  // Lógica de Acciones
  const handleAction = (action: 'Cumplida' | 'Cancelada') => {
    if (!selectedAppointmentId) return;

    setAppointments(prev => prev.map(appt => 
      appt.id === selectedAppointmentId 
        ? { ...appt, status: action } 
        : appt
    ));
    setSelectedAppointmentId(null);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 h-full flex flex-col">
      {/* Encabezado estilo aplicación de escritorio */}
      <div className="bg-tusalu-blue text-white p-4 rounded-t-lg shadow-md flex items-center justify-between">
        <div className="flex items-center gap-2">
            <Calendar className="w-6 h-6" />
            <h1 className="text-xl font-bold uppercase tracking-wider">Módulo de Agendamiento</h1>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 flex-1">
        
        {/* COLUMNA IZQUIERDA: Formularios */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* SECCIÓN 1: DATOS DEL PACIENTE */}
          <Card className="border-t-4 border-t-tusalu-blue shadow-sm">
            <div className="p-4 border-b border-border bg-muted/20">
              <h3 className="font-bold text-gray-700">1. Buscar Paciente</h3>
            </div>
            <div className="p-4 space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Nº Documento:</label>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    className="flex-1 rounded-md border border-input px-3 py-2 text-sm focus:ring-2 focus:ring-tusalu-blue outline-none"
                    placeholder="Ingrese documento..."
                    value={patientSearchDoc}
                    onChange={(e) => setPatientSearchDoc(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSearchPatient()}
                  />
                  <Button onClick={handleSearchPatient} className="bg-tusalu-blue hover:bg-tusalu-blue-dark">
                    <Search className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              
              <div className="bg-gray-50 p-3 rounded border border-gray-200">
                <label className="text-xs text-gray-500 font-bold uppercase block mb-1">Paciente Seleccionado:</label>
                <span className={`text-sm font-medium block ${selectedPatient ? 'text-green-700' : 'text-gray-400 italic'}`}>
                  {selectedPatient ? selectedPatient.name : 'Ninguno. Realice la búsqueda.'}
                </span>
              </div>
            </div>
          </Card>

          {/* SECCIÓN 2: DATOS DE LA CITA */}
          <Card className="border-t-4 border-t-tusalu-blue shadow-sm flex-1">
            <div className="p-4 border-b border-border bg-muted/20">
              <h3 className="font-bold text-gray-700">2. Datos de la Cita</h3>
            </div>
            <form onSubmit={handleSchedule} className="p-4 space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Profesional:</label>
                <select 
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:ring-2 focus:ring-tusalu-blue outline-none"
                  value={formData.professional}
                  onChange={(e) => setFormData({...formData, professional: e.target.value})}
                >
                  <option value="">Seleccione...</option>
                  {professionalsList.map((prof, idx) => (
                    <option key={idx} value={prof}>{prof}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Fecha:</label>
                  <input 
                    type="date"
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    value={formData.date}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Hora:</label>
                  <input 
                    type="time"
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    value={formData.time}
                    onChange={(e) => setFormData({...formData, time: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Motivo:</label>
                <input 
                  type="text"
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  placeholder="Motivo de la consulta/procedimiento"
                  value={formData.reason}
                  onChange={(e) => setFormData({...formData, reason: e.target.value})}
                />
              </div>

              <div className="pt-4">
                <Button type="submit" className="w-full bg-tusalu-green hover:bg-green-700 text-white font-bold h-12 text-lg shadow-md transition-transform active:scale-95" disabled={!selectedPatient}>
                  Agendar Cita
                </Button>
              </div>
            </form>
          </Card>
        </div>

        {/* COLUMNA DERECHA: Listado y Acciones */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          
          {/* SECCIÓN 3: FILTROS */}
          <Card className="border-t-4 border-t-tusalu-blue shadow-sm">
            <div className="p-4 border-b border-border bg-muted/20">
              <h3 className="font-bold text-gray-700">3. Agenda Médica</h3>
            </div>
            <div className="p-4 grid md:grid-cols-2 gap-4 items-end">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs text-muted-foreground">Desde:</label>
                  <input 
                    type="date" 
                    className="w-full rounded-md border border-input px-3 py-2 text-sm"
                    value={filters.dateFrom}
                    onChange={(e) => setFilters({...filters, dateFrom: e.target.value})}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-muted-foreground">Hasta:</label>
                  <input 
                    type="date" 
                    className="w-full rounded-md border border-input px-3 py-2 text-sm"
                    value={filters.dateTo}
                    onChange={(e) => setFilters({...filters, dateTo: e.target.value})}
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <div className="flex-1 space-y-1">
                  <label className="text-xs text-muted-foreground">Profesional:</label>
                  <select 
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    value={filters.professional}
                    onChange={(e) => setFilters({...filters, professional: e.target.value})}
                  >
                    <option value="Todos">Todos</option>
                    {professionalsList.map((prof, idx) => (
                      <option key={idx} value={prof}>{prof}</option>
                    ))}
                  </select>
                </div>
                <Button className="bg-tusalu-blue hover:bg-tusalu-blue-dark">
                  Filtrar
                </Button>
              </div>
            </div>
          </Card>

          {/* TABLA DE RESULTADOS */}
          <Card className="flex-1 overflow-hidden border shadow-sm flex flex-col">
            <div className="overflow-x-auto flex-1">
              <table className="w-full text-sm">
                <thead className="bg-muted/50 text-muted-foreground font-semibold border-b border-border">
                  <tr>
                    <th className="px-4 py-3 text-center border-r border-border/50 w-16">ID</th>
                    <th className="px-4 py-3 text-left border-r border-border/50 w-32">Fecha y Hora</th>
                    <th className="px-4 py-3 text-left border-r border-border/50">Paciente</th>
                    <th className="px-4 py-3 text-left border-r border-border/50 w-32">Documento</th>
                    <th className="px-4 py-3 text-left border-r border-border/50">Profesional</th>
                    <th className="px-4 py-3 text-center w-24">Estado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border bg-white">
                  {appointments.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-4 py-12 text-center text-muted-foreground">
                        <Calendar className="w-12 h-12 mx-auto mb-3 opacity-20" />
                        No hay citas agendadas para el rango seleccionado.
                      </td>
                    </tr>
                  ) : (
                    appointments.map((appt: any) => (
                      <tr 
                        key={appt.id} 
                        className={`cursor-pointer transition-colors ${selectedAppointmentId === appt.id ? 'bg-blue-100 dark:bg-blue-900/30 ring-1 ring-inset ring-tusalu-blue' : 'hover:bg-muted/10'}`}
                        onClick={() => setSelectedAppointmentId(appt.id)}
                      >
                        <td className="px-4 py-3 text-center font-mono text-xs">{appt.id}</td>
                        <td className="px-4 py-3 flex items-center gap-2">
                          <Clock className="w-3 h-3 text-muted-foreground" />
                          {appt.date} {appt.time}
                        </td>
                        <td className="px-4 py-3 font-medium">{appt.patientName}</td>
                        <td className="px-4 py-3 text-muted-foreground">{appt.patientDoc}</td>
                        <td className="px-4 py-3 truncate max-w-[150px]" title={appt.doctorName}>{appt.doctorName}</td>
                        <td className="px-4 py-3 text-center">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                            appt.status === 'Agendada' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                            appt.status === 'Cumplida' ? 'bg-green-50 text-green-700 border-green-200' :
                            'bg-red-50 text-red-700 border-red-200'
                          }`}>
                            {appt.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </Card>

          {/* SECCIÓN 4: ACCIONES */}
          <Card className="border-t-4 border-t-gray-400 shadow-sm mt-auto">
            <div className="p-3 border-b border-border bg-muted/20">
              <h3 className="font-bold text-gray-700">4. Gestión de Cita Seleccionada</h3>
            </div>
            <div className="p-4 flex gap-4">
              <Button 
                onClick={() => handleAction('Cumplida')}
                disabled={!selectedAppointmentId}
                className="flex-1 bg-tusalu-blue hover:bg-tusalu-blue-dark h-12 text-lg gap-2 disabled:opacity-50"
              >
                <CheckCircle2 className="w-5 h-5" /> Marcar como Asistida
              </Button>
              <Button 
                onClick={() => handleAction('Cancelada')}
                disabled={!selectedAppointmentId}
                className="flex-1 bg-red-500 hover:bg-red-600 h-12 text-lg gap-2 disabled:opacity-50"
              >
                <XCircle className="w-5 h-5" /> Cancelar Cita
              </Button>
            </div>
          </Card>

        </div>
      </div>
    </div>
  );
};
