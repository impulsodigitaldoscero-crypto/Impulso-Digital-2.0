
export interface Message {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: Date;
  isStreaming?: boolean;
}

export interface IpsConfig {
  nit: string;
  name: string;
  logoUrl?: string;
  address: string;
  phone: string;
  email: string;
  city: string;
  // Nuevos campos para el Gerente
  managerName?: string;
  managerPhotoUrl?: string;
}

export interface VitalRecord {
  date: string;
  value: number;
  unit: string;
}

export interface HealthMetric {
  id: string;
  name: string;
  currentValue: number;
  unit: string;
  status: 'normal' | 'warning' | 'critical';
  history: VitalRecord[];
  color: string;
}

export interface Medication {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  nextDose: string;
}

export interface Appointment {
  id: string;
  doctorName: string;
  specialty: string;
  date: string;
  time: string;
  reason: string;
  status: 'Agendada' | 'Cumplida' | 'Cancelada';
}

export interface InvoiceItem {
  id: string;
  code: string;
  description: string;
  quantity: number;
  unitValue: number;
  total: number;
}

export interface Invoice {
  id: string;
  number: string;
  date: string;
  dueDate: string;
  patientName: string;
  patientDoc: string;
  entityName: string;
  items: InvoiceItem[];
  subtotal: number;
  copay: number;
  total: number;
  status: string;
}

export interface Patient {
  id: string;
  // Datos Básicos
  nhc?: string; // No. Historia Clínica (Calculado)
  documentType: string;
  documentNumber: string;
  firstName: string;
  secondName?: string;
  lastName: string;
  secondLastName?: string;
  birthDate: string;
  age?: string; // Calculada
  gender: 'M' | 'F' | 'O';
  civilStatus?: string;
  bloodType?: string;
  expeditionDate?: string;
  educationLevel?: string;
  occupation?: string;
  populationGroup?: string;
  disability?: string;
  sisben?: string;

  // Ubicación
  country?: string;
  department?: string;
  municipality?: string;
  zone?: 'Urbana' | 'Rural';
  address?: string;
  neighborhood?: string;
  phone?: string;
  cellphone?: string; // Celular
  email?: string;

  // Afiliación
  eps?: string;
  regimen?: string;
  affiliationState?: string;
  affiliationDate?: string;

  // Contacto Emergencia
  emergencyName?: string;
  emergencyRelation?: string;
  emergencyPhone?: string;

  // Sistema
  status: 'Activo' | 'Inactivo';
  dataConsent?: boolean;
}

export interface Professional {
  id: string;
  documentType: string;
  documentNumber: string;
  firstName: string;
  lastName: string;
  specialty: string;
  medicalRegistry: string;
  position?: string;
  phone?: string;
  email?: string;
  scheduleStart?: string;
  scheduleEnd?: string;
  workDays?: string;
  status: 'Activo' | 'Inactivo';
}

export interface Entity {
  id: string;
  // Grupo A: Identificación
  entityType: 'EPS' | 'ARL' | 'Prepagada' | 'Particular' | 'Otro';
  documentType: string;
  nit: string;
  verificationDigit?: string;
  name: string; // Razón Social
  commercialName?: string;
  fiscalRegime?: string;
  
  // Grupo B: Codificación Salud
  code: string; // Código EAPB
  branchCode?: string;
  daneDept?: string;
  daneMuni?: string;
  address?: string;
  phone?: string;
  emailFev?: string; // Email Recepción FEV

  // Grupo C: Reglas de Negocio
  ripsRegulation: 'PLANO' | 'JSON'; // Normativa RIPS
  digitalSupports: boolean;
  
  // Metadatos
  contractStatus?: string; // Vigente, Vencido, etc.
  status: 'Activa' | 'Inactiva';
}

export interface CupsService {
  id: string;
  code: string;
  name: string;
  description?: string;
  category?: string;
  baseValue?: number;
  status: 'Activo' | 'Inactivo';
}

