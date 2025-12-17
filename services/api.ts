import { Patient, User } from '../types';

// URL de la API. En producción, esta ruta relativa busca el archivo en la misma carpeta del build.
// Si estás desarrollando localmente y el backend está en otro puerto (ej. XAMPP), cambia esto a 'http://localhost/tu_carpeta/api.php'
const API_URL = './api.php'; 

// --- HELPER PARA PETICIONES ---
const fetchFromApi = async (action: string, method = 'GET', payload?: any) => {
    try {
        const options: RequestInit = {
            method,
            headers: { 'Content-Type': 'application/json' },
        };
        
        if (payload) {
            // Empaquetamos los datos en una estructura estándar
            options.body = JSON.stringify({ action, data: payload });
        }
        
        // Construimos la URL
        const url = method === 'GET' ? `${API_URL}?action=${action}` : API_URL;
        
        const response = await fetch(url, options);
        
        // Verificación crítica: Asegurar que lo que devuelve el servidor es JSON
        const contentType = response.headers.get("content-type");
        if (!response.ok) {
            console.error(`API HTTP Error: ${response.status}`);
            return null;
        }
        if (!contentType || !contentType.includes("application/json")) {
             console.warn(`API devolvió contenido no JSON (posiblemente HTML de error o 404 local).`);
             return null;
        }

        const result = await response.json();
        
        if (!result.success) {
            console.error(`API Error Lógico: ${result.message}`);
            return null;
        }
        
        return result;
    } catch (error) {
        console.error(`Error de red o conexión al Backend (${action}):`, error);
        return null; 
    }
};

// --- SERVICIO PRINCIPAL ---
export const apiService = {
  // --- USUARIOS ---
  getUsers: async (): Promise<User[]> => {
    const apiResult = await fetchFromApi('getUsers');
    
    // Si la API responde correctamente, usamos esos datos.
    if (apiResult && apiResult.data) {
        return apiResult.data;
    }
    
    // Si la API falla (ej. entorno local sin PHP), retornamos array vacío para que App.tsx use el fallback de emergencia
    // o maneje el estado vacío. No simulamos datos persistentes si se pide "Base de Datos Real".
    return [];
  },

  createUser: async (user: User): Promise<boolean> => {
    const apiResult = await fetchFromApi('createUser', 'POST', user);
    return !!apiResult;
  },

  updateUser: async (user: User): Promise<boolean> => {
    const apiResult = await fetchFromApi('updateUser', 'POST', user);
    return !!apiResult;
  },

  // --- PACIENTES ---
  getPatients: async (): Promise<Patient[]> => {
    const apiResult = await fetchFromApi('getPatients');
    if (apiResult && apiResult.data) {
        return apiResult.data;
    }
    return [];
  },

  createPatient: async (patient: Patient): Promise<boolean> => {
    const apiResult = await fetchFromApi('createPatient', 'POST', patient);
    return !!apiResult;
  },

  updatePatient: async (patient: Patient): Promise<boolean> => {
    const apiResult = await fetchFromApi('updatePatient', 'POST', patient);
    return !!apiResult;
  }
};
