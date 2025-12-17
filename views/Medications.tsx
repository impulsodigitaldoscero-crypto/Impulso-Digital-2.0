import React, { useState } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Medication } from '../types';
import { 
  Pill, 
  Clock, 
  Calendar, 
  Plus, 
  CheckCircle2, 
  Trash2,
  Edit,
  ArrowRight
} from 'lucide-react';

export const Medications: React.FC = () => {
  const [medications, setMedications] = useState<Medication[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    dosage: '',
    frequency: '',
    time: ''
  });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name) return;

    const newMed: Medication = {
      id: Date.now().toString(),
      name: formData.name,
      dosage: formData.dosage,
      frequency: formData.frequency,
      nextDose: formData.time || 'Pendiente'
    };

    setMedications([...medications, newMed]);
    setShowForm(false);
    setFormData({ name: '', dosage: '', frequency: '', time: '' });
  };

  const handleDelete = (id: string) => {
    setMedications(medications.filter(m => m.id !== id));
  };

  const handleTakeDose = (id: string) => {
    alert("¡Dosis registrada exitosamente!");
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Mis Medicamentos</h2>
          <p className="text-muted-foreground mt-1">Control de tratamientos y recordatorios de dosis.</p>
        </div>
        <Button onClick={() => setShowForm(!showForm)} className="gap-2 bg-tusalu-blue hover:bg-tusalu-blue-dark">
          {showForm ? 'Cancelar' : <><Plus className="w-4 h-4" /> Agregar Medicamento</>}
        </Button>
      </div>

      {showForm && (
        <Card className="p-6 border-tusalu-blue/20 bg-tusalu-blue/5">
          <h3 className="font-semibold text-lg mb-4">Registrar Nuevo Tratamiento</h3>
          <form onSubmit={handleAdd} className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium">Nombre del Medicamento</label>
              <input 
                type="text"
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                placeholder="Ej. Ibuprofeno"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Dosis / Presentación</label>
              <input 
                type="text"
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                placeholder="Ej. 400mg Tableta"
                value={formData.dosage}
                onChange={e => setFormData({...formData, dosage: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Frecuencia</label>
              <input 
                type="text"
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                placeholder="Ej. Cada 8 horas"
                value={formData.frequency}
                onChange={e => setFormData({...formData, frequency: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Hora de Inicio</label>
              <input 
                type="time"
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                value={formData.time}
                onChange={e => setFormData({...formData, time: e.target.value})}
              />
            </div>
            <div className="md:col-span-2 flex justify-end mt-2">
              <Button type="submit" className="bg-tusalu-blue hover:bg-tusalu-blue-dark">
                Guardar
              </Button>
            </div>
          </form>
        </Card>
      )}

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {medications.map(med => (
          <Card key={med.id} className="relative overflow-hidden hover:border-tusalu-blue/40 transition-all hover:shadow-md">
            <div className="absolute top-0 right-0 p-4 opacity-10">
                <Pill className="w-24 h-24 text-tusalu-blue" />
            </div>
            
            <div className="p-2 relative z-10">
                <div className="flex justify-between items-start mb-4">
                    <div className="w-10 h-10 rounded-full bg-tusalu-blue/10 flex items-center justify-center text-tusalu-blue">
                        <Pill className="w-5 h-5" />
                    </div>
                    <div className="flex gap-1">
                        <button className="p-1.5 text-muted-foreground hover:text-tusalu-blue rounded hover:bg-secondary">
                            <Edit className="w-4 h-4" />
                        </button>
                        <button onClick={() => handleDelete(med.id)} className="p-1.5 text-muted-foreground hover:text-destructive rounded hover:bg-secondary">
                            <Trash2 className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                <h3 className="text-xl font-bold text-foreground">{med.name}</h3>
                <p className="text-sm font-medium text-tusalu-blue">{med.dosage}</p>
                
                <div className="mt-4 space-y-3">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground bg-secondary/50 p-2 rounded">
                        <Clock className="w-4 h-4" />
                        <span>{med.frequency}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground bg-secondary/50 p-2 rounded">
                        <Calendar className="w-4 h-4" />
                        <span>Próxima: <strong>{med.nextDose.includes('T') ? med.nextDose.split('T')[1].substring(0,5) : med.nextDose}</strong></span>
                    </div>
                </div>

                <div className="mt-6">
                    <Button 
                        onClick={() => handleTakeDose(med.id)} 
                        className="w-full bg-green-600 hover:bg-green-700 text-white gap-2"
                        size="sm"
                    >
                        <CheckCircle2 className="w-4 h-4" />
                        Marcar Tomado
                    </Button>
                </div>
            </div>
          </Card>
        ))}
        
        {medications.length === 0 && (
            <div className="col-span-full py-12 text-center text-muted-foreground bg-muted/20 rounded-lg border border-dashed border-border">
              <Pill className="w-12 h-12 mx-auto mb-3 opacity-20" />
              <p>No tienes medicamentos registrados.</p>
            </div>
        )}
      </div>

      <Card className="bg-gradient-to-r from-tusalu-blue to-tusalu-teal text-white border-none">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div>
                  <h3 className="text-lg font-bold">¿Dudas sobre tus medicamentos?</h3>
                  <p className="text-blue-100 text-sm">TuSalu IA puede explicarte interacciones y efectos secundarios.</p>
              </div>
              <Button variant="secondary" className="text-tusalu-blue font-semibold gap-2">
                  Consultar IA <ArrowRight className="w-4 h-4" />
              </Button>
          </div>
      </Card>
    </div>
  );
};