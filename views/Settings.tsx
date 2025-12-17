import React, { useState, useEffect } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { IpsConfig } from '../types';
import { 
  Building2, 
  Receipt, 
  FileJson, 
  Save, 
  CheckCircle2, 
  Lock, 
  Unlock, 
  ArrowLeft,
  Upload,
  FolderOpen,
  Eye,
  EyeOff,
  AlertTriangle,
  User
} from 'lucide-react';

interface SettingsProps {
    ipsConfig?: IpsConfig;
    onUpdateConfig?: (config: IpsConfig) => void;
}

export const Settings: React.FC<SettingsProps> = ({ ipsConfig, onUpdateConfig }) => {
  // Estado de seguridad
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Navegación interna (Tabs)
  const [activeTab, setActiveTab] = useState<'ips' | 'billing' | 'rips'>('ips');
  const [showSuccess, setShowSuccess] = useState(false);

  // 1. CONFIGURACIÓN GENERAL DE LA IPS
  const [generalConfig, setGeneralConfig] = useState<IpsConfig>({
    nit: '',
    name: '',
    address: '',
    phone: '',
    email: '',
    city: '',
    logoUrl: '',
    managerName: '',
    managerPhotoUrl: ''
  });

  // Inicializar estado con props
  useEffect(() => {
    if (ipsConfig) {
        setGeneralConfig(ipsConfig);
    }
  }, [ipsConfig]);

  // 2. CONFIGURACIÓN DE FACTURACIÓN (Local para demo)
  const [billingConfig, setBillingConfig] = useState({
    resoluciones: '',
    ambiente: 'Pruebas',
    rutaCertificado: '',
    prefijo: 'FEV',
    proximoNumero: 1,
    mensajeLegal: 'Esta factura se asimila en todos sus efectos a una letra de cambio Art. 774 del C.Co.'
  });

  // 3. CONFIGURACIÓN DE RIPS (Local para demo)
  const [ripsConfig, setRipsConfig] = useState({
    resolucionesRips: ['Resolución 2275 de 2023'], // Default
    rutaExportacion: 'C:/TuSalu/Export/RIPS',
    codigoHabilitacion: '',
    tipoIdentificacion: 'NI'
  });

  // Lista de Resoluciones RIPS Disponibles
  const availableRipsResolutions = [
    { id: 'Resolución 2275 de 2023', label: 'Resolución 2275 de 2023 (JSON - RIPS como Soporte FEV)' },
    { id: 'Resolución 1884 de 2024', label: 'Resolución 1884 de 2024 (Modifica 2275 y Anexo Técnico)' },
    { id: 'Resolución 3374 de 2000', label: 'Resolución 3374 de 2000 (TXT - Tradicional)' },
    { id: 'Resolución 4505', label: 'Resolución 4505 (PyP)' }
  ];

  // --- MANEJADORES ---

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPassword === 'Admin123') {
      setIsUnlocked(true);
      setAuthError('');
    } else {
      setAuthError('Contraseña incorrecta o usuario no autorizado.');
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Guardar configuración global
    if (onUpdateConfig) {
        onUpdateConfig(generalConfig);
    }

    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const toggleRipsResolution = (res: string) => {
    if (ripsConfig.resolucionesRips.includes(res)) {
      setRipsConfig({...ripsConfig, resolucionesRips: ripsConfig.resolucionesRips.filter(r => r !== res)});
    } else {
      setRipsConfig({...ripsConfig, resolucionesRips: [...ripsConfig.resolucionesRips, res]});
    }
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setGeneralConfig(prev => ({ ...prev, logoUrl: url }));
    }
  };

  const handleManagerPhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
        const url = URL.createObjectURL(file);
        setGeneralConfig(prev => ({ ...prev, managerPhotoUrl: url }));
    }
  };

  // --- VISTA DE BLOQUEO DE SEGURIDAD ---
  if (!isUnlocked) {
    return (
      <div className="h-full flex items-center justify-center animate-in fade-in duration-500">
        <Card className="w-full max-w-md p-8 border-t-4 border-t-tusalu-blue shadow-lg">
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 text-tusalu-blue">
              <Lock className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">Configuración Protegida</h2>
            <p className="text-sm text-gray-500 mt-2">
              Este módulo contiene información sensible de la IPS. 
              Se requiere autorización de administrador.
            </p>
          </div>
          
          <form onSubmit={handleUnlock} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Contraseña de Administrador</label>
              <div className="relative">
                <input 
                  type={showPassword ? "text" : "password"}
                  className="w-full rounded-md border border-input bg-background px-3 py-2 pr-10 text-sm focus:ring-2 focus:ring-tusalu-blue focus:outline-none"
                  placeholder="Ingrese su contraseña..."
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  autoFocus
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            
            {authError && (
              <div className="p-3 bg-red-50 text-red-600 text-xs rounded-md border border-red-100 flex items-center gap-2">
                <AlertTriangle className="w-3 h-3" /> {authError}
              </div>
            )}

            <Button type="submit" className="w-full bg-tusalu-blue hover:bg-tusalu-blue-dark text-white gap-2 h-11">
              <Unlock className="w-4 h-4" /> Desbloquear Configuración
            </Button>
            
            <p className="text-xs text-center text-gray-400 mt-4">
              (Para demo: contraseña = Admin123)
            </p>
          </form>
        </Card>
      </div>
    );
  }

  // --- VISTA PRINCIPAL (FORMULARIO) ---
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-5xl mx-auto pb-10">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-gray-200 pb-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-tusalu-blue">Configuración del Sistema</h2>
          <p className="text-muted-foreground">Parámetros generales, facturación electrónica y RIPS.</p>
        </div>
        <div className="flex gap-2">
            <Button variant="outline" onClick={() => setIsUnlocked(false)} className="gap-2">
                <Lock className="w-4 h-4" /> Bloquear
            </Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        
        {/* Menú Lateral de Pestañas */}
        <div className="lg:col-span-1 space-y-2">
            <button
                onClick={() => setActiveTab('ips')}
                className={`w-full text-left px-4 py-3 rounded-lg flex items-center gap-3 transition-colors ${
                    activeTab === 'ips' ? 'bg-tusalu-blue text-white shadow-md' : 'hover:bg-gray-100 text-gray-600'
                }`}
            >
                <Building2 className="w-5 h-5" /> Información IPS
            </button>
            <button
                onClick={() => setActiveTab('billing')}
                className={`w-full text-left px-4 py-3 rounded-lg flex items-center gap-3 transition-colors ${
                    activeTab === 'billing' ? 'bg-tusalu-blue text-white shadow-md' : 'hover:bg-gray-100 text-gray-600'
                }`}
            >
                <Receipt className="w-5 h-5" /> Facturación
            </button>
            <button
                onClick={() => setActiveTab('rips')}
                className={`w-full text-left px-4 py-3 rounded-lg flex items-center gap-3 transition-colors ${
                    activeTab === 'rips' ? 'bg-tusalu-blue text-white shadow-md' : 'hover:bg-gray-100 text-gray-600'
                }`}
            >
                <FileJson className="w-5 h-5" /> Configuración RIPS
            </button>
        </div>

        {/* Contenido del Formulario */}
        <div className="lg:col-span-3">
            <Card className="p-6 border-t-4 border-t-tusalu-blue">
                <form onSubmit={handleSave} className="space-y-6">
                    
                    {/* TAB: INFORMACIÓN IPS */}
                    {activeTab === 'ips' && (
                        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                            <h3 className="text-lg font-bold text-gray-800 border-b pb-2">Información General de la IPS</h3>
                            
                            <div className="space-y-2 border p-4 rounded-lg bg-gray-50 border-dashed border-gray-300">
                                <label className="text-xs font-bold text-gray-600 uppercase">Logo de la Institución</label>
                                <div className="flex items-center gap-4">
                                    <div className="w-20 h-20 bg-white rounded border flex items-center justify-center overflow-hidden">
                                        {generalConfig.logoUrl ? (
                                            <img src={generalConfig.logoUrl} alt="Logo IPS" className="w-full h-full object-contain" />
                                        ) : (
                                            <span className="text-xs text-gray-400">Sin Logo</span>
                                        )}
                                    </div>
                                    <div className="flex-1">
                                        <input 
                                            type="file" 
                                            accept="image/*"
                                            onChange={handleLogoUpload}
                                            className="text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                                        />
                                        <p className="text-xs text-gray-400 mt-1">Recomendado: PNG o JPG transparente, 200x200px.</p>
                                    </div>
                                </div>
                            </div>

                            {/* NUEVA SECCIÓN: CONFIGURACIÓN GERENTE */}
                            <div className="space-y-4 border p-4 rounded-lg bg-blue-50 border-blue-100">
                                <label className="text-xs font-bold text-tusalu-blue uppercase flex items-center gap-2">
                                    <User className="w-4 h-4" /> Configuración del Gerente General
                                </label>
                                <div className="flex items-start gap-4">
                                    <div className="w-24 h-24 bg-white rounded-full border-2 border-white shadow-sm flex items-center justify-center overflow-hidden shrink-0">
                                        {generalConfig.managerPhotoUrl ? (
                                            <img src={generalConfig.managerPhotoUrl} alt="Foto Gerente" className="w-full h-full object-cover" />
                                        ) : (
                                            <User className="w-8 h-8 text-gray-300" />
                                        )}
                                    </div>
                                    <div className="flex-1 space-y-3">
                                        <div className="space-y-1">
                                            <label className="text-xs font-semibold text-gray-600">Nombre del Gerente</label>
                                            <input 
                                                type="text" 
                                                className="w-full rounded border border-gray-300 p-2 text-sm" 
                                                placeholder="Ej. RAFAEL OROZCO PALMERA"
                                                value={generalConfig.managerName} 
                                                onChange={e => setGeneralConfig({...generalConfig, managerName: e.target.value})} 
                                            />
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-xs font-semibold text-gray-600">Foto de Perfil</label>
                                            <input 
                                                type="file" 
                                                accept="image/*"
                                                onChange={handleManagerPhotoUpload}
                                                className="block w-full text-xs text-gray-500 file:mr-2 file:py-1 file:px-2 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-blue-100 file:text-blue-700 hover:file:bg-blue-200"
                                            />
                                            <p className="text-[10px] text-gray-500">Se recomienda una foto cuadrada, profesional.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-gray-600 uppercase">NIT IPS</label>
                                    <input type="text" className="w-full rounded border border-gray-300 p-2 text-sm" 
                                        value={generalConfig.nit} onChange={e => setGeneralConfig({...generalConfig, nit: e.target.value})} />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-gray-600 uppercase">Nombre IPS (Razón Social)</label>
                                    <input type="text" className="w-full rounded border border-gray-300 p-2 text-sm" 
                                        value={generalConfig.name} onChange={e => setGeneralConfig({...generalConfig, name: e.target.value})} />
                                </div>
                            </div>

                            <div className="space-y-1">
                                <label className="text-xs font-bold text-gray-600 uppercase">Dirección</label>
                                <input type="text" className="w-full rounded border border-gray-300 p-2 text-sm" 
                                    value={generalConfig.address} onChange={e => setGeneralConfig({...generalConfig, address: e.target.value})} />
                            </div>

                            <div className="grid md:grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-gray-600 uppercase">Teléfono</label>
                                    <input type="text" className="w-full rounded border border-gray-300 p-2 text-sm" 
                                        value={generalConfig.phone} onChange={e => setGeneralConfig({...generalConfig, phone: e.target.value})} />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-gray-600 uppercase">Correo Electrónico</label>
                                    <input type="email" className="w-full rounded border border-gray-300 p-2 text-sm" 
                                        value={generalConfig.email} onChange={e => setGeneralConfig({...generalConfig, email: e.target.value})} />
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-gray-600 uppercase">Ciudad / Departamento</label>
                                    <input type="text" className="w-full rounded border border-gray-300 p-2 text-sm" 
                                        value={generalConfig.city} onChange={e => setGeneralConfig({...generalConfig, city: e.target.value})} />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* TAB: FACTURACIÓN */}
                    {activeTab === 'billing' && (
                        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                            <h3 className="text-lg font-bold text-gray-800 border-b pb-2">Configuración de Facturación</h3>
                            
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-gray-600 uppercase">Resoluciones DIAN</label>
                                <textarea className="w-full rounded border border-gray-300 p-2 text-sm min-h-[60px]" 
                                    placeholder="Ingrese el texto de la resolución..."
                                    value={billingConfig.resoluciones} onChange={e => setBillingConfig({...billingConfig, resoluciones: e.target.value})} />
                            </div>

                            <div className="grid md:grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-gray-600 uppercase">Ambiente</label>
                                    <select className="w-full rounded border border-gray-300 p-2 text-sm"
                                        value={billingConfig.ambiente} onChange={e => setBillingConfig({...billingConfig, ambiente: e.target.value})}>
                                        <option value="Pruebas">Pruebas / Habilitación</option>
                                        <option value="Produccion">Producción</option>
                                    </select>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-gray-600 uppercase">Ruta Certificado Digital (.p12)</label>
                                    <div className="flex gap-2">
                                        <input type="text" className="flex-1 rounded border border-gray-300 p-2 text-sm" 
                                            value={billingConfig.rutaCertificado} onChange={e => setBillingConfig({...billingConfig, rutaCertificado: e.target.value})} />
                                        <Button type="button" variant="outline" size="sm"><FolderOpen className="w-4 h-4" /></Button>
                                    </div>
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-gray-600 uppercase">Prefijo de Factura</label>
                                    <input type="text" className="w-full rounded border border-gray-300 p-2 text-sm" 
                                        value={billingConfig.prefijo} onChange={e => setBillingConfig({...billingConfig, prefijo: e.target.value})} />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-gray-600 uppercase">Próximo Número</label>
                                    <input type="number" className="w-full rounded border border-gray-300 p-2 text-sm" 
                                        value={billingConfig.proximoNumero} onChange={e => setBillingConfig({...billingConfig, proximoNumero: Number(e.target.value)})} />
                                </div>
                            </div>

                            <div className="space-y-1">
                                <label className="text-xs font-bold text-gray-600 uppercase">Mensaje Legal Pie de Factura</label>
                                <textarea className="w-full rounded border border-gray-300 p-2 text-sm min-h-[60px]" 
                                    value={billingConfig.mensajeLegal} onChange={e => setBillingConfig({...billingConfig, mensajeLegal: e.target.value})} />
                            </div>
                        </div>
                    )}

                    {/* TAB: RIPS */}
                    {activeTab === 'rips' && (
                        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                            <h3 className="text-lg font-bold text-gray-800 border-b pb-2">Configuración de RIPS</h3>
                            
                            <div className="space-y-3">
                                <label className="text-xs font-bold text-gray-600 uppercase">Resolución RIPS (Seleccione las requeridas)</label>
                                <div className="space-y-2 border border-gray-200 rounded p-3 bg-gray-50">
                                    {availableRipsResolutions.map(res => (
                                        <div key={res.id} className="flex items-center gap-2">
                                            <input 
                                                type="checkbox" 
                                                id={res.id}
                                                checked={ripsConfig.resolucionesRips.includes(res.id)}
                                                onChange={() => toggleRipsResolution(res.id)}
                                                className="rounded border-gray-300 text-tusalu-blue focus:ring-tusalu-blue"
                                            />
                                            <label htmlFor={res.id} className="text-sm text-gray-700 cursor-pointer select-none">
                                                {res.label}
                                            </label>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-1">
                                <label className="text-xs font-bold text-gray-600 uppercase">Ruta de Exportación</label>
                                <div className="flex gap-2">
                                    <input type="text" className="flex-1 rounded border border-gray-300 p-2 text-sm" 
                                        value={ripsConfig.rutaExportacion} onChange={e => setRipsConfig({...ripsConfig, rutaExportacion: e.target.value})} />
                                    <Button type="button" variant="outline" size="sm"><FolderOpen className="w-4 h-4" /></Button>
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-gray-600 uppercase">Código de Habilitación (MinSalud)</label>
                                    <input type="text" className="w-full rounded border border-gray-300 p-2 text-sm" placeholder="12 dígitos"
                                        value={ripsConfig.codigoHabilitacion} onChange={e => setRipsConfig({...ripsConfig, codigoHabilitacion: e.target.value})} />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-gray-600 uppercase">Tipo de Identificación (Principal)</label>
                                    <select className="w-full rounded border border-gray-300 p-2 text-sm"
                                        value={ripsConfig.tipoIdentificacion} onChange={e => setRipsConfig({...ripsConfig, tipoIdentificacion: e.target.value})}>
                                        <option value="NI">NI - NIT</option>
                                        <option value="CC">CC - Cédula de Ciudadanía</option>
                                        <option value="CE">CE - Cédula de Extranjería</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Footer con Botón Guardar */}
                    <div className="pt-6 border-t border-gray-200 flex justify-end">
                        <Button type="submit" className="bg-tusalu-blue hover:bg-tusalu-blue-dark text-white gap-2 px-8 py-3 shadow-md">
                            {showSuccess ? <CheckCircle2 className="w-5 h-5" /> : <Save className="w-5 h-5" />}
                            {showSuccess ? 'Guardado Exitosamente' : 'Guardar Configuración'}
                        </Button>
                    </div>

                </form>
            </Card>
        </div>
      </div>
    </div>
  );
};