import React, { useState } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { 
  FileCode, 
  FileJson, 
  FileText, 
  Search, 
  CheckCircle2, 
  AlertTriangle,
  Download,
  Loader2,
  Calendar,
  Building2,
  RefreshCw
} from 'lucide-react';

export const Rips: React.FC = () => {
  const [invoices, setInvoices] = useState<any[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedFiles, setGeneratedFiles] = useState<any[] | null>(null);
  
  const handleSelect = (id: string) => {
    setInvoices(invoices.map(inv => 
      inv.id === id ? { ...inv, selected: !inv.selected } : inv
    ));
  };

  const handleGenerate = () => {
    const selectedCount = invoices.filter(i => i.selected).length;
    if (selectedCount === 0) {
      alert("Seleccione al menos una factura.");
      return;
    }

    setIsGenerating(true);
    setGeneratedFiles(null);

    // Simular proceso de generación (vacío)
    setTimeout(() => {
      setIsGenerating(false);
      setGeneratedFiles([]);
    }, 1000);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Generación de RIPS</h2>
          <p className="text-muted-foreground mt-1">Generación de archivos planos, JSON y XML para validación y envío.</p>
        </div>
        <Button variant="outline" onClick={() => { setInvoices([]); setGeneratedFiles(null); }} className="gap-2">
            <RefreshCw className="w-4 h-4" /> Reiniciar
        </Button>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Panel de Selección */}
        <div className="lg:col-span-2 space-y-6">
            <Card className="p-4 bg-muted/20">
                <div className="flex flex-col md:flex-row gap-4 items-end">
                    <div className="flex-1 space-y-2">
                        <label className="text-sm font-medium">Entidad</label>
                        <div className="relative">
                            <Building2 className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                            <select className="w-full pl-9 rounded-md border border-input bg-background px-3 py-2 text-sm">
                                <option>Todas las Entidades</option>
                            </select>
                        </div>
                    </div>
                    <div className="flex-1 space-y-2">
                        <label className="text-sm font-medium">Rango de Fechas</label>
                        <div className="relative">
                            <Calendar className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                            <input type="date" className="w-full pl-9 rounded-md border border-input bg-background px-3 py-2 text-sm" />
                        </div>
                    </div>
                    <Button variant="secondary" className="gap-2">
                        <Search className="w-4 h-4" /> Filtrar
                    </Button>
                </div>
            </Card>

            <Card title="Facturas Disponibles" className="overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="bg-muted/50 text-muted-foreground font-medium border-b border-border">
                            <tr>
                                <th className="px-4 py-3 w-10 text-center">
                                    <input type="checkbox" className="rounded border-input" 
                                        onChange={(e) => setInvoices(invoices.map(i => ({...i, selected: e.target.checked})))}
                                    />
                                </th>
                                <th className="px-4 py-3 text-left">No. Factura</th>
                                <th className="px-4 py-3 text-left">Fecha</th>
                                <th className="px-4 py-3 text-left">Entidad</th>
                                <th className="px-4 py-3 text-right">Valor</th>
                                <th className="px-4 py-3 text-center">Estado RIPS</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {invoices.map((inv) => (
                                <tr key={inv.id} className={`hover:bg-muted/10 transition-colors ${inv.selected ? 'bg-blue-50/50 dark:bg-blue-900/10' : ''}`}>
                                    <td className="px-4 py-3 text-center">
                                        <input 
                                            type="checkbox" 
                                            checked={inv.selected} 
                                            onChange={() => handleSelect(inv.id)}
                                            className="rounded border-input"
                                        />
                                    </td>
                                    <td className="px-4 py-3 font-medium">{inv.number}</td>
                                    <td className="px-4 py-3 text-muted-foreground">{inv.date}</td>
                                    <td className="px-4 py-3">{inv.entity}</td>
                                    <td className="px-4 py-3 text-right">${inv.total.toLocaleString()}</td>
                                    <td className="px-4 py-3 text-center">
                                        <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400">
                                            Pendiente
                                        </span>
                                    </td>
                                </tr>
                            ))}
                            {invoices.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="px-4 py-8 text-center text-muted-foreground">
                                        No hay facturas pendientes.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
                <div className="p-4 border-t border-border bg-muted/10 flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">
                        {invoices.filter(i => i.selected).length} facturas seleccionadas
                    </span>
                    <Button onClick={handleGenerate} disabled={isGenerating || invoices.filter(i => i.selected).length === 0} className="bg-tusalu-blue hover:bg-tusalu-blue-dark gap-2">
                        {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <FileCode className="w-4 h-4" />}
                        {isGenerating ? 'Procesando...' : 'Generar Archivos'}
                    </Button>
                </div>
            </Card>
        </div>

        {/* Panel de Resultados */}
        <div className="space-y-6">
            <Card title="Estado de Validación" className="p-4">
                {generatedFiles ? (
                    <div className="space-y-4">
                        <div className="flex items-start gap-3 p-3 rounded-lg bg-green-50 text-green-700 border border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-900/50">
                            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                            <div>
                                <h4 className="font-semibold text-sm">Validación Completada</h4>
                                <p className="text-xs mt-1">Proceso finalizado.</p>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="text-center py-8 text-muted-foreground">
                        <AlertTriangle className="w-10 h-10 mx-auto mb-2 opacity-20" />
                        <p className="text-sm">Seleccione facturas y genere los archivos para ver el resultado de la validación.</p>
                    </div>
                )}
            </Card>

            <Card title="Archivos Generados" className="p-0 overflow-hidden">
                {generatedFiles && generatedFiles.length > 0 ? (
                    <div className="divide-y divide-border">
                        {generatedFiles.map((file, idx) => (
                            <div key={idx} className="flex items-center justify-between p-3 hover:bg-muted/20">
                                <div className="flex items-center gap-3 overflow-hidden">
                                    <FileText className="w-8 h-8 text-gray-500 bg-gray-100 p-1.5 rounded" />
                                    <div className="min-w-0">
                                        <p className="text-sm font-medium truncate">{file.name}</p>
                                        <p className="text-xs text-muted-foreground">{file.size}</p>
                                    </div>
                                </div>
                                <Button variant="ghost" size="icon" className="shrink-0 text-tusalu-blue">
                                    <Download className="w-4 h-4" />
                                </Button>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12 px-4 text-muted-foreground bg-muted/10">
                        <p className="text-sm">No hay archivos generados.</p>
                    </div>
                )}
            </Card>
        </div>
      </div>
    </div>
  );
};