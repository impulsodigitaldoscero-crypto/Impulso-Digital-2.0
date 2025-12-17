
import React from 'react';
import { Card } from '../components/Card';
import { ViewState } from '../types';
import { 
  Users, 
  ClipboardList, 
  CalendarDays, 
  Receipt, 
  FileBarChart, 
  LayoutGrid,
  ArrowRight,
  Activity
} from 'lucide-react';

interface DashboardProps {
  onChangeView: (view: ViewState) => void;
  user: { name: string; role: string };
}

export const Dashboard: React.FC<DashboardProps> = ({ onChangeView, user }) => {
  
  const quickAccess = [
    { 
      label: 'Gestión de Pacientes', 
      icon: Users, 
      view: ViewState.PATIENTS, 
      desc: 'Registro, búsqueda y edición de pacientes.',
      color: 'bg-blue-600' 
    },
    { 
      label: 'Historia Clínica', 
      icon: ClipboardList, 
      view: ViewState.MEDICAL_RECORDS, 
      desc: 'Atención médica, órdenes y evolución.',
      color: 'bg-teal-600'
    },
    { 
      label: 'Agendamiento', 
      icon: CalendarDays, 
      view: ViewState.APPOINTMENTS, 
      desc: 'Gestión de citas y agenda médica.',
      color: 'bg-indigo-600'
    },
    { 
      label: 'Facturación', 
      icon: Receipt, 
      view: ViewState.BILLING, 
      desc: 'Facturas, RIPS y recaudos.',
      color: 'bg-orange-600'
    },
    { 
      label: 'Reportes', 
      icon: FileBarChart, 
      view: ViewState.REPORTS, 
      desc: 'Estadísticas e informes de gestión.',
      color: 'bg-green-600'
    },
    { 
      label: 'Administración', 
      icon: LayoutGrid, 
      view: ViewState.ADMINISTRATION, 
      desc: 'Usuarios, configuración y maestros.',
      color: 'bg-slate-600'
    },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Banner de Bienvenida */}
      <Card className="border-l-4 border-l-tusalu-blue bg-white shadow-sm overflow-hidden relative">
        <div className="p-8 relative z-10">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Bienvenido, <span className="text-tusalu-blue">{user.name || 'Usuario'}</span>
          </h1>
          <div className="inline-block bg-gray-100 px-3 py-1 rounded-full text-sm font-medium text-gray-600 mb-6 border border-gray-200">
            Rol: {user.role || 'No definido'}
          </div>
          
          <div className="max-w-2xl text-gray-500">
            <p className="text-lg leading-relaxed">
              Sistema de Gestión Integral de Servicios de Salud IPS. 
              Seleccione una opción del menú superior o utilice los botones de acceso rápido a continuación para comenzar a trabajar.
            </p>
          </div>
        </div>
        
        {/* Decoración de fondo */}
        <div className="absolute top-0 right-0 h-full w-1/3 bg-gradient-to-l from-blue-50 to-transparent opacity-50 pointer-events-none" />
        <Activity className="absolute -bottom-6 -right-6 w-48 h-48 text-tusalu-blue/5 pointer-events-none" />
      </Card>

      {/* Sección de Accesos Rápidos */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-gray-700 border-b border-gray-200 pb-2">
          Accesos Rápidos
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {quickAccess.map((item, idx) => (
            <button
              key={idx}
              onClick={() => onChangeView(item.view)}
              className="group flex flex-col items-start p-6 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md hover:border-tusalu-blue/50 transition-all duration-200 text-left relative overflow-hidden"
            >
              <div className={`w-12 h-12 rounded-lg ${item.color} text-white flex items-center justify-center mb-4 shadow-sm group-hover:scale-110 transition-transform duration-200`}>
                <item.icon className="w-6 h-6" />
              </div>
              
              <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-tusalu-blue transition-colors">
                {item.label}
              </h3>
              
              <p className="text-sm text-gray-500 leading-relaxed mb-4">
                {item.desc}
              </p>
              
              <div className="mt-auto flex items-center text-sm font-medium text-tusalu-blue opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200">
                Ir al módulo <ArrowRight className="w-4 h-4 ml-1" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
