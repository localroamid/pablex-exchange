// Configuración de entorno para la app
export const environment = {
  production: true,
  apiUrl: 'https://a24c21a6-cc5b-45e6-b3b6-ad8be9e13700-00-9lf33bh59n6q.global.replit.dev'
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