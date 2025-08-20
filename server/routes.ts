import type { Express } from "express";
import { createServer, type Server } from "http";

export async function registerRoutes(app: Express): Promise<Server> {
  console.log('🚀 Iniciando servidor Pablex sin autenticación');
  
  // API simple para precios de criptomonedas (datos mock)
  app.get('/api/prices', (req, res) => {
    const mockPrices = {
      BTC: { price: 45230, change24h: 2.5 },
      ETH: { price: 2890, change24h: 1.8 },
      LTC: { price: 180, change24h: -0.3 }
    };
    res.json(mockPrices);
  });

  // API para el estado de la aplicación
  app.get('/api/status', (req, res) => {
    res.json({ 
      status: 'online',
      message: 'Pablex Exchange funcionando correctamente',
      version: '1.0.0',
      features: ['trading', 'wallet', 'history']
    });
  });

  // Remover TODAS las rutas de autenticación problemáticas
  console.log('✅ Servidor configurado sin autenticación');

  const httpServer = createServer(app);
  return httpServer;
}