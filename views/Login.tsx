import React, { useState } from 'react';
import { Button } from '../components/Button';
import { User, Lock, Loader2, Stethoscope, Building2, Users, GraduationCap, ShieldCheck, Activity, ArrowLeft } from 'lucide-react';
import { User as UserType } from '../types';

interface LoginProps {
  onLogin: (userData: { username: string; role: string; name: string }) => void;
  onBack?: () => void;
  existingUsers: UserType[];
}

export const Login: React.FC<LoginProps> = ({ onLogin, onBack, existingUsers }) => {
  const [role, setRole] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!role || !username || !password) {
      setError('Todos los campos son obligatorios, incluido el Rol.');
      return;
    }
    
    setError('');
    setIsLoading(true);

    // Validación simulada
    setTimeout(() => {
      // Buscamos un usuario que coincida en credenciales Y rol
      const foundUser = existingUsers.find(u => 
        u.username === username && 
        u.password === password &&
        (u.role === role || (role === 'ENTE DE CONTROL' && ['SSM', 'SSD'].includes(u.role))) 
        // Permitimos que SSM/SSD entren si seleccionan "ENTE DE CONTROL"
      );

      if (foundUser) {
        if (!foundUser.isActive) {
            setIsLoading(false);
            setError('El usuario se encuentra inactivo. Contacte al administrador.');
            return;
        }

        setIsLoading(false);
        onLogin({
            username: foundUser.username,
            name: `${foundUser.firstName} ${foundUser.lastName}`,
            role: foundUser.role
        });
      } else {
        setIsLoading(false);
        setError('Credenciales incorrectas o el rol seleccionado no corresponde al usuario.');
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 p-4 font-sans relative overflow-hidden">
      {/* Fondo decorativo sutil */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-tusalu-blue/20 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-tusalu-teal/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-5xl overflow-hidden flex flex-col md:flex-row relative z-10 min-h-[600px] animate-in zoom-in-95 duration-500">
        
        {/* PANEL IZQUIERDO: SELECCIÓN DE APLICACIÓN */}
        <div className="md:w-5/12 bg-gray-50 p-8 flex flex-col border-r border-gray-100">
            <div className="flex items-center gap-2 mb-8 text-slate-700">
                <ShieldCheck className="w-6 h-6" />
                <span className="font-bold text-sm tracking-wider">ACCESO SEGURO</span>
            </div>

            <div className="flex-1 flex flex-col justify-center">
                <h3 className="text-xl font-bold text-gray-800 mb-6">Seleccione Aplicación</h3>
                
                <div className="grid grid-cols-2 gap-4">
                    {/* App 1 */}
                    <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center justify-center gap-3 hover:shadow-md transition-shadow cursor-pointer group opacity-60 hover:opacity-100 grayscale hover:grayscale-0">
                        <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                            <Building2 className="w-6 h-6" />
                        </div>
                        <span className="text-xs font-bold text-gray-600 text-center">ID 2.0 S.A.S.</span>
                    </div>

                    {/* App 2: ACTIVA */}
                    <div className="bg-white p-4 rounded-xl shadow-md border-2 border-tusalu-blue flex flex-col items-center justify-center gap-3 cursor-default relative">
                        <div className="absolute -top-2 -right-2 bg-tusalu-blue text-white rounded-full p-1 shadow-sm">
                            <Activity className="w-3 h-3" />
                        </div>
                        <div className="w-12 h-12 bg-gradient-to-tr from-tusalu-blue to-tusalu-teal rounded-full flex items-center justify-center text-white">
                            <Stethoscope className="w-6 h-6" />
                        </div>
                        <span className="text-xs font-bold text-gray-800 text-center">TUSALU</span>
                    </div>

                    {/* App 3 */}
                    <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center justify-center gap-3 hover:shadow-md transition-shadow cursor-pointer group opacity-60 hover:opacity-100 grayscale hover:grayscale-0">
                        <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                            <Users className="w-6 h-6" />
                        </div>
                        <span className="text-xs font-bold text-gray-600 text-center">GESTIÓN COMUNAL</span>
                    </div>

                    {/* App 4 */}
                    <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center justify-center gap-3 hover:shadow-md transition-shadow cursor-pointer group opacity-60 hover:opacity-100 grayscale hover:grayscale-0">
                        <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                            <GraduationCap className="w-6 h-6" />
                        </div>
                        <span className="text-xs font-bold text-gray-600 text-center">TUEDU</span>
                    </div>
                </div>
            </div>

            <div className="mt-8 text-center">
                <p className="text-[10px] text-gray-400">Sistema ERP Cloud © 2025</p>
            </div>
        </div>

        {/* PANEL DERECHO: LOGIN FORM */}
        <div className="md:w-7/12 p-8 md:p-12 flex flex-col justify-center bg-white relative">
            
            {/* BOTÓN VOLVER AL INICIO */}
            <button 
                onClick={onBack}
                className="absolute top-6 left-6 p-2 text-gray-400 hover:text-tusalu-blue transition-colors rounded-full hover:bg-gray-50 flex items-center gap-1 group"
                title="Volver al inicio"
            >
                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                <span className="text-xs font-medium">Volver</span>
            </button>

            {/* Logo Header */}
            <div className="text-center mb-8 mt-4 md:mt-0">
                <div className="w-16 h-16 bg-tusalu-blue rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-tusalu-blue/30 transform rotate-3">
                    <Stethoscope className="w-8 h-8 text-white -rotate-3" />
                </div>
                <h2 className="text-3xl font-black text-tusalu-blue tracking-tight">TUSALU</h2>
                <p className="text-sm font-medium text-gray-500 uppercase tracking-widest mt-1">Gestión Clínica IPS</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 max-w-sm mx-auto w-full">
                
                {/* ROL DE USUARIO */}
                <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-500 ml-1 uppercase">Rol de Usuario</label>
                    <div className="relative">
                        <select 
                            className="w-full h-12 pl-4 pr-10 rounded-lg border-2 border-gray-200 text-sm font-medium text-gray-700 bg-white focus:border-tusalu-blue focus:ring-0 outline-none transition-all appearance-none cursor-pointer"
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                        >
                            <option value="" disabled>Seleccione su perfil...</option>
                            <option value="ADMINISTRADOR DEL SISTEMA">ADMINISTRADOR DEL SISTEMA</option>
                            <hr />
                            <optgroup label="Entidades de Salud">
                                <option value="IPS">IPS (Institución Prestadora)</option>
                                <option value="EPS">EPS (Entidad Promotora)</option>
                                <option value="ARL">ARL (Riesgos Laborales)</option>
                                <option value="PARTICULAR">PARTICULAR / INDEPENDIENTE</option>
                            </optgroup>
                            <optgroup label="Vigilancia y Control">
                                <option value="ENTE DE CONTROL">ENTES DE CONTROL (SSM / SSD)</option>
                            </optgroup>
                        </select>
                        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-gray-400">
                            <ShieldCheck className="w-5 h-5" />
                        </div>
                    </div>
                </div>

                {/* USUARIO */}
                <div className="space-y-1.5">
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Usuario"
                            className="w-full h-12 pl-10 pr-4 rounded-lg border-2 border-gray-200 text-sm font-medium focus:border-tusalu-blue focus:ring-0 outline-none transition-all"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                        />
                        <div className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                            <User className="w-5 h-5" />
                        </div>
                    </div>
                </div>

                {/* CONTRASEÑA */}
                <div className="space-y-1.5">
                    <div className="relative">
                        <input
                            type="password"
                            placeholder="Contraseña"
                            className="w-full h-12 pl-10 pr-4 rounded-lg border-2 border-gray-200 text-sm font-medium focus:border-tusalu-blue focus:ring-0 outline-none transition-all"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        <div className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                            <Lock className="w-5 h-5" />
                        </div>
                    </div>
                </div>

                {error && (
                    <div className="p-3 rounded-lg bg-red-50 text-red-600 text-xs font-semibold text-center border border-red-100 animate-pulse">
                        {error}
                    </div>
                )}

                <Button 
                    type="submit" 
                    className="w-full h-12 bg-tusalu-blue hover:bg-tusalu-blue-dark text-white font-bold rounded-lg shadow-lg shadow-tusalu-blue/30 transition-transform active:scale-95 text-base"
                    disabled={isLoading}
                >
                    {isLoading ? (
                        <div className="flex items-center justify-center gap-2">
                            <Loader2 className="w-5 h-5 animate-spin" />
                            Accediendo...
                        </div>
                    ) : (
                        'Ingresar al Sistema'
                    )}
                </Button>

                <div className="text-center">
                    <a href="#" className="text-xs font-medium text-gray-400 hover:text-tusalu-blue transition-colors">¿Olvidó sus credenciales?</a>
                </div>
            </form>
        </div>
      </div>
      
      <div className="absolute bottom-4 text-center w-full z-0 pointer-events-none">
         <p className="text-slate-500/30 text-xs font-mono">IMPULSO DIGITAL 2.0 S.A.S. • NIT 77.166.259-3</p>
      </div>
    </div>
  );
};