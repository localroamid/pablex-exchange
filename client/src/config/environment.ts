// Configuración de entorno para la app
export const environment = {
  production: true,
  apiUrl: 'https://1d69d0e7-4b5f-4c41-a529-3622ce38c16c-00-1cb24m7n1ud0c.janeway.replit.dev'
};

// Función para detectar si estamos en móvil o web
export function getApiBaseUrl(): string {
  // Si estamos en Capacitor (app móvil), usar la URL de Replit
  if ((window as any).Capacitor) {
    return environment.apiUrl;
  }
  
  // Si estamos en web, usar URL relativa
  return '';
}