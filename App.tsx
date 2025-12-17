
import React, { useState, useEffect } from 'react';
import { ViewState, HealthMetric, IpsConfig, Patient, User } from './types';
import { Dashboard } from './views/Dashboard';
import { AIChat } from './views/AIChat';
import { Vitals } from './views/Vitals';
import { Appointments } from './views/Appointments';
import { Settings } from './views/Settings';
import { Billing } from './views/Billing';
import { Patients } from './views/Patients';
import { Professionals } from './views/Professionals';
import { Reports } from './views/Reports';
import { CupsServices } from './views/CupsServices';
import { Entities } from './views/Entities';
import { Users } from './views/Users';
import { AuditLogs } from './views/AuditLogs';
import { MedicalRecords } from './views/MedicalRecords';
import { Rips } from './views/Rips';
import { Medications } from './views/Medications';
import { Inventory } from './views/Inventory';
import { Administration } from './views/Administration';
import { Login } from './views/Login';
import { LandingPage } from './views/LandingPage';
import { apiService } from './services/api'; // Importamos el servicio API
import { 
  LayoutDashboard, 
  MessageSquareText, 
  Activity, 
  Pill, 
  Menu, 
  Bell,
  Settings as SettingsIcon,
  CalendarDays,
  Moon,
  Sun,
  Receipt,
  Users as UsersIcon,
  Stethoscope,
  FileBarChart,
  BookOpen,
  ShieldCheck,
  FileClock,
  ClipboardList,
  FileCode,
  Building2,
  LogOut,
  Package,
  LayoutGrid,
  ArrowRight,
  Check,
  Cpu
} from 'lucide-react';
import { Button } from './components/Button';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState({ name: '', role: '' });
  
  // Estado Global de Configuración IPS
  const [ipsConfig, setIpsConfig] = useState<IpsConfig>({
    name: 'IMPULSO DIGITAL 2.0 S.A.S.',
    nit: '77.166.259-3',
    address: 'Cra. 29 # 13-55, Urb. Villa Liliana',
    phone: '+57 (301) 620-4444',
    email: 'impulsodigital2.0@hotmail.com',
    city: 'El Copey – Cesar',
    logoUrl: '', // URL del logo
    managerName: 'RAFAEL OROZCO PALMERA',
    managerPhotoUrl: '/rafael_orozco.png' 
  });

  // Estado Global de Usuarios (Cargado desde API MySQL)
  const [users, setUsers] = useState<User[]>([]);

  // Estado Global de Pacientes (Cargado desde API MySQL)
  const [patients, setPatients] = useState<Patient[]>([]);

  // EFECTO DE CARGA INICIAL (Desde DB)
  useEffect(() => {
    const loadData = async () => {
        // Cargar Usuarios
        const dbUsers = await apiService.getUsers();
        if (dbUsers.length > 0) {
            setUsers(dbUsers);
        } else {
            // Fallback si la API falla o está vacía (Usuario Admin local temporal)
            setUsers([{
              id: '1', username: 'admin', firstName: 'Administrador', lastName: 'Local', 
              email: 'admin@local', role: 'ADMINISTRADOR DEL SISTEMA', isActive: true, 
              lastLogin: 'Nunca', password: 'Admin123' 
            }]);
        }

        // Cargar Pacientes
        const dbPatients = await apiService.getPatients();
        if (dbPatients.length > 0) {
            setPatients(dbPatients);
        }
    };

    loadData();
  }, []);

  // Estado para pasar el paciente seleccionado a la Historia Clínica
  const [targetPatientId, setTargetPatientId] = useState<string | null>(null);
  
  // Nuevo estado para controlar si se muestra la Landing Page o el Login
  const [viewMode, setViewMode] = useState<'landing' | 'login' | 'app'>('landing');

  const [currentView, setCurrentView] = useState<ViewState>(ViewState.DASHBOARD);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  // Estado para métricas (inicialmente vacío)
  const [metrics, setMetrics] = useState<HealthMetric[]>([]);

  // Estado para notificaciones PQRSF
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, type: 'Petición', message: 'Solicitud de copia de historia clínica', user: 'Alejandro Pérez', time: 'Hace 10 min', read: false },
    { id: 2, type: 'Queja', message: 'Tiempo de espera prolongado en recepción', user: 'María González', time: 'Hace 1 hora', read: false },
    { id: 3, type: 'Felicitación', message: 'Excelente atención del Dr. Ruiz', user: 'Carlos Rodriguez', time: 'Hace 2 horas', read: true },
    { id: 4, type: 'Sugerencia', message: 'Instalar dispensador de agua en sala de espera', user: 'Anónimo', time: 'Hace 1 día', read: true },
  ]);

  const unreadCount = notifications.filter(n => !n.read).length;

  // Funciones de Gestión de Pacientes Globales (Conectadas a API)
  const handleAddPatient = async (newPatient: Patient) => {
    const success = await apiService.createPatient(newPatient);
    if (success) {
        setPatients(prev => [newPatient, ...prev]);
    } else {
        alert("Error al guardar en base de datos. Verifique conexión.");
        // Opcional: Agregar localmente aunque falle DB
        setPatients(prev => [newPatient, ...prev]);
    }
  };

  const handleUpdatePatient = async (updatedPatient: Patient) => {
    await apiService.updatePatient(updatedPatient); // Intento update DB
    setPatients(prev => prev.map(p => p.id === updatedPatient.id ? updatedPatient : p));
  };

  // Funciones de Gestión de Usuarios Globales (Conectadas a API)
  const handleAddUser = async (newUser: User) => {
    const success = await apiService.createUser(newUser);
    if (success) {
        setUsers(prev => [newUser, ...prev]);
    } else {
        alert("Error al crear usuario en base de datos.");
        setUsers(prev => [newUser, ...prev]);
    }
  };

  const handleUpdateUser = async (updatedUser: User) => {
    await apiService.updateUser(updatedUser);
    setUsers(prev => prev.map(u => u.id === updatedUser.id ? updatedUser : u));
  };

  const handleNotificationClick = (id: number) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  // Alternar Modo Oscuro
  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    if (document.documentElement.classList.contains('dark')) {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
  };

  const handleLogin = (userData: any) => {
    setCurrentUser(userData);
    setIsAuthenticated(true);
    setViewMode('app');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentUser({ name: '', role: '' });
    setCurrentView(ViewState.DASHBOARD);
    setViewMode('landing'); // Volver a la Landing al salir
  };

  const NavItem = ({ view, icon: Icon, label }: { view: ViewState, icon: any, label: string }) => (
    <button
      onClick={() => {
        setCurrentView(view);
        setIsSidebarOpen(false);
      }}
      className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-md transition-colors ${
        currentView === view 
          ? 'bg-sidebar-accent text-sidebar-accent-foreground shadow-sm' 
          : 'text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground'
      }`}
    >
      <Icon className="w-5 h-5" />
      {label}
    </button>
  );

  // Lógica de Renderizado Inicial
  if (!isAuthenticated) {
    if (viewMode === 'landing') {
      return <LandingPage onLoginClick={() => setViewMode('login')} ipsConfig={ipsConfig} />;
    }
    return <Login onLogin={handleLogin} onBack={() => setViewMode('landing')} existingUsers={users} />;
  }

  // APP AUTENTICADA
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col overflow-hidden">
      {/* Superposición de barra lateral móvil */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* HEADER DE NAVEGACIÓN SUPERIOR (Estilo Desktop App) */}
      <header className="bg-tusalu-blue text-white shadow-md z-50">
        <div className="flex items-center justify-between px-4 h-14">
          <div className="flex items-center gap-3 group relative cursor-help">
             <div className="w-10 h-10 bg-white/20 rounded-md flex items-center justify-center overflow-hidden">
                {ipsConfig.logoUrl ? (
                    <img src={ipsConfig.logoUrl} alt="Logo" className="w-full h-full object-cover" />
                ) : (
                    <Cpu className="w-6 h-6 text-white" />
                )}
             </div>
             <div className="hidden md:block">
                <h1 className="font-bold text-sm leading-tight tracking-wide uppercase max-w-[200px] truncate">{ipsConfig.name}</h1>
                <p className="text-[10px] text-white/80 font-mono">NIT: {ipsConfig.nit}</p>
             </div>
             
             {/* Hover Card for Company Info */}
             <div className="absolute top-12 left-0 w-80 bg-white text-gray-800 p-4 rounded-lg shadow-xl border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-[60] transform origin-top-left">
                <div className="flex items-start gap-3 border-b border-gray-100 pb-3 mb-3">
                    <div className="w-12 h-12 bg-tusalu-blue/10 rounded-lg flex items-center justify-center text-tusalu-blue shrink-0 overflow-hidden">
                        {ipsConfig.logoUrl ? (
                            <img src={ipsConfig.logoUrl} alt="Logo" className="w-full h-full object-cover" />
                        ) : (
                            <Cpu className="w-6 h-6" />
                        )}
                    </div>
                    <div>
                        <h3 className="font-bold text-tusalu-blue leading-tight uppercase">{ipsConfig.name}</h3>
                        <p className="text-[10px] text-gray-500 mt-1">Institución Prestadora de Servicios de Salud</p>
                    </div>
                </div>
                <div className="space-y-2 text-xs text-gray-600">
                    <div className="flex gap-2">
                        <span className="font-bold min-w-[60px]">NIT:</span>
                        <span>{ipsConfig.nit}</span>
                    </div>
                    <div className="flex gap-2">
                        <span className="font-bold min-w-[60px]">Dirección:</span>
                        <span>{ipsConfig.address}</span>
                    </div>
                    <div className="flex gap-2">
                        <span className="font-bold min-w-[60px]">Ciudad:</span>
                        <span>{ipsConfig.city}</span>
                    </div>
                    <div className="flex gap-2">
                        <span className="font-bold min-w-[60px]">Teléfono:</span>
                        <span>{ipsConfig.phone}</span>
                    </div>
                    <div className="flex gap-2">
                        <span className="font-bold min-w-[60px]">Email:</span>
                        <span className="truncate">{ipsConfig.email}</span>
                    </div>
                </div>
             </div>
          </div>

          {/* Menú Horizontal */}
          <nav className="hidden lg:flex items-center space-x-1 overflow-x-auto">
             <button onClick={() => setCurrentView(ViewState.DASHBOARD)} className={`px-4 py-2 rounded-t-lg text-sm font-medium transition-colors ${currentView === ViewState.DASHBOARD ? 'bg-white text-tusalu-blue' : 'text-white/80 hover:bg-white/10'}`}>Inicio</button>
             <button onClick={() => setCurrentView(ViewState.PATIENTS)} className={`px-4 py-2 rounded-t-lg text-sm font-medium transition-colors ${currentView === ViewState.PATIENTS ? 'bg-white text-tusalu-blue' : 'text-white/80 hover:bg-white/10'}`}>Pacientes</button>
             <button onClick={() => setCurrentView(ViewState.APPOINTMENTS)} className={`px-4 py-2 rounded-t-lg text-sm font-medium transition-colors ${currentView === ViewState.APPOINTMENTS ? 'bg-white text-tusalu-blue' : 'text-white/80 hover:bg-white/10'}`}>Agendamiento</button>
             <button onClick={() => setCurrentView(ViewState.MEDICAL_RECORDS)} className={`px-4 py-2 rounded-t-lg text-sm font-medium transition-colors ${currentView === ViewState.MEDICAL_RECORDS ? 'bg-white text-tusalu-blue' : 'text-white/80 hover:bg-white/10'}`}>Atención</button>
             <button onClick={() => setCurrentView(ViewState.BILLING)} className={`px-4 py-2 rounded-t-lg text-sm font-medium transition-colors ${currentView === ViewState.BILLING ? 'bg-white text-tusalu-blue' : 'text-white/80 hover:bg-white/10'}`}>Facturación</button>
             <button onClick={() => setCurrentView(ViewState.ENTITIES)} className={`px-4 py-2 rounded-t-lg text-sm font-medium transition-colors ${currentView === ViewState.ENTITIES ? 'bg-white text-tusalu-blue' : 'text-white/80 hover:bg-white/10'}`}>Entidades</button>
             <button onClick={() => setCurrentView(ViewState.REPORTS)} className={`px-4 py-2 rounded-t-lg text-sm font-medium transition-colors ${currentView === ViewState.REPORTS ? 'bg-white text-tusalu-blue' : 'text-white/80 hover:bg-white/10'}`}>Reportes</button>
             <button onClick={() => setCurrentView(ViewState.ADMINISTRATION)} className={`px-4 py-2 rounded-t-lg text-sm font-medium transition-colors ${[ViewState.ADMINISTRATION, ViewState.USERS, ViewState.AUDIT, ViewState.PROFESSIONALS, ViewState.CUPS].includes(currentView) ? 'bg-white text-tusalu-blue' : 'text-white/80 hover:bg-white/10'}`}>Administración</button>
          </nav>

          <div className="flex items-center gap-3">
             {/* Notificaciones PQRSF */}
             <div className="relative">
                 {isNotificationsOpen && (
                    <div className="fixed inset-0 z-40" onClick={() => setIsNotificationsOpen(false)}></div>
                 )}
                 <button 
                    onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                    className="p-1.5 rounded-full hover:bg-white/10 relative focus:outline-none transition-colors"
                    title="Novedades PQRSF"
                 >
                    <Bell className="w-5 h-5" />
                    {unreadCount > 0 && (
                       <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border border-tusalu-blue animate-pulse"></span>
                    )}
                 </button>

                 {isNotificationsOpen && (
                    <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-card rounded-lg shadow-xl py-1 z-50 text-gray-800 dark:text-gray-100 border border-border animate-in fade-in zoom-in-95 duration-200 origin-top-right">
                        <div className="px-4 py-3 border-b border-border flex justify-between items-center bg-muted/30">
                            <h3 className="text-sm font-bold text-foreground">Novedades PQRSF</h3>
                            {unreadCount > 0 && (
                                <button onClick={markAllAsRead} className="text-[10px] text-tusalu-blue hover:underline font-medium flex items-center gap-1">
                                    <Check className="w-3 h-3" /> Marcar leídas
                                </button>
                            )}
                        </div>
                        <div className="max-h-[300px] overflow-y-auto">
                            {notifications.length === 0 ? (
                                <div className="px-4 py-8 text-sm text-muted-foreground text-center flex flex-col items-center">
                                    <Bell className="w-8 h-8 mb-2 opacity-20" />
                                    No hay novedades recientes.
                                </div>
                            ) : (
                                notifications.map(notif => (
                                    <div 
                                        key={notif.id} 
                                        onClick={() => handleNotificationClick(notif.id)}
                                        className={`px-4 py-3 hover:bg-muted/50 border-b border-border last:border-0 cursor-pointer transition-colors ${!notif.read ? 'bg-blue-50/40 dark:bg-blue-900/10' : ''}`}
                                    >
                                        <div className="flex justify-between items-start mb-1">
                                            <span className={`text-[10px] px-1.5 py-0.5 rounded border font-medium ${
                                                notif.type === 'Queja' ? 'bg-red-50 text-red-600 border-red-100 dark:bg-red-900/20 dark:text-red-400 dark:border-red-900/30' :
                                                notif.type === 'Felicitación' ? 'bg-green-50 text-green-600 border-green-100 dark:bg-green-900/20 dark:text-green-400 dark:border-green-900/30' :
                                                'bg-blue-50 text-blue-600 border-blue-100 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-900/30'
                                            }`}>{notif.type}</span>
                                            <span className="text-[10px] text-muted-foreground whitespace-nowrap ml-2">{notif.time}</span>
                                        </div>
                                        <p className={`text-sm leading-snug mb-1 ${!notif.read ? 'font-semibold text-foreground' : 'font-medium text-muted-foreground'}`}>
                                            {notif.message}
                                        </p>
                                        <p className="text-xs text-muted-foreground flex items-center gap-1">
                                            <UsersIcon className="w-3 h-3" /> {notif.user}
                                        </p>
                                    </div>
                                ))
                            )}
                        </div>
                        <div className="px-4 py-2 border-t border-border text-center bg-muted/30 rounded-b-lg">
                            <button className="text-xs text-tusalu-blue font-medium hover:underline flex items-center justify-center gap-1 w-full p-1">
                                Ver buzón completo <ArrowRight className="w-3 h-3" />
                            </button>
                        </div>
                    </div>
                 )}
             </div>

             {/* Configuración */}
             <button 
                onClick={() => setCurrentView(ViewState.SETTINGS)}
                className={`p-1.5 rounded-full hover:bg-white/10 transition-colors ${currentView === ViewState.SETTINGS ? 'bg-white/20' : ''}`}
                title="Configuración"
             >
                <SettingsIcon className="w-5 h-5" />
             </button>

             <div className="h-8 w-[1px] bg-white/20 mx-1"></div>
             <div className="flex items-center gap-2">
                <div className="text-right hidden sm:block">
                    <p className="text-xs font-semibold leading-none">{currentUser.name}</p>
                    <p className="text-[10px] text-white/70 leading-none mt-1">{currentUser.role}</p>
                </div>
                <button onClick={handleLogout} className="p-1.5 rounded-full hover:bg-red-500/20 text-red-100 hover:text-white" title="Salir">
                    <LogOut className="w-5 h-5" />
                </button>
             </div>
             {/* Menú móvil trigger */}
             <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden p-1.5 hover:bg-white/10 rounded-md">
                <Menu className="w-6 h-6" />
             </button>
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        
        {/* Barra Lateral SOLO MÓVIL */}
        <aside className={`
            fixed inset-y-0 left-0 z-50 w-64 bg-sidebar border-r border-sidebar-border transform transition-transform duration-200 ease-in-out lg:hidden
            ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}>
            <div className="h-16 flex items-center px-6 border-b border-sidebar-border">
                <span className="text-xl font-bold tracking-tight text-sidebar-foreground">Menú</span>
            </div>
            <div className="flex-1 px-3 py-6 space-y-1 overflow-y-auto">
                <NavItem view={ViewState.DASHBOARD} icon={LayoutDashboard} label="Inicio" />
                <NavItem view={ViewState.PATIENTS} icon={UsersIcon} label="Pacientes" />
                <NavItem view={ViewState.APPOINTMENTS} icon={CalendarDays} label="Agendamiento" />
                <NavItem view={ViewState.MEDICAL_RECORDS} icon={ClipboardList} label="Atención" />
                <NavItem view={ViewState.BILLING} icon={Receipt} label="Facturación" />
                <NavItem view={ViewState.ENTITIES} icon={Building2} label="Entidades" />
                <NavItem view={ViewState.REPORTS} icon={FileBarChart} label="Reportes" />
                <NavItem view={ViewState.ADMINISTRATION} icon={LayoutGrid} label="Administración" />
                <NavItem view={ViewState.SETTINGS} icon={SettingsIcon} label="Configuración" />
                <div className="pt-4 border-t border-sidebar-border mt-4">
                    <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-red-400 hover:bg-red-500/10 rounded-md">
                        <LogOut className="w-5 h-5" /> Salir
                    </button>
                </div>
            </div>
        </aside>

        {/* Contenido Principal */}
        <main className="flex-1 overflow-auto bg-gray-50/50 p-4 md:p-6">
          <div className="max-w-[1600px] mx-auto h-full flex flex-col">
            {currentView === ViewState.DASHBOARD && <Dashboard onChangeView={setCurrentView} user={currentUser} />}
            {currentView === ViewState.CHAT && <AIChat />}
            {currentView === ViewState.PATIENTS && (
              <Patients 
                patients={patients} 
                onAddPatient={handleAddPatient} 
                onUpdatePatient={handleUpdatePatient}
                onChangeView={setCurrentView}
                onSelectPatientId={setTargetPatientId}
              />
            )}
            {currentView === ViewState.PROFESSIONALS && <Professionals />}
            {currentView === ViewState.VITALS && <Vitals metrics={metrics} />}
            {currentView === ViewState.APPOINTMENTS && <Appointments patients={patients} />}
            {currentView === ViewState.BILLING && <Billing ipsConfig={ipsConfig} />}
            {currentView === ViewState.REPORTS && <Reports ipsConfig={ipsConfig} />}
            {currentView === ViewState.SETTINGS && <Settings ipsConfig={ipsConfig} onUpdateConfig={setIpsConfig} />}
            {currentView === ViewState.CUPS && <CupsServices />}
            {currentView === ViewState.ENTITIES && <Entities />}
            {currentView === ViewState.USERS && <Users users={users} onAddUser={handleAddUser} onUpdateUser={handleUpdateUser} />}
            {currentView === ViewState.AUDIT && <AuditLogs />}
            {currentView === ViewState.MEDICAL_RECORDS && (
              <MedicalRecords 
                ipsConfig={ipsConfig} 
                patients={patients}
                preSelectedPatientId={targetPatientId}
                clearPreSelected={() => setTargetPatientId(null)}
              />
            )}
            {currentView === ViewState.RIPS && <Rips />}
            {currentView === ViewState.MEDICATIONS && <Medications />}
            {currentView === ViewState.INVENTORY && <Inventory />}
            {currentView === ViewState.ADMINISTRATION && <Administration onChangeView={setCurrentView} />}
          </div>
        </main>
      </div>
    </div>
  );
}
