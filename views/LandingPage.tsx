
import React, { useState } from 'react';
import { 
  Activity, 
  Menu, 
  X, 
  ArrowRight, 
  Calendar, 
  FileText, 
  Stethoscope, 
  Building2, 
  User, 
  Smartphone, 
  Cloud, 
  ShieldCheck, 
  Database,
  CheckCircle2,
  MessageSquareText,
  Send,
  AlertCircle,
  Scale,
  FileBadge,
  Lock,
  Landmark,
  Hospital,
  Cpu,
  MapPin,
  Phone,
  Mail
} from 'lucide-react';
import { Button } from '../components/Button';
import { IpsConfig } from '../types';

interface LandingPageProps {
  onLoginClick: () => void;
  ipsConfig?: IpsConfig;
}

// Lista simulada de IPS clientes de Impulso Digital 2.0 S.A.S.
const registeredIPS = [
  { name: 'Clínica TuSalu Principal', nit: '900.111.222-1' },
  { name: 'Hospital San Rafael', nit: '890.333.444-2' },
  { name: 'Centro Médico Impulso', nit: '901.555.666-3' },
  { name: 'IPS Salud Integral', nit: '800.777.888-4' },
  { name: 'Unidad Médica Especializada', nit: '900.999.000-5' },
  { name: 'Clínica de Especialistas del Norte', nit: '830.123.456-7' },
  { name: 'Red de Urgencias Vital', nit: '901.000.111-8' }
];

