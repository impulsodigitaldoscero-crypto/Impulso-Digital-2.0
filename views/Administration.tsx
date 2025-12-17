import React from 'react';
import { Card } from '../components/Card';
import { ViewState } from '../types';
import { 
  ShieldCheck, 
  Users, 
  Settings, 
  BookOpen, 
  Building2, 
  FileClock,
  ArrowRight,
  Database,
  Lock
} from 'lucide-react';

interface AdministrationProps {
  onChangeView: (view: ViewState) => void;
}

export const Administration: React.FC<AdministrationProps> = ({ onChangeView }) => {
  
  const adminModules = [
    {
      title: 'Seguridad y Acceso',
      items: [
        { label: 'Gestión de Usuarios', icon: Users, view: ViewState.USERS, desc: 'Administrar cuentas y roles' },
        { label: 'Auditoría del Sistema', icon: FileClock, view: ViewState.AUDIT, desc: 'Ver logs de actividad' },
      ]
    },
    {
      title: 'Configuración Maestra',
      items: [
        { label: 'Entidades Pagadoras', icon: Building2, view: ViewState.ENTITIES, desc: 'EPS, ARL y convenios' },
        { label: 'Servicios CUPS', icon: BookOpen, view: ViewState.CUPS, desc: 'Catálogo de procedimientos' },
        { label: 'Configuración General', icon: Settings, view: ViewState.SETTINGS, desc: 'Datos IPS y Facturación' },
      ]
    }
  ];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center pb-4 border-b border-border">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-tusalu-blue">Administración</h2>
          <p className="text-muted-foreground mt-1">Centro de control y configuración del sistema.</p>
        </div>
        <ShieldCheck className="w-12 h-12 text-tusalu-blue opacity-20" />
      </div>

      <div className="grid gap-8">
        {adminModules.map((module, idx) => (
          <div key={idx} className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-700 flex items-center gap-2">
              <span className="w-1 h-6 bg-tusalu-blue rounded-full"></span>
              {module.title}
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {module.items.map((item, itemIdx) => (
                <button 
                  key={itemIdx}
                  onClick={() => onChangeView(item.view)}
                  className="group relative flex flex-col p-6 bg-white dark:bg-card border border-border rounded-xl shadow-sm hover:shadow-md hover:border-tusalu-blue/50 transition-all text-left"
                >
                  <div className="mb-4 w-12 h-12 rounded-lg bg-tusalu-blue/10 text-tusalu-blue flex items-center justify-center group-hover:scale-110 transition-transform">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <h4 className="font-semibold text-lg text-gray-900 dark:text-gray-100 mb-1 group-hover:text-tusalu-blue transition-colors">
                    {item.label}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {item.desc}
                  </p>
                  <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity transform group-hover:translate-x-1">
                    <ArrowRight className="w-5 h-5 text-tusalu-blue" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        ))}

        <div className="bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/30 rounded-xl p-6 flex items-start gap-4">
            <Database className="w-6 h-6 text-tusalu-blue mt-1" />
            <div>
                <h4 className="font-semibold text-tusalu-blue">Mantenimiento de Base de Datos</h4>
                <p className="text-sm text-muted-foreground mt-1 mb-3">
                    Realice copias de seguridad periódicas para garantizar la integridad de la información.
                </p>
                <div className="flex gap-3">
                    <button className="text-xs font-medium bg-white dark:bg-card border border-border px-3 py-1.5 rounded hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                        Crear Backup
                    </button>
                    <button className="text-xs font-medium bg-white dark:bg-card border border-border px-3 py-1.5 rounded hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                        Ver Historial
                    </button>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};