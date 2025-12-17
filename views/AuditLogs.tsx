import React, { useState } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { AuditLog } from '../types';
import { 
  Search, 
  FileClock, 
  Filter, 
  Eye, 
  Download, 
  Calendar,
  ShieldAlert,
  Database,
  User,
  Activity,
  ArrowLeft
} from 'lucide-react';

export const AuditLogs: React.FC = () => {
  const [logs] = useState<AuditLog[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedModule, setSelectedModule] = useState('Todos');
  const [selectedLog, setSelectedLog] = useState<AuditLog | null>(null);

  const filteredLogs = logs.filter(log => {
    const matchesSearch = 
      log.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.action.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesModule = selectedModule === 'Todos' || log.module === selectedModule;

    return matchesSearch && matchesModule;
  });

  const getModuleIcon = (module: string) => {
    switch (module) {
      case 'Usuarios': return <User className="w-4 h-4 text-blue-500" />;
      case 'Seguridad': return <ShieldAlert className="w-4 h-4 text-red-500" />;
      case 'Facturación': return <Database className="w-4 h-4 text-green-500" />;
      case 'Historias Clínicas': return <Activity className="w-4 h-4 text-teal-500" />;
      default: return <FileClock className="w-4 h-4 text-gray-500" />;
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Auditoría del Sistema</h2>
          <p className="text-muted-foreground mt-1">Registro detallado de actividades y cambios para trazabilidad.</p>
        </div>
        <Button variant="outline" className="gap-2">
          <Download className="w-4 h-4" />
          Exportar Logs
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-4">
        {/* Panel de Filtros */}
        <div className="md:col-span-1 space-y-4">
           <Card className="p-4 bg-muted/20">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Filter className="w-4 h-4" /> Filtros
              </h3>
              
              <div className="space-y-4">
                  <div className="space-y-2">
                      <label className="text-sm font-medium">Búsqueda</label>
                      <div className="relative">
                          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                          <input 
                              type="text" 
                              placeholder="Usuario, acción..."
                              className="w-full pl-9 rounded-md border border-input bg-background px-3 py-2 text-sm"
                              value={searchTerm}
                              onChange={(e) => setSearchTerm(e.target.value)}
                          />
                      </div>
                  </div>

                  <div className="space-y-2">
                      <label className="text-sm font-medium">Módulo</label>
                      <select 
                          className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                          value={selectedModule}
                          onChange={(e) => setSelectedModule(e.target.value)}
                      >
                          <option value="Todos">Todos los Módulos</option>
                          <option value="Usuarios">Usuarios</option>
                          <option value="Seguridad">Seguridad</option>
                          <option value="Facturación">Facturación</option>
                          <option value="Historias Clínicas">Historias Clínicas</option>
                          <option value="Configuración">Configuración</option>
                      </select>
                  </div>

                  <div className="space-y-2">
                      <label className="text-sm font-medium">Fecha Desde</label>
                      <div className="relative">
                          <Calendar className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                          <input 
                              type="date" 
                              className="w-full pl-9 rounded-md border border-input bg-background px-3 py-2 text-sm"
                          />
                      </div>
                  </div>
              </div>
           </Card>
        </div>

        {/* Tabla de Logs */}
        <div className="md:col-span-3">
            <Card className="overflow-hidden min-h-[500px]">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="bg-muted/50 text-muted-foreground font-medium border-b border-border">
                            <tr>
                                <th className="px-4 py-3 text-left w-40">Fecha / Hora</th>
                                <th className="px-4 py-3 text-left w-32">Usuario</th>
                                <th className="px-4 py-3 text-left w-32">Módulo</th>
                                <th className="px-4 py-3 text-left">Acción / Descripción</th>
                                <th className="px-4 py-3 text-left w-24 hidden lg:table-cell">IP</th>
                                <th className="px-4 py-3 text-center w-16">Detalle</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {filteredLogs.map((log) => (
                                <tr key={log.id} className="hover:bg-muted/10 transition-colors">
                                    <td className="px-4 py-3 text-xs text-muted-foreground whitespace-nowrap">
                                        {log.timestamp}
                                    </td>
                                    <td className="px-4 py-3 font-medium">
                                        {log.userName}
                                    </td>
                                    <td className="px-4 py-3">
                                        <div className="flex items-center gap-2">
                                            {getModuleIcon(log.module)}
                                            <span>{log.module}</span>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3">
                                        <div className="flex flex-col">
                                            <span className="font-medium text-tusalu-blue">{log.action}</span>
                                            <span className="text-xs text-muted-foreground truncate max-w-xs">{log.description}</span>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3 text-xs text-muted-foreground hidden lg:table-cell">
                                        {log.ipAddress}
                                    </td>
                                    <td className="px-4 py-3 text-center">
                                        <Button variant="ghost" size="icon" onClick={() => setSelectedLog(log)} className="text-tusalu-blue hover:bg-tusalu-blue/10">
                                            <Eye className="w-4 h-4" />
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                            {filteredLogs.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="px-4 py-8 text-center text-muted-foreground">
                                        <FileClock className="w-8 h-8 mx-auto mb-2 opacity-20" />
                                        No hay registros de auditoría.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
      </div>

      {/* Modal de Detalle */}
      {selectedLog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in">
          <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-xl">
             <div className="p-6">
                <div className="flex justify-between items-start mb-6 border-b border-border pb-4">
                    <div>
                        <h3 className="text-xl font-bold flex items-center gap-2">
                           <FileClock className="w-5 h-5 text-tusalu-blue" />
                           Detalle de Auditoría #{selectedLog.id}
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1">{selectedLog.timestamp}</p>
                    </div>
                    <Button variant="ghost" size="icon" onClick={() => setSelectedLog(null)}>
                        <ArrowLeft className="w-5 h-5" />
                    </Button>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="space-y-1">
                        <span className="text-xs font-medium text-muted-foreground uppercase">Usuario Responsable</span>
                        <p className="font-medium flex items-center gap-2"><User className="w-4 h-4" /> {selectedLog.userName}</p>
                    </div>
                    <div className="space-y-1">
                        <span className="text-xs font-medium text-muted-foreground uppercase">Dirección IP</span>
                        <p className="font-mono text-sm">{selectedLog.ipAddress}</p>
                    </div>
                    <div className="space-y-1">
                        <span className="text-xs font-medium text-muted-foreground uppercase">Módulo</span>
                        <p className="font-medium">{selectedLog.module}</p>
                    </div>
                    <div className="space-y-1">
                        <span className="text-xs font-medium text-muted-foreground uppercase">Acción</span>
                        <p className="font-medium text-tusalu-blue">{selectedLog.action}</p>
                    </div>
                    <div className="space-y-1 col-span-2">
                        <span className="text-xs font-medium text-muted-foreground uppercase">Tabla / Registro</span>
                        <p className="font-mono text-sm bg-muted px-2 py-1 rounded w-fit">
                            {selectedLog.tableAffected} (ID: {selectedLog.recordId})
                        </p>
                    </div>
                     <div className="space-y-1 col-span-2">
                        <span className="text-xs font-medium text-muted-foreground uppercase">Descripción</span>
                        <p className="text-sm">{selectedLog.description}</p>
                    </div>
                </div>

                {selectedLog.changes && (
                    <div className="space-y-2 border-t border-border pt-4">
                        <h4 className="font-semibold text-sm flex items-center gap-2">
                            <Database className="w-4 h-4" /> Cambios de Datos
                        </h4>
                        <div className="grid grid-cols-2 gap-4">
                             {selectedLog.changes.before && (
                                 <div className="bg-red-50 dark:bg-red-900/10 p-3 rounded-lg border border-red-100 dark:border-red-900/30">
                                     <span className="text-xs font-bold text-red-600 mb-2 block">ANTERIOR</span>
                                     <pre className="text-xs font-mono whitespace-pre-wrap text-red-800 dark:text-red-300">
                                         {JSON.stringify(selectedLog.changes.before, null, 2)}
                                     </pre>
                                 </div>
                             )}
                             {selectedLog.changes.after && (
                                 <div className="bg-green-50 dark:bg-green-900/10 p-3 rounded-lg border border-green-100 dark:border-green-900/30">
                                     <span className="text-xs font-bold text-green-600 mb-2 block">NUEVO</span>
                                     <pre className="text-xs font-mono whitespace-pre-wrap text-green-800 dark:text-green-300">
                                         {JSON.stringify(selectedLog.changes.after, null, 2)}
                                     </pre>
                                 </div>
                             )}
                        </div>
                    </div>
                )}
                
                <div className="mt-8 flex justify-end">
                    <Button onClick={() => setSelectedLog(null)}>Cerrar</Button>
                </div>
             </div>
          </Card>
        </div>
      )}
    </div>
  );
};