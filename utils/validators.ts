
/**
 * Utilidades de validación para datos fiscales y de contacto (Colombia)
 */

/**
 * Calcula el Dígito de Verificación (DV) para un NIT según la normativa DIAN.
 * @param nit Número de identificación tributaria (sin guiones ni espacios)
 * @returns El dígito de verificación como string (0-9)
 */
export const calculateVerificationDigit = (nit: string): string => {
  if (!nit || isNaN(Number(nit))) return '';
  
  const primes = [3, 7, 13, 17, 19, 23, 29, 37, 41, 43, 47, 53, 59, 67, 71];
  let sum = 0;
  
  // Recorrer el NIT de derecha a izquierda
  const nitReverse = nit.split('').reverse();
  
  for (let i = 0; i < nitReverse.length && i < primes.length; i++) {
    sum += parseInt(nitReverse[i]) * primes[i];
  }
  
  const mod = sum % 11;
  
  if (mod <= 1) {
    return mod.toString();
  } else {
    return (11 - mod).toString();
  }
};

/**
 * Valida si un formato de email es correcto.
 */
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Valida si el NIT tiene el formato correcto (solo números, longitud adecuada)
 */
export const isValidNitFormat = (nit: string): boolean => {
  const nitRegex = /^\d{5,15}$/; // Entre 5 y 15 dígitos
  return nitRegex.test(nit);
};

/**
 * Valida el formato del Código EAPB (6 caracteres alfanuméricos)
 */
export const isValidEAPBCode = (code: string): boolean => {
  const eapbRegex = /^[A-Z0-9]{6}$/;
  return eapbRegex.test(code);
};

/**
 * Valida códigos DANE (Departamento: 2 dígitos, Municipio: 3 dígitos)
 */
export const isValidDaneCode = (code: string, type: 'dept' | 'muni'): boolean => {
  if (type === 'dept') return /^\d{2}$/.test(code);
  if (type === 'muni') return /^\d{3}$/.test(code);
  return false;
};