export const LandingPage: React.FC<LandingPageProps> = ({ onLoginClick, ipsConfig }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showPQRSModal, setShowPQRSModal] = useState(false);
  const [showLegalModal, setShowLegalModal] = useState(false);
  
  // Estado del formulario PQRS
  const [pqrsForm, setPqrsForm] = useState({
    ipsDestino: '',
    ipsNit: '',
    tipoSolicitante: 'Paciente',
    tipoSolicitud: 'Petición',
    nombre: '',
    documento: '',
    email: '',
    telefono: '',
    asunto: '',
    mensaje: '',
    aceptarDatos: false
  });
  const [isSubmittingPQRS, setIsSubmittingPQRS] = useState(false);
  const [pqrsSuccess, setPqrsSuccess] = useState<string | null>(null);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  const handleIPSChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedName = e.target.value;
    const selectedIPS = registeredIPS.find(ips => ips.name === selectedName);
    
    setPqrsForm(prev => ({
      ...prev,
      ipsDestino: selectedName,
      ipsNit: selectedIPS ? selectedIPS.nit : ''
    }));
  };

  const handlePQRSSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pqrsForm.ipsDestino) {
        alert("Por favor seleccione la IPS a la que dirige su solicitud.");
        return;
    }
    if (!pqrsForm.aceptarDatos) {
        alert("Debe aceptar la política de tratamiento de datos.");
        return;
    }
    setIsSubmittingPQRS(true);
    // Simular envío
    setTimeout(() => {
        setIsSubmittingPQRS(false);
        const radicado = `PQRS-${Date.now().toString().slice(-6)}`;
        setPqrsSuccess(radicado);
    }, 1500);
  };

  const resetPQRS = () => {
    setPqrsForm({
        ipsDestino: '',
        ipsNit: '',
        tipoSolicitante: 'Paciente',
        tipoSolicitud: 'Petición',
        nombre: '',
        documento: '',
        email: '',
        telefono: '',
        asunto: '',
        mensaje: '',
        aceptarDatos: false
    });
    setPqrsSuccess(null);
    setShowPQRSModal(false);
  };

  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans relative">
      
      {/* 1. Encabezado (Header) */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex items-center gap-2 cursor-pointer group relative" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <div className="w-10 h-10 bg-gradient-to-tr from-tusalu-blue to-tusalu-teal rounded-xl flex items-center justify-center shadow-lg shadow-tusalu-blue/20">
                <Cpu className="w-6 h-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg md:text-xl tracking-tight text-gray-900 leading-none">IMPULSO DIGITAL 2.0</span>
                <span className="text-[10px] text-gray-500 font-medium tracking-wide">S.A.S. • NIT: 77.166.259-3</span>
              </div>

               {/* Hover Popover Info */}
               <div className="absolute top-12 left-0 w-80 bg-white text-gray-800 p-4 rounded-lg shadow-xl border border-gray-200 
                        opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-[60]
                        transform origin-top-left">
                  <div className="flex items-start gap-3 border-b border-gray-100 pb-3 mb-3">
                      <div className="w-12 h-12 bg-tusalu-blue/10 rounded-lg flex items-center justify-center text-tusalu-blue shrink-0">
                          <Cpu className="w-6 h-6" />
                      </div>
                      <div>
                          <h3 className="font-bold text-tusalu-blue leading-tight">IMPULSO DIGITAL 2.0 S.A.S.</h3>
                          <p className="text-[10px] text-gray-500 mt-1">Servicios de Sistemas de Cómputo y Consultoría Empresarial</p>
                      </div>
                  </div>
                  <div className="space-y-2 text-xs text-gray-600">
                      <div className="flex gap-2">
                          <span className="font-bold min-w-[60px]">Dirección:</span>
                          <span>Cra. 29 # 13-55, Urb. Villa Liliana</span>
                      </div>
                      <div className="flex gap-2">
                          <span className="font-bold min-w-[60px]">Ciudad:</span>
                          <span>El Copey – Cesar</span>
                      </div>
                      <div className="flex gap-2">
                          <span className="font-bold min-w-[60px]">Teléfono:</span>
                          <span>+57 (301) 620-4444</span>
                      </div>
                      <div className="flex gap-2">
                          <span className="font-bold min-w-[60px]">Email:</span>
                          <span className="truncate">impulsodigital2.0@hotmail.com</span>
                      </div>
                  </div>
               </div>
            </div>

            {/* Desktop Menu */}
            <nav className="hidden md:flex items-center space-x-6">
              <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-sm font-medium text-gray-600 hover:text-tusalu-blue transition-colors">Inicio</button>
              <button onClick={() => scrollToSection('soluciones')} className="text-sm font-medium text-gray-600 hover:text-tusalu-blue transition-colors">Soluciones</button>
              <button onClick={() => scrollToSection('funcionalidades')} className="text-sm font-medium text-gray-600 hover:text-tusalu-blue transition-colors">Funcionalidades</button>
              <button onClick={() => scrollToSection('contacto')} className="text-sm font-medium text-gray-600 hover:text-tusalu-blue transition-colors">Contáctanos</button>
              
              <div className="h-6 w-px bg-gray-200 mx-2"></div>
              
              <button onClick={() => setShowPQRSModal(true)} className="text-sm font-bold text-tusalu-orange hover:text-orange-600 transition-colors flex items-center gap-1">
                <MessageSquareText className="w-4 h-4" /> PQRS
              </button>
              <button onClick={() => setShowLegalModal(true)} className="text-sm font-bold text-gray-700 hover:text-tusalu-blue transition-colors flex items-center gap-1">
                <Scale className="w-4 h-4" /> Marco Legal
              </button>
            </nav>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center gap-4">
              <button onClick={onLoginClick} className="text-sm font-bold text-tusalu-blue hover:text-tusalu-blue-dark transition-colors">
                Iniciar sesión
              </button>
              <Button onClick={() => scrollToSection('contacto')} className="bg-tusalu-blue hover:bg-tusalu-blue-dark text-white rounded-full px-6 shadow-md shadow-tusalu-blue/20">
                Solicitar Demo
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-gray-600">
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-xl">
            <div className="px-4 pt-2 pb-6 space-y-1">
              <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="block w-full text-left px-3 py-3 text-base font-medium text-gray-700 hover:bg-gray-50 rounded-md">Inicio</button>
              <button onClick={() => scrollToSection('soluciones')} className="block w-full text-left px-3 py-3 text-base font-medium text-gray-700 hover:bg-gray-50 rounded-md">Soluciones</button>
              <button onClick={() => scrollToSection('funcionalidades')} className="block w-full text-left px-3 py-3 text-base font-medium text-gray-700 hover:bg-gray-50 rounded-md">Funcionalidades</button>
              <button onClick={() => scrollToSection('contacto')} className="block w-full text-left px-3 py-3 text-base font-medium text-gray-700 hover:bg-gray-50 rounded-md">Contáctanos</button>
              <div className="border-t border-gray-100 my-2"></div>
              <button onClick={() => { setShowPQRSModal(true); setIsMobileMenuOpen(false); }} className="block w-full text-left px-3 py-3 text-base font-bold text-tusalu-orange hover:bg-orange-50 rounded-md flex items-center gap-2">
                 <MessageSquareText className="w-4 h-4" /> PQRS (Peticiones, Quejas)
              </button>
              <button onClick={() => { setShowLegalModal(true); setIsMobileMenuOpen(false); }} className="block w-full text-left px-3 py-3 text-base font-bold text-gray-700 hover:bg-gray-50 rounded-md flex items-center gap-2">
                 <Scale className="w-4 h-4" /> Marco Legal y Cumplimiento
              </button>
              <div className="pt-4 flex flex-col gap-3 px-3">
                <Button onClick={onLoginClick} variant="outline" className="w-full justify-center border-tusalu-blue text-tusalu-blue">
                  Iniciar sesión
                </Button>
                <Button onClick={() => scrollToSection('contacto')} className="w-full justify-center bg-tusalu-blue text-white">
                  Solicitar Demo
                </Button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* 2. Banner Principal – Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-gradient-to-b from-blue-50/50 to-white">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[600px] h-[600px] bg-tusalu-blue/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[400px] h-[400px] bg-tusalu-teal/5 rounded-full blur-3xl" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100/50 text-tusalu-blue text-sm font-semibold mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-tusalu-blue opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-tusalu-blue"></span>
              </span>
              ¡Potencia tu IPS con la Tecnología del Futuro!
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-gray-900 mb-6 leading-tight animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100">
              TuSalu App <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-tusalu-blue to-tusalu-teal">
                Gestión Simplificada
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-10 leading-relaxed max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
              La plataforma integral que transforma la operación de IPS, clínicas y consultorios. 
              Centraliza procesos asistenciales y administrativos en un solo lugar.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
              <Button className="bg-tusalu-blue hover:bg-tusalu-blue-dark text-white text-lg px-8 py-6 rounded-full shadow-xl shadow-tusalu-blue/20 hover:shadow-2xl hover:scale-105 transition-all">
                Solicitar Demo Gratuita
              </Button>
              <Button variant="outline" className="text-lg px-8 py-6 rounded-full border-gray-200 hover:bg-gray-50 hover:text-tusalu-blue transition-all">
                Conoce las Funcionalidades
              </Button>
            </div>

            {/* SECCIÓN PRESENTACIÓN GERENTE GENERAL - DINÁMICO */}
            <div className="mt-16 flex justify-center animate-in fade-in zoom-in duration-1000 delay-500">
                <div className="group relative bg-white/90 backdrop-blur-md border border-gray-200 p-4 rounded-2xl pr-10 shadow-2xl flex flex-col md:flex-row items-center gap-6 hover:scale-105 transition-transform duration-300 max-w-lg mx-auto">
                    <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-tusalu-blue shadow-lg shrink-0 relative bg-gray-100 flex items-center justify-center">
                        {ipsConfig?.managerPhotoUrl ? (
                            <img 
                                src={ipsConfig.managerPhotoUrl} 
                                onError={(e) => {
                                    e.currentTarget.src = ""; // Fallback to placeholder if broken
                                    e.currentTarget.style.display = "none";
                                    e.currentTarget.parentElement?.classList.add("fallback-icon");
                                }}
                                className="w-full h-full object-cover"
                                alt={ipsConfig.managerName}
                            />
                        ) : (
                            <User className="w-12 h-12 text-gray-300" />
                        )}
                        {/* Fallback Icon visible if image is hidden or not present */}
                        {(!ipsConfig?.managerPhotoUrl) && <User className="w-12 h-12 text-gray-300 absolute" />}
                    </div>
                    <div className="text-center md:text-left">
                        <h3 className="text-lg font-black text-gray-900 leading-tight uppercase mb-1">{ipsConfig?.managerName || 'GERENTE GENERAL'}</h3>
                        <div className="inline-block bg-tusalu-blue/10 text-tusalu-blue px-2 py-0.5 rounded text-xs font-bold uppercase mb-1">
                            Gerente General
                        </div>
                        <p className="text-xs text-gray-500 font-bold tracking-wide">{ipsConfig?.name || 'IMPULSO DIGITAL 2.0 S.A.S.'}</p>
                        <p className="text-[10px] text-gray-400 mt-2 italic">
                            "Liderando la innovación tecnológica en salud."
                        </p>
                    </div>
                </div>
            </div>
            {/* FIN SECCIÓN GERENTE */}

          </div>
          
          {/* Dashboard Preview Graphic */}
          <div className="mt-20 relative mx-auto max-w-5xl animate-in fade-in zoom-in duration-1000 delay-500">
            <div className="rounded-2xl border border-gray-200 bg-white/50 backdrop-blur-xl p-2 shadow-2xl">
              <div className="rounded-xl overflow-hidden bg-white border border-gray-100 aspect-[16/9] relative group">
                {/* Simulated UI for Dashboard */}
                <div className="absolute inset-0 flex">
                   {/* Sidebar */}
                   <div className="w-64 bg-slate-900 p-4 hidden md:block">
                      <div className="flex items-center gap-2 mb-8">
                         <div className="w-8 h-8 bg-tusalu-blue rounded-lg"></div>
                         <div className="h-4 w-24 bg-white/20 rounded"></div>
                      </div>
                      <div className="space-y-3">
                         {[1,2,3,4,5].map(i => <div key={i} className="h-8 w-full bg-white/5 rounded"></div>)}
                      </div>
                   </div>
                   {/* Content */}
                   <div className="flex-1 bg-gray-50 p-6">
                      <div className="flex justify-between mb-8">
                         <div className="h-8 w-48 bg-white rounded shadow-sm"></div>
                         <div className="flex gap-2">
                             <div className="h-8 w-8 bg-white rounded-full shadow-sm"></div>
                             <div className="h-8 w-8 bg-white rounded-full shadow-sm"></div>
                         </div>
                      </div>
                      <div className="grid grid-cols-3 gap-4 mb-6">
                          <div className="h-32 bg-white rounded-xl shadow-sm p-4 border-l-4 border-tusalu-blue"></div>
                          <div className="h-32 bg-white rounded-xl shadow-sm p-4 border-l-4 border-tusalu-teal"></div>
                          <div className="h-32 bg-white rounded-xl shadow-sm p-4 border-l-4 border-purple-500"></div>
                      </div>
                      <div className="h-64 bg-white rounded-xl shadow-sm p-4"></div>
                   </div>
                </div>
                
                {/* Overlay Pulse */}
                <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent pointer-events-none"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Sección: ¿Qué es TuSalu? */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">El ecosistema digital para tu IPS</h2>
            <p className="text-lg text-gray-600">
              TuSalu es un sistema web inteligente que permite gestionar todos los procesos asistenciales, 
              administrativos y clínicos desde una sola plataforma segura, rápida e intuitiva.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-50 rounded-2xl p-8 hover:bg-blue-50/50 transition-colors duration-300 border border-transparent hover:border-blue-100">
              <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center text-tusalu-blue mb-6">
                <Stethoscope className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Atención Integral</h3>
              <p className="text-gray-600 leading-relaxed">
                Historia clínica unificada, órdenes médicas, diagnósticos CIE-10, triage y evolución de pacientes en tiempo real.
              </p>
            </div>
            <div className="bg-gray-50 rounded-2xl p-8 hover:bg-teal-50/50 transition-colors duration-300 border border-transparent hover:border-teal-100">
              <div className="w-14 h-14 bg-teal-100 rounded-xl flex items-center justify-center text-tusalu-teal mb-6">
                <Calendar className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Agendamiento Moderno</h3>
              <p className="text-gray-600 leading-relaxed">
                Gestión de citas, programación de jornadas médicas, recordatorios automáticos y control de agendas por profesional.
              </p>
            </div>
            <div className="bg-gray-50 rounded-2xl p-8 hover:bg-purple-50/50 transition-colors duration-300 border border-transparent hover:border-purple-100">
              <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600 mb-6">
                <FileText className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Gestión Administrativa</h3>
              <p className="text-gray-600 leading-relaxed">
                Facturación electrónica (FEV) y RIPS validados, reportes gerenciales, control de glosas y auditoría inteligente.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Sección: Soluciones (Clientes) */}
      <section id="soluciones" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-16">Soluciones para cada necesidad</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-100 hover:shadow-lg transition-shadow">
              <Building2 className="w-10 h-10 text-tusalu-blue mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">IPS y Clínicas</h3>
              <p className="text-sm text-gray-500 mb-4 uppercase font-semibold tracking-wider">Gestión Operativa</p>
              <p className="text-gray-600 mb-6">
                Optimiza tu operación con módulos adaptados a consulta externa, urgencias, imágenes, laboratorio y programas de salud.
              </p>
              <a href="#" className="text-tusalu-blue font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                Ver más <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-100 hover:shadow-lg transition-shadow">
              <ShieldCheck className="w-10 h-10 text-tusalu-teal mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">EPS y ARL</h3>
              <p className="text-sm text-gray-500 mb-4 uppercase font-semibold tracking-wider">Control de Red</p>
              <p className="text-gray-600 mb-6">
                Facilita la gestión de remisiones, autorizaciones, seguimiento de pacientes y control de servicios de su red prestadora.
              </p>
              <a href="#" className="text-tusalu-teal font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                Ver más <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-100 hover:shadow-lg transition-shadow">
              <User className="w-10 h-10 text-purple-600 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Consultorios</h3>
              <p className="text-sm text-gray-500 mb-4 uppercase font-semibold tracking-wider">Práctica Privada</p>
              <p className="text-gray-600 mb-6">
                Recibe pagos en línea, administra turnos fácilmente y mejora la experiencia del paciente con historia clínica digital.
              </p>
              <a href="#" className="text-purple-600 font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                Ver más <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Sección: Funcionalidades Destacadas (ACTUALIZADA) */}
      <section id="funcionalidades" className="py-24 bg-white relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-50"></div>
            <div className="absolute top-1/2 -left-24 w-72 h-72 bg-teal-50 rounded-full blur-3xl opacity-50"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-tusalu-blue text-xs font-bold uppercase tracking-wider mb-4">
              Características Principales
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6 tracking-tight">
              Potencia tu institución
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              Herramientas diseñadas para cumplir con la normatividad colombiana y los estándares internacionales.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { 
                icon: Database, 
                title: "Historia Clínica Digital", 
                desc: "Cumple con la resolución 1995 de 1999 y 839 de 2017. Segura e interoperable." 
              },
              { 
                icon: Calendar, 
                title: "Agenda Inteligente", 
                desc: "Evita cruces de horarios, gestiona inasistencias y optimiza el tiempo médico." 
              },
              { 
                icon: FileText, 
                title: "Facturación Electrónica", 
                desc: "Emisión directa a la DIAN y generación automática de archivos RIPS JSON." 
              },
              { 
                icon: Smartphone, 
                title: "App para Profesionales", 
                desc: "Accede a la información de tus pacientes desde cualquier dispositivo móvil." 
              },
              { 
                icon: Cloud, 
                title: "100% en la Nube", 
                desc: "Sin servidores costosos. Accede 24/7 con copias de seguridad automáticas." 
              },
              { 
                icon: ShieldCheck, 
                title: "Máxima Seguridad", 
                desc: "Encriptación de datos, roles de usuario y trazabilidad completa de auditoría." 
              }
            ].map((feature, i) => (
              <div key={i} className="group bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:border-blue-100 transition-all duration-300 hover:-translate-y-1 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-50 to-transparent rounded-bl-full -mr-4 -mt-4 opacity-50 group-hover:scale-110 transition-transform"></div>
                
                <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center text-tusalu-blue mb-6 group-hover:bg-tusalu-blue group-hover:text-white transition-colors duration-300 relative z-10 shadow-sm">
                  <feature.icon className="w-7 h-7" />
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-tusalu-blue transition-colors relative z-10">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed relative z-10">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Sección: Impacto */}
      <section className="py-20 bg-tusalu-blue/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-10">Confianza que transforma</h2>
          
          <div className="bg-white rounded-2xl p-8 md:p-12 shadow-xl relative">
            <div className="text-tusalu-blue text-6xl font-serif absolute top-4 left-4 opacity-20">“</div>
            <p className="text-xl md:text-2xl font-medium text-gray-800 italic mb-8 relative z-10 leading-relaxed">
              TuSalu le puede permitir reducir un 40% los tiempos administrativos y mejorar drásticamente la atención de sus pacientes. La generación de RIPS ahora es cuestión de minutos.
            </p>
          </div>
        </div>
      </section>

      {/* 7. CTA Final */}
      <section id="contacto" className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-tusalu-blue to-tusalu-teal"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Haz crecer tu IPS con tecnología que sí funciona</h2>
          <p className="text-xl text-blue-50 mb-10 max-w-2xl mx-auto">
            Transforma tu servicio de salud desde hoy. Únete a la revolución digital en salud.
          </p>

          {/* Información de Contacto Agregada */}
          <div className="grid md:grid-cols-2 gap-6 mb-12 max-w-2xl mx-auto">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 flex flex-col items-center hover:bg-white/20 transition-colors">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mb-3 text-white">
                    <Phone className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg mb-1">Teléfono y WhatsApp</h3>
                <a href="https://wa.me/573016204444" target="_blank" rel="noopener noreferrer" className="text-xl font-mono text-blue-50 hover:text-white transition-colors">
                    301 620 4444
                </a>
            </div>
            
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 flex flex-col items-center hover:bg-white/20 transition-colors">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mb-3 text-white">
                    <Mail className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg mb-1">Correo Electrónico</h3>
                <a href="mailto:impulsodigital2.0@hotmail.com" className="text-lg text-blue-50 hover:text-white transition-colors break-all">
                    impulsodigital2.0@hotmail.com
                </a>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-tusalu-blue hover:bg-gray-100 text-lg px-8 py-6 rounded-full shadow-lg">
              Solicitar Demostración
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-white/10 text-lg px-8 py-6 rounded-full">
              Habla con un asesor
            </Button>
          </div>
        </div>
      </section>

      {/* 8. Pie de página (Footer) */}
      <footer className="bg-slate-900 text-slate-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8 border-b border-slate-800 pb-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <Cpu className="w-6 h-6 text-tusalu-teal" />
                <div className="flex flex-col">
                    <span className="font-bold text-xl text-white leading-none">IMPULSO DIGITAL 2.0 S.A.S.</span>
                    <span className="text-xs text-slate-400 mt-1">Servicios de Sistemas de Cómputo y Consultoría</span>
                </div>
              </div>
              <div className="space-y-2 text-sm text-slate-400 max-w-sm">
                <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                    <p>Cra. 29 # 13-55, Urb. Villa Liliana, El Copey – Cesar</p>
                </div>
                <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 shrink-0" />
                    <p>+57 (301) 620-4444</p>
                </div>
                <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 shrink-0" />
                    <p>impulsodigital2.0@hotmail.com</p>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-white mb-4">Plataforma</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-tusalu-teal transition-colors">Funcionalidades</a></li>
                <li><a href="#" className="hover:text-tusalu-teal transition-colors">Planes y Precios</a></li>
                <li><a href="#" className="hover:text-tusalu-teal transition-colors">Solicitar Demo</a></li>
                <li><a href="#" className="hover:text-tusalu-teal transition-colors">Iniciar Sesión</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white mb-4">Legal y Soporte</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-tusalu-teal transition-colors">Términos y Condiciones</a></li>
                <li><a href="#" className="hover:text-tusalu-teal transition-colors">Política de Privacidad</a></li>
                <li><a href="#" className="hover:text-tusalu-teal transition-colors">Soporte Técnico</a></li>
                <li><a href="#" className="hover:text-tusalu-teal transition-colors">Contacto</a></li>
              </ul>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
            <p>&copy; {new Date().getFullYear()} IMPULSO DIGITAL 2.0 S.A.S. Todos los derechos reservados.</p>
            <div className="flex gap-4 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
              <a href="#" className="hover:text-white transition-colors">Twitter</a>
              <a href="#" className="hover:text-white transition-colors">Instagram</a>
            </div>
          </div>
        </div>
      </footer>

      {/* MODAL PQRS */}
      {showPQRSModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50 rounded-t-xl">
                    <div>
                        <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                            <MessageSquareText className="w-5 h-5 text-tusalu-orange" />
                            Canal de PQRSF
                        </h2>
                        <p className="text-sm text-gray-500">Peticiones, Quejas, Reclamos, Sugerencias y Felicitaciones</p>
                    </div>
                    <button onClick={() => setShowPQRSModal(false)} className="text-gray-400 hover:text-gray-700">
                        <X className="w-6 h-6" />
                    </button>
                </div>
                
                <div className="p-6">
                    {pqrsSuccess ? (
                        <div className="text-center py-8">
                            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                <CheckCircle2 className="w-8 h-8" />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">¡Solicitud Radicada!</h3>
                            <p className="text-gray-600 mb-6">
                                Su PQRS ha sido registrada exitosamente en nuestro sistema para la IPS <strong>{pqrsForm.ipsDestino}</strong>.
                            </p>
                            <div className="bg-gray-100 p-4 rounded-lg inline-block mb-6">
                                <span className="block text-xs text-gray-500 uppercase tracking-wide">Número de Radicado</span>
                                <span className="block text-xl font-mono font-bold text-tusalu-blue">{pqrsSuccess}</span>
                            </div>
                            <p className="text-sm text-gray-500 mb-6">Hemos enviado una copia de los detalles a su correo electrónico.</p>
                            <Button onClick={resetPQRS} className="bg-tusalu-blue text-white">
                                Finalizar
                            </Button>
                        </div>
                    ) : (
                        <form onSubmit={handlePQRSSubmit} className="space-y-4">
                            <div className="bg-blue-50 border border-blue-100 p-4 rounded-lg text-sm text-blue-800 flex gap-3 mb-6">
                                <AlertCircle className="w-5 h-5 shrink-0" />
                                <p>
                                    Este canal está dispuesto para la recepción de solicitudes por parte de <strong>Pacientes</strong>, 
                                    <strong> Entidades (EPS/ARL)</strong> y <strong>Entes de Control (Supersalud, Secretarías)</strong>.
                                </p>
                            </div>

                            {/* SECCIÓN IPS DESTINO */}
                            <fieldset className="border border-gray-200 rounded-lg p-4 bg-gray-50/50 mb-4">
                                <legend className="text-sm font-bold text-tusalu-blue px-2 flex items-center gap-1">
                                    <Hospital className="w-4 h-4" /> Destinatario de la Solicitud
                                </legend>
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <label className="text-sm font-semibold text-gray-700">IPS a Contactar *</label>
                                        <select 
                                            className="w-full rounded-md border border-gray-300 p-2.5 text-sm bg-white focus:ring-2 focus:ring-tusalu-blue outline-none"
                                            value={pqrsForm.ipsDestino}
                                            onChange={handleIPSChange}
                                            required
                                        >
                                            <option value="">Seleccione una IPS...</option>
                                            {registeredIPS.map((ips, idx) => (
                                                <option key={idx} value={ips.name}>{ips.name}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-sm font-semibold text-gray-700">NIT IPS</label>
                                        <input 
                                            type="text" 
                                            className="w-full rounded-md border border-gray-300 p-2.5 text-sm bg-gray-100 font-mono text-gray-600 cursor-not-allowed"
                                            value={pqrsForm.ipsNit}
                                            readOnly
                                            placeholder="Se llena automáticamente"
                                        />
                                    </div>
                                </div>
                            </fieldset>

                            <div className="grid md:grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-sm font-semibold text-gray-700">Tipo de Solicitante *</label>
                                    <select 
                                        className="w-full rounded-md border border-gray-300 p-2.5 text-sm bg-white focus:ring-2 focus:ring-tusalu-blue outline-none"
                                        value={pqrsForm.tipoSolicitante}
                                        onChange={e => setPqrsForm({...pqrsForm, tipoSolicitante: e.target.value})}
                                    >
                                        <option value="Paciente">Paciente / Usuario / Acompañante</option>
                                        <option value="Cliente">Cliente / Particular / Empresa</option>
                                        <option value="Entidad">Entidad Responsable (EPS / ARL)</option>
                                        <option value="EnteControl">Ente de Control (Supersalud / Sec. Salud)</option>
                                    </select>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-sm font-semibold text-gray-700">Tipo de Solicitud *</label>
                                    <select 
                                        className="w-full rounded-md border border-gray-300 p-2.5 text-sm bg-white focus:ring-2 focus:ring-tusalu-blue outline-none"
                                        value={pqrsForm.tipoSolicitud}
                                        onChange={e => setPqrsForm({...pqrsForm, tipoSolicitud: e.target.value})}
                                    >
                                        <option value="Petición">Petición</option>
                                        <option value="Queja">Queja</option>
                                        <option value="Reclamo">Reclamo</option>
                                        <option value="Sugerencia">Sugerencia</option>
                                        <option value="Felicitación">Felicitación</option>
                                    </select>
                                </div>
                            </div>

                            <div className="space-y-1">
                                <label className="text-sm font-semibold text-gray-700">Nombre Completo del Peticionario / Razón Social *</label>
                                <input 
                                    type="text" 
                                    required
                                    className="w-full rounded-md border border-gray-300 p-2.5 text-sm focus:ring-2 focus:ring-tusalu-blue outline-none"
                                    value={pqrsForm.nombre}
                                    onChange={e => setPqrsForm({...pqrsForm, nombre: e.target.value})}
                                />
                            </div>

                            <div className="grid md:grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-sm font-semibold text-gray-700">Documento Peticionario / NIT *</label>
                                    <input 
                                        type="text" 
                                        required
                                        className="w-full rounded-md border border-gray-300 p-2.5 text-sm focus:ring-2 focus:ring-tusalu-blue outline-none"
                                        value={pqrsForm.documento}
                                        onChange={e => setPqrsForm({...pqrsForm, documento: e.target.value})}
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-sm font-semibold text-gray-700">Teléfono de Contacto</label>
                                    <input 
                                        type="tel" 
                                        className="w-full rounded-md border border-gray-300 p-2.5 text-sm focus:ring-2 focus:ring-tusalu-blue outline-none"
                                        value={pqrsForm.telefono}
                                        onChange={e => setPqrsForm({...pqrsForm, telefono: e.target.value})}
                                    />
                                </div>
                            </div>

                            <div className="space-y-1">
                                <label className="text-sm font-semibold text-gray-700">Correo Electrónico (Para notificaciones) *</label>
                                <input 
                                    type="email" 
                                    required
                                    className="w-full rounded-md border border-gray-300 p-2.5 text-sm focus:ring-2 focus:ring-tusalu-blue outline-none"
                                    value={pqrsForm.email}
                                    onChange={e => setPqrsForm({...pqrsForm, email: e.target.value})}
                                />
                            </div>

                            <div className="space-y-1">
                                <label className="text-sm font-semibold text-gray-700">Asunto</label>
                                <input 
                                    type="text" 
                                    className="w-full rounded-md border border-gray-300 p-2.5 text-sm focus:ring-2 focus:ring-tusalu-blue outline-none"
                                    value={pqrsForm.asunto}
                                    onChange={e => setPqrsForm({...pqrsForm, asunto: e.target.value})}
                                />
                            </div>

                            <div className="space-y-1">
                                <label className="text-sm font-semibold text-gray-700">Detalle de la Solicitud *</label>
                                <textarea 
                                    required
                                    className="w-full rounded-md border border-gray-300 p-2.5 text-sm focus:ring-2 focus:ring-tusalu-blue outline-none min-h-[120px]"
                                    placeholder="Describa los hechos, fechas y detalles relevantes..."
                                    value={pqrsForm.mensaje}
                                    onChange={e => setPqrsForm({...pqrsForm, mensaje: e.target.value})}
                                />
                            </div>

                            <div className="flex items-start gap-2 pt-2">
                                <input 
                                    type="checkbox" 
                                    id="acceptData"
                                    className="mt-1 rounded border-gray-300 text-tusalu-blue focus:ring-tusalu-blue cursor-pointer"
                                    checked={pqrsForm.aceptarDatos}
                                    onChange={e => setPqrsForm({...pqrsForm, aceptarDatos: e.target.checked})}
                                />
                                <label htmlFor="acceptData" className="text-xs text-gray-600 cursor-pointer">
                                    Autorizo el tratamiento de mis datos personales conforme a la política de protección de datos de TuSalu IPS, 
                                    para dar trámite y respuesta a mi solicitud.
                                </label>
                            </div>

                            <div className="pt-4 flex justify-end gap-3 border-t mt-4">
                                <Button type="button" variant="ghost" onClick={() => setShowPQRSModal(false)}>
                                    Cancelar
                                </Button>
                                <Button type="submit" disabled={isSubmittingPQRS} className="bg-tusalu-blue hover:bg-tusalu-blue-dark text-white gap-2">
                                    {isSubmittingPQRS ? 'Enviando...' : (
                                        <>
                                            <Send className="w-4 h-4" /> Radicar PQRS
                                        </>
                                    )}
                                </Button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </div>
      )}

      {/* MODAL MARCO LEGAL */}
      {showLegalModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
                <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50 rounded-t-xl sticky top-0 z-10">
                    <div>
                        <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                            <Scale className="w-5 h-5 text-tusalu-blue" />
                            Legalidad y Cumplimiento Normativo
                        </h2>
                        <p className="text-sm text-gray-500">Transparencia, vigilancia y normativa vigente.</p>
                    </div>
                    <button onClick={() => setShowLegalModal(false)} className="text-gray-400 hover:text-gray-700">
                        <X className="w-6 h-6" />
                    </button>
                </div>
                
                <div className="p-8 space-y-8">
                    
                    {/* Habilitación */}
                    <div className="flex flex-col md:flex-row gap-6 items-start">
                        <div className="shrink-0 w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center border-2 border-blue-100">
                             <FileBadge className="w-8 h-8 text-tusalu-blue" />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">Habilitación de Servicios de Salud</h3>
                            <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                                TuSalu App y sus módulos operan bajo los estándares de habilitación exigidos por el Ministerio de Salud y Protección Social de Colombia.
                            </p>
                            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-green-50 border border-green-200 rounded-lg">
                                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                                <span className="text-sm font-bold text-green-700">Inscrito en REPS</span>
                                <span className="text-xs text-green-600 font-mono ml-2 border-l border-green-200 pl-2">CÓDIGO: 1100100001</span>
                            </div>
                        </div>
                    </div>

                    <div className="border-t border-gray-100"></div>

                    {/* Vigilancia */}
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                            <h4 className="font-bold text-gray-800 flex items-center gap-2 mb-3">
                                <ShieldCheck className="w-5 h-5 text-tusalu-blue" /> Vigilado Supersalud
                            </h4>
                            <p className="text-sm text-gray-600">
                                Sujetos a la inspección, vigilancia y control de la Superintendencia Nacional de Salud. Garantizamos la prestación ética y segura de servicios.
                            </p>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                            <h4 className="font-bold text-gray-800 flex items-center gap-2 mb-3">
                                <Landmark className="w-5 h-5 text-tusalu-blue" /> Entes Territoriales
                            </h4>
                            <p className="text-sm text-gray-600">
                                Cumplimiento de reportes y auditorías ante las Secretarías de Salud Departamentales y Municipales.
                            </p>
                        </div>
                    </div>

                    <div className="border-t border-gray-100"></div>

                    {/* Normatividad */}
                    <div>
                        <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                             <Database className="w-5 h-5 text-gray-500" />
                             Normatividad Vigente Aplicada
                        </h3>
                        <div className="grid sm:grid-cols-2 gap-3">
                            {[
                                "Resolución 1995 de 1999 (Historia Clínica)",
                                "Resolución 839 de 2017 (Manejo de HC)",
                                "Resolución 2275 de 2023 (RIPS como soporte FEV)",
                                "Resolución 1884 de 2024 (Anexo Técnico RIPS)",
                                "Ley 1581 de 2012 (Habeas Data)",
                                "Resolución 3100 de 2019 (Habilitación)",
                                "Resolución 000165 de 2023 (Facturación Electrónica DIAN)"
                            ].map((norma, idx) => (
                                <div key={idx} className="flex items-center gap-2 p-2 hover:bg-gray-50 rounded transition-colors">
                                    <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" />
                                    <span className="text-sm text-gray-700">{norma}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="border-t border-gray-100"></div>

                    {/* Seguridad */}
                    <div className="flex items-center gap-4 bg-blue-50 p-4 rounded-lg border border-blue-100">
                        <Lock className="w-6 h-6 text-tusalu-blue shrink-0" />
                        <div>
                            <h4 className="font-bold text-blue-900 text-sm">Seguridad de la Información</h4>
                            <p className="text-xs text-blue-700 mt-1">
                                Toda la información procesada en TuSalu App está encriptada y resguardada bajo estrictos protocolos de seguridad informática, garantizando la confidencialidad del paciente.
                            </p>
                        </div>
                    </div>

                </div>
                
                <div className="p-4 bg-gray-50 border-t border-gray-100 text-center">
                    <p className="text-xs text-gray-400">
                        IMPULSO DIGITAL 2.0 S.A.S. - NIT 77.166.259-3
                    </p>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};
