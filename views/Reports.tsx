import React, { useState } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { IpsConfig } from '../types';
import { 
  FileBarChart, 
  Users, 
  Activity, 
  DollarSign, 
  Calendar, 
  Search,
  FileSpreadsheet,
  FileText
} from 'lucide-react';

type ReportCategory = 'patients' | 'clinical' | 'financial';
type ReportType = 
  | 'poblacion_atendida' 
  | 'pacientes_nuevos' 
  | 'distribucion_demografica'
  | 'productividad_profesional'
  | 'servicios_prestados'
  | 'morbilidad'
  | 'ventas_entidad'
  | 'cuentas_cobrar'
  | 'rips_generados'
  | 'recaudo_periodo';

interface ReportDefinition {
  id: ReportType;
  title: string;
  description: string;
  category: ReportCategory;
}

interface ReportsProps {
    ipsConfig?: IpsConfig;
}

const REPORT_DEFINITIONS: ReportDefinition[] = [
  // Gestión de Pacientes
  { id: 'poblacion_atendida', title: 'Población Atendida', description: 'Listado de pacientes con atenciones en el periodo.', category: 'patients' },
  { id: 'pacientes_nuevos', title: 'Pacientes Nuevos', description: 'Pacientes registrados por primera vez en el rango de fechas.', category: 'patients' },
  { id: 'distribucion_demografica', title: 'Distribución Demográfica', description: 'Estadísticas por edad, sexo y ubicación.', category: 'patients' },
  
  // Gestión Clínica
  { id: 'productividad_profesional', title: 'Productividad Profesional', description: 'Atenciones realizadas por cada profesional.', category: 'clinical' },
  { id: 'servicios_prestados', title: 'Servicios Prestados', description: 'Consolidado de procedimientos y consultas (CUPS).', category: 'clinical' },
  { id: 'morbilidad', title: 'Morbilidad (CIE-10)', description: 'Frecuencia de diagnósticos atendidos.', category: 'clinical' },

  // Financieros
  { id: 'ventas_entidad', title: 'Ventas por Entidad', description: 'Facturación agrupada por EPS o entidad responsable.', category: 'financial' },
  { id: 'cuentas_cobrar', title: 'Cuentas por Cobrar', description: 'Facturas pendientes de pago y vencimientos.', category: 'financial' },
  { id: 'rips_generados', title: 'Control de RIPS', description: 'Estado de generación de RIPS por factura.', category: 'financial' },
  { id: 'recaudo_periodo', title: 'Recaudo del Periodo', description: 'Ingresos por concepto de cuotas moderadoras y copagos.', category: 'financial' },
];

const generateMockData = (reportId: ReportType) => {
    // Generar datos simulados según el reporte
    if (reportId === 'ventas_entidad') {
        return {
            columns: ['Entidad', 'Facturas', 'Valor Bruto', 'Copagos', 'Neto'],
            data: [
                { 'Entidad': 'EPS SANITAS', 'Facturas': 120, 'Valor Bruto': '$15,000,000', 'Copagos': '$1,200,000', 'Neto': '$13,800,000' },
                { 'Entidad': 'NUEVA EPS', 'Facturas': 85, 'Valor Bruto': '$10,500,000', 'Copagos': '$900,000', 'Neto': '$9,600,000' },
                { 'Entidad': 'PARTICULAR', 'Facturas': 40, 'Valor Bruto': '$2,000,000', 'Copagos': '$0', 'Neto': '$2,000,000' },
            ]
        };
    }
    if (reportId === 'productividad_profesional') {
         return {
            columns: ['Profesional', 'Especialidad', 'Consultas', 'Procedimientos', 'Total'],
            data: [
                { 'Profesional': 'Dr. Carlos Ruiz', 'Especialidad': 'Medicina General', 'Consultas': 150, 'Procedimientos': 10, 'Total': 160 },
                { 'Profesional': 'Dra. Ana Gomez', 'Especialidad': 'Pediatría', 'Consultas': 120, 'Procedimientos': 5, 'Total': 125 },
            ]
        };
    }
  // Default data structure
  return { 
      columns: ['Fecha', 'Descripción', 'Valor', 'Estado'], 
      data: [
          { 'Fecha': '2023-10-01', 'Descripción': 'Dato Simulado 1', 'Valor': 100, 'Estado': 'Activo' },
          { 'Fecha': '2023-10-02', 'Descripción': 'Dato Simulado 2', 'Valor': 200, 'Estado': 'Activo' },
          { 'Fecha': '2023-10-03', 'Descripción': 'Dato Simulado 3', 'Valor': 150, 'Estado': 'Inactivo' },
      ] 
  };
};

