import React, { useState, useEffect } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Invoice, InvoiceItem, IpsConfig } from '../types';
import { 
  Plus, 
  Search, 
  Trash2, 
  Save, 
  Printer, 
  FileText, 
  CheckCircle2, 
  AlertTriangle, 
  Download, 
  Loader2, 
  X,
  FileJson,
  Building2,
  Calendar,
  CreditCard,
  User,
  Stethoscope
} from 'lucide-react';

interface BillingProps {
    ipsConfig?: IpsConfig;
}

export const Billing: React.FC<BillingProps> = ({ ipsConfig }) => {
  const [activeTab, setActiveTab] = useState<'new' | 'list'>('new');

  // --- ESTADOS DE FACTURACIÓN ---
  const [isGenerating, setIsGenerating] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [generatedInvoice, setGeneratedInvoice] = useState<Invoice | null>(null);
  const [invoiceNumberSeq, setInvoiceNumberSeq] = useState(10025);

  const [invoiceForm, setInvoiceForm] = useState({
    number: `FEV-${invoiceNumberSeq}`,
    date: new Date().toISOString().split('T')[0],
    dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    entity: '',
    paymentMethod: 'Contado',
    docNumber: '',
    patientName: '',
    eps: '',
    regimen: ''
  });

  const [serviceForm, setServiceForm] = useState({
    service: '',
    quantity: 1,
    unitValue: 0
  });

  const [invoiceItems, setInvoiceItems] = useState<InvoiceItem[]>([]);
  const [totals, setTotals] = useState({
    subtotal: 0,
    copay: 0,
    total: 0
  });

  // --- ESTADOS DE CONSULTA ---
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  // Actualizar consecutivo
  useEffect(() => {
    setInvoiceForm(prev => ({ ...prev, number: `FEV-${invoiceNumberSeq}` }));
  }, [invoiceNumberSeq]);

  // Recalcular totales
  useEffect(() => {
    const subtotal = invoiceItems.reduce((acc, item) => acc + item.total, 0);
    const total = subtotal - totals.copay;
    setTotals(prev => ({ ...prev, subtotal, total: total > 0 ? total : 0 }));
  }, [invoiceItems, totals.copay]);

  // Buscar Paciente (Simulado)
  const handleSearchPatient = () => {
    if (!invoiceForm.docNumber) return;
    setInvoiceForm(prev => ({
      ...prev,
      patientName: 'ALEJANDRO PÉREZ',
      eps: 'EPS SANITAS',
      regimen: 'Contributivo',
      entity: 'EPS SANITAS' // Auto-select entity based on patient
    }));
  };

  // Agregar Item
  const handleAddItem = () => {
    if (!serviceForm.service || serviceForm.unitValue <= 0) return;
    
    const newItem: InvoiceItem = {
      id: Date.now().toString(),
      code: 'CUP' + Math.floor(Math.random() * 9000 + 1000),
      description: serviceForm.service,
      quantity: serviceForm.quantity,
      unitValue: serviceForm.unitValue,
      total: serviceForm.quantity * serviceForm.unitValue
    };

    setInvoiceItems([...invoiceItems, newItem]);
    setServiceForm({ service: '', quantity: 1, unitValue: 0 });
  };

  // Eliminar Item
  const handleRemoveItem = (id: string) => {
    setInvoiceItems(invoiceItems.filter(i => i.id !== id));
  };

  // GENERAR FACTURA
  const handleGenerateInvoice = () => {
    if (!invoiceForm.patientName) {
      alert("Por favor seleccione un paciente válido.");
      return;
    }
    if (invoiceItems.length === 0) {
      alert("Debe agregar al menos un servicio.");
      return;
    }

    setIsGenerating(true);

    // Simulación de proceso async (Validación DIAN, Generación RIPS JSON)
    setTimeout(() => {
      const newInvoice: Invoice = {
        id: Date.now().toString(),
        number: invoiceForm.number,
        date: invoiceForm.date,
        dueDate: invoiceForm.dueDate,
        patientName: invoiceForm.patientName,
        patientDoc: invoiceForm.docNumber,
        entityName: invoiceForm.entity,
        items: [...invoiceItems],
        subtotal: totals.subtotal,
        copay: totals.copay,
        total: totals.total,
        status: 'Emitida'
      };

      setInvoices([newInvoice, ...invoices]);
      setGeneratedInvoice(newInvoice);
      setInvoiceNumberSeq(prev => prev + 1);
      setIsGenerating(false);
      setShowSuccessModal(true);
    }, 2000);
  };

  const resetForm = () => {
    setInvoiceItems([]);
    setTotals({ subtotal: 0, copay: 0, total: 0 });
    setInvoiceForm(prev => ({
      ...prev,
      docNumber: '',
      patientName: '',
      eps: '',
      regimen: '',
      entity: ''
    }));
    setShowSuccessModal(false);
  };

  const handlePrint = (invoice: Invoice) => {
      // In a real scenario, this would open a formatted print window
      const printContent = `
          <html>
          <head>
            <title>Factura ${invoice.number}</title>
            <style>
                body { font-family: Arial, sans-serif; padding: 20px; }
                .header { text-align: center; margin-bottom: 30px; }
                .header h1 { margin: 0; }
                .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 20px; }
                table { width: 100%; border-collapse: collapse; margin-top: 20px; }
                th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
                th { background-color: #f2f2f2; }
                .totals { float: right; width: 300px; margin-top: 20px; }
                .totals div { display: flex; justify-content: space-between; padding: 5px 0; }
                .footer { margin-top: 50px; font-size: 10px; text-align: center; color: #666; }
            </style>
          </head>
          <body>
            <div class="header">
                ${ipsConfig?.logoUrl ? `<img src="${ipsConfig.logoUrl}" style="height:60px;" />` : ''}
                <h1>${ipsConfig?.name || 'IPS DEMO'}</h1>
                <p>NIT: ${ipsConfig?.nit}</p>
                <p>${ipsConfig?.address} - ${ipsConfig?.city}</p>
                <h2>FACTURA DE VENTA: ${invoice.number}</h2>
            </div>
            
            <div class="info-grid">
                <div><strong>Paciente:</strong> ${invoice.patientName}</div>
                <div><strong>Identificación:</strong> ${invoice.patientDoc}</div>
                <div><strong>Entidad:</strong> ${invoice.entityName}</div>
                <div><strong>Fecha:</strong> ${invoice.date}</div>
            </div>

            <table>
                <thead>
                    <tr>
                        <th>Cód</th>
                        <th>Descripción</th>
                        <th>Cant</th>
                        <th>Vr. Unit</th>
                        <th>Total</th>
                    </tr>
                </thead>
                <tbody>
                    ${invoice.items.map(item => `
                        <tr>
                            <td>${item.code}</td>
                            <td>${item.description}</td>
                            <td>${item.quantity}</td>
                            <td>$${item.unitValue.toLocaleString()}</td>
                            <td>$${item.total.toLocaleString()}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>

            <div class="totals">
                <div><span>Subtotal:</span> <span>$${invoice.subtotal.toLocaleString()}</span></div>
                <div><span>Copago:</span> <span>$${invoice.copay.toLocaleString()}</span></div>
                <div style="font-weight:bold; border-top:1px solid #000"><span>TOTAL:</span> <span>$${invoice.total.toLocaleString()}</span></div>
            </div>

            <div class="footer">
                <p>Esta factura de venta se asimila en todos sus efectos a una letra de cambio según Art. 774 del C.Co.</p>
                <p>Generado por TuSalu App</p>
            </div>
          </body>
          </html>
      `;
      
      const printWindow = window.open('', '', 'width=800,height=600');
      if (printWindow) {
          printWindow.document.write(printContent);
          printWindow.document.close();
          printWindow.print();
      }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 h-full flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center bg-white p-4 rounded-t-lg border-b border-border shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-tusalu-blue">Módulo de Facturación Electrónica</h2>
          <p className="text-sm text-gray-500">Gestión de Facturas de Venta (FEV) y RIPS.</p>
        </div>
        <div className="flex gap-2">
           <Button variant={activeTab === 'new' ? 'primary' : 'ghost'} onClick={() => setActiveTab('new')} className="gap-2">
             <Plus className="w-4 h-4" /> Nueva Factura
           </Button>
           <Button variant={activeTab === 'list' ? 'primary' : 'ghost'} onClick={() => setActiveTab('list')} className="gap-2">
             <FileText className="w-4 h-4" /> Consultar Facturas
           </Button>
        </div>
      </div>

      {activeTab === 'new' ? (
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Panel Izquierdo: Datos Factura */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="p-4 border-t-4 border-t-tusalu-blue">
               <h3 className="font-bold text-gray-700 mb-4 flex items-center gap-2">
                 <User className="w-5 h-5 text-tusalu-blue" /> Datos del Paciente y Entidad
               </h3>
               <div className="grid md:grid-cols-2 gap-4">
                 <div className="space-y-1">
                   <label className="text-xs font-medium text-gray-600">Documento Paciente</label>
                   <div className="flex gap-2">
                     <input 
                       type="text" 
                       className="flex-1 rounded border border-gray-300 px-2 py-1.5 text-sm"
                       placeholder="Cédula..."
                       value={invoiceForm.docNumber}
                       onChange={e => setInvoiceForm({...invoiceForm, docNumber: e.target.value})}
                     />
                     <Button size="sm" onClick={handleSearchPatient} className="bg-tusalu-blue"><Search className="w-4 h-4" /></Button>
                   </div>
                 </div>
                 <div className="space-y-1">
                   <label className="text-xs font-medium text-gray-600">Nombre Paciente</label>
                   <input 
                     type="text" 
                     className="w-full rounded border border-gray-300 px-2 py-1.5 text-sm bg-gray-50 font-medium"
                     readOnly
                     value={invoiceForm.patientName}
                   />
                 </div>
                 <div className="space-y-1">
                   <label className="text-xs font-medium text-gray-600">Entidad Responsable</label>
                   <div className="relative">
                      <Building2 className="absolute left-2 top-2 h-4 w-4 text-gray-400" />
                      <select 
                        className="w-full rounded border border-gray-300 pl-8 pr-2 py-1.5 text-sm"
                        value={invoiceForm.entity}
                        onChange={e => setInvoiceForm({...invoiceForm, entity: e.target.value})}
                      >
                        <option value="">Seleccione Entidad...</option>
                        <option value="EPS SANITAS">EPS SANITAS</option>
                        <option value="NUEVA EPS">NUEVA EPS</option>
                        <option value="PARTICULAR">PARTICULAR</option>
                      </select>
                   </div>
                 </div>
                 <div className="space-y-1">
                   <label className="text-xs font-medium text-gray-600">Forma de Pago</label>
                   <select 
                      className="w-full rounded border border-gray-300 px-2 py-1.5 text-sm"
                      value={invoiceForm.paymentMethod}
                      onChange={e => setInvoiceForm({...invoiceForm, paymentMethod: e.target.value})}
                   >
                     <option>Contado</option>
                     <option>Crédito 30 días</option>
                     <option>Crédito 60 días</option>
                   </select>
                 </div>
               </div>
            </Card>

            <Card className="p-4">
               <h3 className="font-bold text-gray-700 mb-4 flex items-center gap-2">
                 <Stethoscope className="w-5 h-5 text-tusalu-blue" /> Detalle de Servicios
               </h3>
               
               {/* Formulario Agregar Item */}
               <div className="flex flex-col md:flex-row gap-3 mb-4 bg-gray-50 p-3 rounded-lg border border-gray-200">
                  <input 
                    type="text" 
                    className="flex-[2] rounded border border-gray-300 px-3 py-2 text-sm"
                    placeholder="Descripción del servicio o código CUPS"
                    value={serviceForm.service}
                    onChange={e => setServiceForm({...serviceForm, service: e.target.value})}
                  />
                  <input 
                    type="number" 
                    className="w-24 rounded border border-gray-300 px-3 py-2 text-sm"
                    placeholder="Cant."
                    min="1"
                    value={serviceForm.quantity}
                    onChange={e => setServiceForm({...serviceForm, quantity: parseInt(e.target.value)})}
                  />
                  <input 
                    type="number" 
                    className="w-32 rounded border border-gray-300 px-3 py-2 text-sm"
                    placeholder="Valor Unit."
                    min="0"
                    value={serviceForm.unitValue}
                    onChange={e => setServiceForm({...serviceForm, unitValue: parseInt(e.target.value)})}
                  />
                  <Button onClick={handleAddItem} className="bg-green-600 hover:bg-green-700 text-white">
                    <Plus className="w-4 h-4" /> Agregar
                  </Button>
               </div>

               {/* Tabla de Items */}
               <div className="overflow-x-auto rounded-lg border border-gray-200">
                 <table className="w-full text-sm text-left">
                   <thead className="bg-gray-100 text-gray-600 font-medium">
                     <tr>
                       <th className="px-4 py-2">Código</th>
                       <th className="px-4 py-2">Descripción</th>
                       <th className="px-4 py-2 text-center">Cant.</th>
                       <th className="px-4 py-2 text-right">Unitario</th>
                       <th className="px-4 py-2 text-right">Total</th>
                       <th className="px-4 py-2 text-center"></th>
                     </tr>
                   </thead>
                   <tbody className="divide-y divide-gray-100">
                     {invoiceItems.length === 0 ? (
                       <tr>
                         <td colSpan={6} className="px-4 py-8 text-center text-gray-400">
                           No hay servicios agregados a la factura.
                         </td>
                       </tr>
                     ) : (
                       invoiceItems.map((item) => (
                         <tr key={item.id} className="hover:bg-gray-50">
                           <td className="px-4 py-2 font-mono text-xs text-gray-500">{item.code}</td>
                           <td className="px-4 py-2">{item.description}</td>
                           <td className="px-4 py-2 text-center">{item.quantity}</td>
                           <td className="px-4 py-2 text-right">${item.unitValue.toLocaleString()}</td>
                           <td className="px-4 py-2 text-right font-medium">${item.total.toLocaleString()}</td>
                           <td className="px-4 py-2 text-center">
                             <button onClick={() => handleRemoveItem(item.id)} className="text-red-500 hover:text-red-700">
                               <Trash2 className="w-4 h-4" />
                             </button>
                           </td>
                         </tr>
                       ))
                     )}
                   </tbody>
                 </table>
               </div>
            </Card>
          </div>

          {/* Panel Derecho: Resumen y Totales */}
          <div className="space-y-6">
            <Card className="p-4 bg-gray-50 border border-gray-200">
              <h3 className="font-bold text-gray-800 mb-4 border-b pb-2">Resumen de Factura</h3>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 font-medium">No. Factura</span>
                  <span className="font-mono font-bold text-lg text-tusalu-blue">{invoiceForm.number}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-600">Fecha Emisión</span>
                  <span>{invoiceForm.date}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-600">Fecha Vencimiento</span>
                  <span>{invoiceForm.dueDate}</span>
                </div>
              </div>

              <div className="border-t border-gray-300 my-4 pt-4 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-medium">${totals.subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                   <span className="text-gray-600">Copago / C. Moderadora</span>
                   <input 
                     type="number" 
                     className="w-28 text-right rounded border border-gray-300 px-2 py-1 text-sm"
                     value={totals.copay}
                     onChange={e => setTotals({...totals, copay: Number(e.target.value)})}
                   />
                </div>
                <div className="flex justify-between items-center pt-2 border-t border-gray-300">
                  <span className="text-lg font-bold text-gray-800">TOTAL A PAGAR</span>
                  <span className="text-xl font-bold text-green-600">${totals.total.toLocaleString()}</span>
                </div>
              </div>

              <div className="mt-6">
                <Button 
                    onClick={handleGenerateInvoice} 
                    disabled={isGenerating}
                    className="w-full bg-tusalu-blue hover:bg-tusalu-blue-dark text-white font-bold py-3 shadow-lg"
                >
                  {isGenerating ? (
                    <span className="flex items-center gap-2"><Loader2 className="w-5 h-5 animate-spin" /> Procesando...</span>
                  ) : (
                    <span className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5" /> Generar Factura (FEV y RIPS)</span>
                  )}
                </Button>
                <p className="text-xs text-center text-gray-500 mt-2">
                  Al generar, se emitirá a la DIAN y se creará el JSON de RIPS.
                </p>
              </div>
            </Card>
          </div>
        </div>
      ) : (
        /* VISTA LISTA FACTURAS */
        <Card className="flex-1 flex flex-col overflow-hidden">
           <div className="p-4 border-b flex gap-4 bg-gray-50">
             <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Buscar por número, paciente o entidad..." 
                  className="w-full pl-9 rounded border border-gray-300 px-3 py-2 text-sm"
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                />
             </div>
           </div>
           <div className="flex-1 overflow-auto">
             <table className="w-full text-sm text-left">
               <thead className="bg-gray-100 font-medium text-gray-600">
                 <tr>
                   <th className="px-4 py-3">Número</th>
                   <th className="px-4 py-3">Fecha</th>
                   <th className="px-4 py-3">Paciente</th>
                   <th className="px-4 py-3">Entidad</th>
                   <th className="px-4 py-3 text-right">Total</th>
                   <th className="px-4 py-3 text-center">Estado</th>
                   <th className="px-4 py-3 text-center">Acciones</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-gray-100">
                 {invoices.filter(i => 
                    i.number.includes(searchTerm) || 
                    i.patientName.toLowerCase().includes(searchTerm.toLowerCase())
                 ).map(inv => (
                   <tr key={inv.id} className="hover:bg-gray-50">
                     <td className="px-4 py-3 font-mono font-medium text-tusalu-blue">{inv.number}</td>
                     <td className="px-4 py-3">{inv.date}</td>
                     <td className="px-4 py-3">{inv.patientName}</td>
                     <td className="px-4 py-3">{inv.entityName}</td>
                     <td className="px-4 py-3 text-right font-medium">${inv.total.toLocaleString()}</td>
                     <td className="px-4 py-3 text-center">
                       <span className="inline-flex px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-700 border border-green-200">
                         {inv.status}
                       </span>
                     </td>
                     <td className="px-4 py-3 text-center">
                       <Button onClick={() => handlePrint(inv)} variant="ghost" size="icon" className="text-gray-500 hover:text-tusalu-blue" title="Imprimir / PDF">
                         <Printer className="w-4 h-4" />
                       </Button>
                     </td>
                   </tr>
                 ))}
                 {invoices.length === 0 && (
                   <tr>
                     <td colSpan={7} className="px-4 py-12 text-center text-gray-400">
                       No hay facturas en el historial.
                     </td>
                   </tr>
                 )}
               </tbody>
             </table>
           </div>
        </Card>
      )}

      {/* MODAL ÉXITO */}
      {showSuccessModal && generatedInvoice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-lg shadow-2xl w-full max-w-md p-6 text-center">
             <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
               <CheckCircle2 className="w-8 h-8" />
             </div>
             <h3 className="text-xl font-bold text-gray-800">¡Factura Generada!</h3>
             <p className="text-gray-500 mt-2">
               La factura <span className="font-mono font-bold text-gray-700">{generatedInvoice.number}</span> ha sido creada correctamente.
             </p>
             
             <div className="bg-gray-50 rounded-lg p-4 mt-6 space-y-3 text-left">
               <div className="flex items-center justify-between">
                 <div className="flex items-center gap-2">
                   <FileText className="w-4 h-4 text-blue-500" />
                   <span className="text-sm font-medium">Factura Electrónica (XML)</span>
                 </div>
                 <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded">Firmado</span>
               </div>
               <div className="flex items-center justify-between">
                 <div className="flex items-center gap-2">
                   <FileJson className="w-4 h-4 text-orange-500" />
                   <span className="text-sm font-medium">RIPS de Salud (JSON)</span>
                 </div>
                 <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded">Validado</span>
               </div>
             </div>

             <div className="grid grid-cols-2 gap-3 mt-6">
                <Button variant="outline" className="gap-2" onClick={() => handlePrint(generatedInvoice)}>
                  <Printer className="w-4 h-4" /> Imprimir / PDF
                </Button>
                <Button variant="outline" className="gap-2">
                  <Download className="w-4 h-4" /> Descargar JSON
                </Button>
                <Button className="col-span-2 bg-tusalu-blue hover:bg-tusalu-blue-dark text-white gap-2" onClick={resetForm}>
                  <Plus className="w-4 h-4" /> Nueva Factura
                </Button>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};