export type UserRole = 
  | 'ADMINISTRADOR DEL SISTEMA' 
  | 'IPS' 
  | 'EPS' 
  | 'ARL' 
  | 'PARTICULAR' 
  | 'SSM' // Secretaría de Salud Municipal
  | 'SSD'; // Secretaría de Salud Departamental

export interface User {
  id: string;
  username: string;
  firstName: string;
  lastName: string;
  email?: string;
  role: UserRole;
  isActive: boolean;
  lastLogin?: string;
  password?: string; // Solo para manejo de formularios y demo
}

export interface AuditLog {
  id: string;
  userId: string;
  userName: string;
  timestamp: string;
  module: string;
  action: string;
  tableAffected?: string;
  recordId?: string;
  description: string;
  ipAddress: string;
  changes?: {
    before?: any;
    after?: any;
  };
}

// Interfaces para órdenes médicas
export interface PrescriptionItem {
  id: string;
  medication: string; // Nombre genérico / comercial
  dosage: string; // Ej: 500mg
  frequency: string; // Ej: Cada 8 horas
  duration: string; // Ej: 5 días
  route: string; // Oral, Intravenosa, etc.
  quantity: number; // Cantidad a dispensar
  observations?: string;
}

export interface OrderItem {
  id: string;
  type: 'Laboratorio' | 'Imagenología' | 'Procedimiento' | 'Interconsulta' | 'Incapacidad';
  code?: string; // Código CUPS si aplica
  description: string;
  justification: string;
  priority: 'Rutinaria' | 'Prioritaria' | 'Urgente';
}

export interface DiagnosisItem {
  code: string;
  name: string;
  type: 'Principal' | 'Relacionado';
}

export interface CupsItem {
  code: string;
  name: string;
}

export interface MedicalRecord {
  id: string;
  patientId: string;
  patientName: string;
  patientDoc: string;
  professionalName: string;
  date: string;
  attentionType: 'Consulta' | 'Urgencia' | 'Control' | 'Procedimiento';
  vitals: {
    bp: string;
    hr: string;
    rr: string;
    temp: string;
    weight: string;
    height: string;
  };
  reason: string;
  currentIllness: string;
  physicalExam: string;
  diagnosis: string; // Diagnóstico principal en formato texto para compatibilidad
  diagnoses?: DiagnosisItem[]; // Lista detallada de diagnósticos (hasta 10)
  cups?: CupsItem[]; // Lista de procedimientos seleccionados
  analysis: string;
  treatmentPlan: string;
  // Nuevos campos para órdenes
  prescriptions?: PrescriptionItem[];
  orders?: OrderItem[];
  status: 'Abierta' | 'Cerrada';
}

export interface Supply {
  id: string;
  code: string;
  name: string;
  type: 'Medicamento' | 'Insumo' | 'Equipo';
  stock: number;
  minStock: number;
  unit: string;
  expirationDate?: string;
  batch?: string;
  status: 'Disponible' | 'Agotado' | 'Vencido';
}

export enum ViewState {
  DASHBOARD = 'DASHBOARD',
  CHAT = 'CHAT',
  PATIENTS = 'PATIENTS',
  PROFESSIONALS = 'PROFESSIONALS',
  VITALS = 'VITALS',
  MEDICATIONS = 'MEDICATIONS',
  MEDICAL_RECORDS = 'MEDICAL_RECORDS',
  APPOINTMENTS = 'APPOINTMENTS',
  BILLING = 'BILLING',
  REPORTS = 'REPORTS',
  SETTINGS = 'SETTINGS',
  CUPS = 'CUPS',
  ENTITIES = 'ENTITIES',
  USERS = 'USERS',
  AUDIT = 'AUDIT',
  RIPS = 'RIPS',
  INVENTORY = 'INVENTORY',
  ADMINISTRATION = 'ADMINISTRATION',
}
