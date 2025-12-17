import React, { useState } from 'react';
import { Button } from '../components/Button';
import { User as UserType } from '../types';
import { 
  Search, 
  Plus, 
  Edit, 
  ArrowLeft, 
  Save, 
  CheckCircle2, 
  XCircle,
  RefreshCw,
  KeyRound,
  ShieldCheck,
  User,
  Mail,
  Building2,
  Briefcase
} from 'lucide-react';

interface UsersProps {
    users: UserType[];
    onAddUser: (user: UserType) => void;
    onUpdateUser: (user: UserType) => void;
}

export const Users: React.FC<UsersProps> = ({ users, onAddUser, onUpdateUser }) => {
  const [mode, setMode] = useState<'list' | 'create' | 'edit'>('list');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  
  const initialFormState: UserType = {
    id: '',
    username: '',
    firstName: '',
    lastName: '',
    email: '',
    role: 'IPS', // Default role
    isActive: true,
    password: ''
  };
  
  const [formData, setFormData] = useState<UserType>(initialFormState);

  // Determinar si el rol es una entidad
  const isEntityRole = (role: string) => {
    return ['IPS', 'EPS', 'ARL', 'SSM', 'SSD', 'PARTICULAR'].includes(role);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.username || !formData.firstName || !formData.role) {
      alert("Por favor complete los campos obligatorios.");
      return;
    }

    if (mode === 'create' && !formData.password) {
      alert("La contraseña es obligatoria para nuevos usuarios.");
      return;
    }

    // Verificar unicidad de usuario
    if (mode === 'create' && users.some(u => u.username === formData.username)) {
        alert("El nombre de usuario ya existe.");
        return;
    }

    if (mode === 'create') {
      const newUser = { 
        ...formData, 
        id: Date.now().toString(),
        lastLogin: 'Nunca' 
      };
      onAddUser(newUser);
    } else {
      const userToUpdate = { ...formData };
      if (!userToUpdate.password) {
          const originalUser = users.find(u => u.id === userToUpdate.id);
          if(originalUser) userToUpdate.password = originalUser.password;
      }
      onUpdateUser(userToUpdate);
    }
    
    setMode('list');
    setFormData(initialFormState);
  };

  const startEdit = () => {
    if (!selectedUserId) return;
    const user = users.find(u => u.id === selectedUserId);
    if (user) {
        setFormData({ ...user, password: '' });
        setMode('edit');
    }
  };

  const filteredUsers = users.filter(u => 
    u.username.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.firstName.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (mode === 'list') {
    return (
      <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500 h-full flex flex-col">
        {/* Encabezado */}
        <div className="flex justify-between items-center bg-white p-4 rounded-t-lg border-b border-gray-200">
          <div>
            <h2 className="text-xl font-bold text-tusalu-blue">Gestión de Accesos al Sistema</h2>
            <p className="text-sm text-gray-500">Administre las cuentas para Entidades y Administradores.</p>
          </div>
        </div>

        {/* Filtros */}
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
            <div className="flex gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                    <input 
                        type="text" 
                        placeholder="Buscar por usuario, entidad o rol..." 
                        className="w-full pl-9 rounded border border-gray-300 px-3 py-2 text-sm focus:border-tusalu-blue outline-none"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <Button onClick={() => setSearchTerm('')} variant="outline" className="border-gray-300 text-gray-600">
                    <RefreshCw className="w-4 h-4 mr-2" /> Limpiar
                </Button>
            </div>
        </div>

        {/* Tabla */}
        <div className="flex-1 bg-white border border-gray-300 rounded shadow-sm overflow-hidden flex flex-col">
            <div className="overflow-x-auto flex-1">
                <table className="w-full text-sm text-left">
                    <thead className="bg-gray-100 border-b border-gray-300 text-gray-700 font-semibold">
                        <tr>
                            <th className="px-4 py-3 border-r">Usuario</th>
                            <th className="px-4 py-3 border-r">Entidad / Nombre</th>
                            <th className="px-4 py-3 border-r">Tipo de Actor</th>
                            <th className="px-4 py-3 border-r">Contacto / Email</th>
                            <th className="px-4 py-3 border-r">Último Ingreso</th>
                            <th className="px-4 py-3 text-center w-24">Acceso</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {filteredUsers.length === 0 ? (
                            <tr>
                                <td colSpan={6} className="px-4 py-12 text-center text-gray-400">
                                    No hay usuarios registrados.
                                </td>
                            </tr>
                        ) : (
                            filteredUsers.map((user) => (
                                <tr 
                                    key={user.id} 
                                    className={`cursor-pointer hover:bg-blue-50 transition-colors ${selectedUserId === user.id ? 'bg-blue-100 ring-1 ring-inset ring-tusalu-blue' : ''}`}
                                    onClick={() => setSelectedUserId(user.id)}
                                >
                                    <td className="px-4 py-2 border-r font-medium flex items-center gap-2">
                                        {isEntityRole(user.role) ? <Building2 className="w-4 h-4 text-gray-400" /> : <User className="w-4 h-4 text-gray-400" />}
                                        {user.username}
                                    </td>
                                    <td className="px-4 py-2 border-r">{user.firstName} {user.lastName}</td>
                                    <td className="px-4 py-2 border-r">
                                        <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold border uppercase ${
                                            user.role === 'ADMINISTRADOR DEL SISTEMA' ? 'bg-purple-100 text-purple-700 border-purple-200' :
                                            'bg-blue-50 text-blue-700 border-blue-200'
                                        }`}>
                                            {user.role}
                                        </span>
                                    </td>
                                    <td className="px-4 py-2 border-r text-gray-500">{user.email || '-'}</td>
                                    <td className="px-4 py-2 border-r text-gray-500 text-xs">{user.lastLogin}</td>
                                    <td className="px-4 py-2 text-center">
                                        {user.isActive ? (
                                            <span className="text-green-600 flex justify-center" title="Habilitado"><CheckCircle2 className="w-4 h-4" /></span>
                                        ) : (
                                            <span className="text-red-500 flex justify-center" title="Bloqueado"><XCircle className="w-4 h-4" /></span>
                                        )}
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>

        {/* Acciones */}
        <div className="bg-white p-3 border border-gray-300 rounded-lg shadow-sm flex gap-3">
            <Button onClick={() => { setFormData(initialFormState); setMode('create'); }} className="bg-tusalu-blue hover:bg-tusalu-blue-dark text-white">
                <Plus className="w-4 h-4 mr-2" /> Habilitar Usuario
            </Button>
            <Button onClick={startEdit} disabled={!selectedUserId} className="bg-gray-100 hover:bg-gray-200 text-gray-800 border border-gray-300">
                <Edit className="w-4 h-4 mr-2" /> Modificar
            </Button>
            <Button disabled={!selectedUserId} className="bg-gray-100 hover:bg-gray-200 text-gray-800 border border-gray-300">
                <KeyRound className="w-4 h-4 mr-2" /> Reset Clave
            </Button>
            <div className="flex-1"></div>
            <Button disabled={!selectedUserId} className="bg-red-50 hover:bg-red-100 text-red-600 border border-red-200">
                <ShieldCheck className="w-4 h-4 mr-2" /> Bloquear Acceso
            </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-3xl mx-auto mt-4">
      <div className="flex items-center gap-4 border-b pb-4">
        <Button variant="ghost" size="icon" onClick={() => setMode('list')}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div>
          <h2 className="text-2xl font-bold text-gray-800">{mode === 'create' ? 'Habilitar Nuevo Usuario' : 'Editar Usuario'}</h2>
          <p className="text-sm text-gray-500">Configuración de roles para el ecosistema de salud.</p>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-6 bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
        
        {/* SELECCIÓN DE ROL */}
        <div className="p-4 bg-blue-50 border border-blue-100 rounded-lg">
            <label className="text-sm font-bold text-tusalu-blue block mb-2 uppercase">Tipo de Actor / Rol en el Sistema</label>
            <div className="relative">
                <ShieldCheck className="absolute left-3 top-3 h-5 w-5 text-tusalu-blue" />
                <select 
                    className="w-full pl-10 rounded-md border border-blue-200 p-2.5 text-sm font-medium focus:ring-2 focus:ring-tusalu-blue focus:border-tusalu-blue"
                    value={formData.role}
                    onChange={e => setFormData({...formData, role: e.target.value as any})}
                >
                    <option value="ADMINISTRADOR DEL SISTEMA">1. ADMINISTRADOR DEL SISTEMA</option>
                    <hr />
                    <optgroup label="2. Entidades y Actores">
                        <option value="IPS">IPS</option>
                        <option value="EPS">EPS</option>
                        <option value="ARL">ARL</option>
                        <option value="PARTICULAR">PARTICULAR</option>
                        <option value="SSM">ENTES DE CONTROL (SSM / SSD)</option>
                    </optgroup>
                </select>
            </div>
            <p className="text-xs text-gray-500 mt-2">
                * Seleccione el perfil adecuado para asignar los permisos correspondientes.
            </p>
        </div>

        <div className="grid gap-6">
            {/* DATOS DE LA CUENTA */}
            <div className="space-y-4">
                <h3 className="font-bold text-gray-700 text-sm uppercase border-b pb-1 flex items-center gap-2">
                    <KeyRound className="w-4 h-4" /> Credenciales de Acceso
                </h3>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <label className="text-xs font-semibold text-gray-600">Usuario (Login) *</label>
                        <div className="relative">
                            <User className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                            <input 
                                type="text" 
                                className="w-full pl-9 rounded border border-gray-300 p-2 text-sm"
                                placeholder={isEntityRole(formData.role) ? "Ej. ips.sanrafael" : "Ej. admin.juan"}
                                value={formData.username}
                                onChange={e => setFormData({...formData, username: e.target.value})}
                                required
                                disabled={mode === 'edit'}
                            />
                        </div>
                    </div>
                    <div className="space-y-1">
                        <label className="text-xs font-semibold text-gray-600">{mode === 'create' ? 'Contraseña *' : 'Nueva Contraseña'}</label>
                        <div className="relative">
                            <KeyRound className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                            <input 
                                type="password" 
                                className="w-full pl-9 rounded border border-gray-300 p-2 text-sm"
                                placeholder={mode === 'edit' ? 'Dejar en blanco para no cambiar' : ''}
                                value={formData.password}
                                onChange={e => setFormData({...formData, password: e.target.value})}
                                required={mode === 'create'}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* DATOS DE IDENTIFICACIÓN (Contextual según Rol) */}
            <div className="space-y-4">
                <h3 className="font-bold text-gray-700 text-sm uppercase border-b pb-1 flex items-center gap-2">
                    {isEntityRole(formData.role) ? <Building2 className="w-4 h-4" /> : <User className="w-4 h-4" />}
                    {isEntityRole(formData.role) ? 'Datos de la Entidad' : 'Datos Personales'}
                </h3>
                
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1 col-span-2">
                        <label className="text-xs font-semibold text-gray-600">
                            {isEntityRole(formData.role) ? 'Razón Social / Nombre Entidad *' : 'Nombres *'}
                        </label>
                        <input 
                            type="text" 
                            className="w-full rounded border border-gray-300 p-2 text-sm"
                            value={formData.firstName}
                            onChange={e => setFormData({...formData, firstName: e.target.value})}
                            required
                        />
                    </div>
                    
                    {isEntityRole(formData.role) ? (
                        /* Campos para Entidad */
                        <>
                            <div className="space-y-1">
                                <label className="text-xs font-semibold text-gray-600">Contacto Principal / Representante</label>
                                <div className="relative">
                                    <Briefcase className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                                    <input 
                                        type="text" 
                                        className="w-full pl-9 rounded border border-gray-300 p-2 text-sm"
                                        placeholder="Nombre del contacto"
                                        value={formData.lastName}
                                        onChange={e => setFormData({...formData, lastName: e.target.value})}
                                    />
                                </div>
                            </div>
                        </>
                    ) : (
                        /* Campos para Persona */
                        <div className="space-y-1">
                            <label className="text-xs font-semibold text-gray-600">Apellidos *</label>
                            <input 
                                type="text" 
                                className="w-full rounded border border-gray-300 p-2 text-sm"
                                value={formData.lastName}
                                onChange={e => setFormData({...formData, lastName: e.target.value})}
                                required
                            />
                        </div>
                    )}

                    <div className="space-y-1">
                        <label className="text-xs font-semibold text-gray-600">Email de Notificación</label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                            <input 
                                type="email" 
                                className="w-full pl-9 rounded border border-gray-300 p-2 text-sm"
                                value={formData.email}
                                onChange={e => setFormData({...formData, email: e.target.value})}
                            />
                        </div>
                    </div>
                </div>
            </div>

            <div className="space-y-4">
                <div className="space-y-1">
                    <label className="text-xs font-semibold text-gray-600">Estado de la Cuenta</label>
                    <select 
                        className="w-full rounded border border-gray-300 p-2 text-sm"
                        value={formData.isActive ? 'true' : 'false'}
                        onChange={e => setFormData({...formData, isActive: e.target.value === 'true'})}
                    >
                        <option value="true">Activo - Acceso Permitido</option>
                        <option value="false">Inactivo - Acceso Bloqueado</option>
                    </select>
                </div>
            </div>
        </div>

        <div className="flex justify-end gap-3 pt-6 border-t mt-2">
          <Button type="button" variant="outline" onClick={() => setMode('list')}>
            Cancelar
          </Button>
          <Button type="submit" className="bg-tusalu-blue hover:bg-tusalu-blue-dark text-white gap-2 px-6">
            <Save className="w-4 h-4" />
            {mode === 'create' ? 'Crear Usuario' : 'Guardar Cambios'}
          </Button>
        </div>
      </form>
    </div>
  );
};