export const Reports: React.FC<ReportsProps> = ({ ipsConfig }) => {
  const [selectedCategory, setSelectedCategory] = useState<ReportCategory>('patients');
  const [selectedReport, setSelectedReport] = useState<ReportType>('poblacion_atendida');
  const [filters, setFilters] = useState({
    startDate: new Date().toISOString().split('T')[0],
    endDate: new Date().toISOString().split('T')[0],
  });
  const [reportData, setReportData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = () => {
    setIsLoading(true);
    // Simular llamada al backend
    setTimeout(() => {
      setReportData(generateMockData(selectedReport));
      setIsLoading(false);
    }, 800);
  };

  const handleExportExcel = () => {
    if (!reportData) return;
    
    // Crear contenido CSV
    const headers = reportData.columns.join(',');
    const rows = reportData.data.map((row: any) => 
        reportData.columns.map((col: string) => JSON.stringify(row[col])).join(',')
    ).join('\n');
    
    const csvContent = "data:text/csv;charset=utf-8," + encodeURIComponent(`${headers}\n${rows}`);
    
    // Crear link de descarga
    const link = document.createElement("a");
    link.setAttribute("href", csvContent);
    link.setAttribute("download", `${selectedReport}_${new Date().toISOString()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePrintPDF = () => {
      window.print();
  };

  const categories = [
    { id: 'patients', label: 'Gestión de Pacientes', icon: Users },
    { id: 'clinical', label: 'Gestión Clínica', icon: Activity },
    { id: 'financial', label: 'Financiero', icon: DollarSign },
  ];

  const currentReports = REPORT_DEFINITIONS.filter(r => r.category === selectedCategory);

  return (
    <div className="flex flex-col h-full space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 print:bg-white print:p-0">
      <div className="print:hidden">
        <h2 className="text-3xl font-bold tracking-tight">Reportes y Estadísticas</h2>
        <p className="text-muted-foreground mt-1">Generación de informes administrativos, asistenciales y financieros.</p>
      </div>

      <div className="grid lg:grid-cols-4 gap-6 h-full min-h-[500px] print:block">
        {/* Barra Lateral de Categorías y Reportes (Oculta en impresión) */}
        <div className="lg:col-span-1 space-y-6 print:hidden">
          <div className="flex flex-col gap-2">
            {categories.map((cat) => (
              <Button
                key={cat.id}
                variant={selectedCategory === cat.id ? 'primary' : 'ghost'}
                onClick={() => {
                   setSelectedCategory(cat.id as ReportCategory);
                   const firstReport = REPORT_DEFINITIONS.find(r => r.category === cat.id);
                   if(firstReport) setSelectedReport(firstReport.id);
                   setReportData(null);
                }}
                className={`justify-start gap-3 ${selectedCategory === cat.id ? 'bg-tusalu-blue hover:bg-tusalu-blue-dark' : ''}`}
              >
                <cat.icon className="w-4 h-4" />
                {cat.label}
              </Button>
            ))}
          </div>

          <Card className="p-2 bg-muted/30">
            <div className="space-y-1">
              {currentReports.map(rep => (
                <button
                  key={rep.id}
                  onClick={() => { setSelectedReport(rep.id); setReportData(null); }}
                  className={`w-full text-left px-3 py-2 text-sm rounded-md transition-colors ${
                    selectedReport === rep.id 
                      ? 'bg-background shadow-sm font-medium text-tusalu-blue border border-border' 
                      : 'text-muted-foreground hover:bg-background/50 hover:text-foreground'
                  }`}
                >
                  {rep.title}
                </button>
              ))}
            </div>
          </Card>
        </div>

        {/* Área Principal de Contenido */}
        <div className="lg:col-span-3 space-y-6 print:w-full">
          {/* Filtros (Oculto en impresión) */}
          <Card className="p-4 print:hidden">
            <div className="flex flex-col md:flex-row gap-4 items-end">
              <div className="flex-1 space-y-2">
                <label className="text-sm font-medium flex items-center gap-2">
                    <Calendar className="w-4 h-4" /> Fecha Inicio
                </label>
                <input 
                  type="date" 
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  value={filters.startDate}
                  onChange={e => setFilters({...filters, startDate: e.target.value})}
                />
              </div>
              <div className="flex-1 space-y-2">
                <label className="text-sm font-medium flex items-center gap-2">
                    <Calendar className="w-4 h-4" /> Fecha Fin
                </label>
                <input 
                  type="date" 
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  value={filters.endDate}
                  onChange={e => setFilters({...filters, endDate: e.target.value})}
                />
              </div>
              
              <Button onClick={handleGenerate} className="bg-tusalu-blue hover:bg-tusalu-blue-dark gap-2">
                <Search className="w-4 h-4" />
                Generar
              </Button>
            </div>
          </Card>

          {/* Resultados */}
          <Card className="min-h-[400px] flex flex-col print:border-none print:shadow-none">
             
             {/* Header de impresión */}
             {ipsConfig && (
                 <div className="hidden print:block mb-8 text-center border-b pb-4">
                     <h1 className="text-2xl font-bold uppercase">{ipsConfig.name}</h1>
                     <p className="text-sm">NIT: {ipsConfig.nit}</p>
                     <p className="text-sm">{ipsConfig.address} - {ipsConfig.city}</p>
                     <h2 className="text-xl font-bold mt-4">
                         {REPORT_DEFINITIONS.find(r => r.id === selectedReport)?.title}
                     </h2>
                     <p className="text-xs">
                         Generado el: {new Date().toLocaleString()}
                     </p>
                 </div>
             )}

             <div className="p-4 border-b border-border flex justify-between items-center bg-muted/10 print:hidden">
                <div>
                    <h3 className="font-semibold text-lg">
                        {REPORT_DEFINITIONS.find(r => r.id === selectedReport)?.title}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                        {REPORT_DEFINITIONS.find(r => r.id === selectedReport)?.description}
                    </p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={handlePrintPDF} disabled={!reportData || reportData.data.length === 0} className="gap-2">
                        <FileText className="w-4 h-4 text-red-500" /> PDF
                    </Button>
                    <Button variant="outline" size="sm" onClick={handleExportExcel} disabled={!reportData || reportData.data.length === 0} className="gap-2">
                        <FileSpreadsheet className="w-4 h-4 text-green-600" /> Excel
                    </Button>
                </div>
             </div>

             <div className="flex-1 p-4 overflow-auto">
                {isLoading ? (
                    <div className="h-full flex flex-col items-center justify-center text-muted-foreground animate-pulse">
                        <FileBarChart className="w-12 h-12 mb-4 opacity-20" />
                        <p>Generando reporte...</p>
                    </div>
                ) : reportData ? (
                    reportData.data.length > 0 ? (
                        <div className="border rounded-md overflow-hidden print:border-black">
                            <table className="w-full text-sm">
                                <thead className="bg-tusalu-blue text-white print:bg-gray-200 print:text-black">
                                    <tr>
                                        {reportData.columns.map((col: string, idx: number) => (
                                            <th key={idx} className="px-4 py-3 text-left font-medium whitespace-nowrap">{col}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-border print:divide-black">
                                    {reportData.data.map((row: any, rIdx: number) => (
                                        <tr key={rIdx} className="hover:bg-muted/20">
                                            {reportData.columns.map((col: string, cIdx: number) => (
                                                <td key={cIdx} className="px-4 py-3 whitespace-nowrap">{row[col]}</td>
                                            ))}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            <div className="p-3 bg-muted/20 border-t border-border text-xs text-muted-foreground text-right print:hidden">
                                Total Registros: {reportData.data.length}
                            </div>
                        </div>
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center text-muted-foreground">
                            <p>No se encontraron datos para los criterios seleccionados.</p>
                        </div>
                    )
                ) : (
                    <div className="h-full flex flex-col items-center justify-center text-muted-foreground">
                        <FileBarChart className="w-16 h-16 mb-4 opacity-10" />
                        <p>Seleccione los filtros y haga clic en Generar para ver los resultados.</p>
                    </div>
                )}
             </div>
          </Card>
        </div>
      </div>
    </div>
  );
};