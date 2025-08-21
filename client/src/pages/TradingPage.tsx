import React, { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { apiRequest, queryClient } from '../lib/queryClient';

interface CryptoPrice {
  price: number;
  change24h: number;
  symbol: string;
  name: string;
}

interface PricesResponse {
  [key: string]: CryptoPrice;
}

interface PortfolioItem {
  cryptoId: string;
  balance: string;
}

export default function TradingPage() {
  const [selectedPair, setSelectedPair] = useState('PABLEX/USDT');
  const [lastManualUpdate, setLastManualUpdate] = useState<Date>(new Date());

  // Query para precios - SIN refetch automático
  const { data: prices, isLoading: pricesLoading, refetch: refetchPrices } = useQuery<PricesResponse>({
    queryKey: ['/api/prices'],
    queryFn: () => apiRequest('/api/prices'),
    staleTime: 30000, // 30 segundos
    refetchInterval: false, // SIN actualizaciones automáticas
  });

  // Query para portfolio
  const { data: portfolio, isLoading: portfolioLoading } = useQuery<PortfolioItem[]>({
    queryKey: ['/api/portfolio'],
    queryFn: () => apiRequest('/api/portfolio'),
    staleTime: 60000, // 1 minuto
    refetchInterval: false, // SIN actualizaciones automáticas
  });

  // Mutación para actualizar precios manualmente
  const updatePricesMutation = useMutation({
    mutationFn: () => apiRequest('/api/prices?manual=true&t=' + Date.now()),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/prices'] });
      setLastManualUpdate(new Date());
      console.log('✅ Precios actualizados manualmente');
    },
    onError: (error) => {
      console.error('❌ Error actualizando precios:', error);
    }
  });

  const cryptos = [
    { id: 'pablex', name: 'Pablex Token', symbol: 'PABLEX', native: true },
    { id: 'bitcoin', name: 'Bitcoin', symbol: 'BTC', native: false },
    { id: 'ethereum', name: 'Ethereum', symbol: 'ETH', native: false },
    { id: 'bnb', name: 'BNB', symbol: 'BNB', native: false },
    { id: 'usdt', name: 'Tether USD', symbol: 'USDT', native: false },
    { id: 'litecoin', name: 'Litecoin', symbol: 'LTC', native: false },
  ];

  const handleManualUpdate = () => {
    console.log('🔄 Usuario solicitó actualización manual de precios...');
    updatePricesMutation.mutate();
  };

  if (pricesLoading || portfolioLoading) {
    return (
      <div className="min-h-screen bg-[#0b0e11] text-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#f0b90b] mx-auto mb-4"></div>
          <p>Cargando plataforma de trading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0b0e11] text-white">
      {/* Header */}
      <header className="border-b border-[#2b3139] bg-[#181a20] py-4 px-6">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-8">
            <h1 className="text-2xl font-bold text-[#f0b90b]">Pablex Exchange</h1>
            <nav className="flex gap-6">
              <span className="text-white font-medium border-b-2 border-[#f0b90b] pb-1">Trading</span>
              <span className="text-[#848e9c] hover:text-white cursor-pointer">Portfolio</span>
              <span className="text-[#848e9c] hover:text-white cursor-pointer">Historial</span>
            </nav>
          </div>
          
          <div className="flex items-center gap-4">
            <button
              onClick={handleManualUpdate}
              disabled={updatePricesMutation.isPending}
              className="bg-[#f0b90b] text-black hover:bg-[#d4a007] font-semibold px-4 py-2 rounded disabled:opacity-50"
            >
              {updatePricesMutation.isPending ? '🔄 Actualizando...' : '🔄 Actualizar Precios'}
            </button>
            
            <div className="text-sm text-[#848e9c]">
              Última actualización: {lastManualUpdate.toLocaleTimeString()}
            </div>
            
            <div className="bg-[#0ecb81] text-white px-2 py-1 rounded text-xs font-semibold">
              LIVE
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Market Overview */}
          <div className="lg:col-span-2">
            <div className="bg-[#181a20] border border-[#2b3139] rounded-xl p-6">
              <div className="mb-6">
                <h3 className="text-[#f0b90b] flex items-center gap-2 font-semibold text-lg">
                  📈 Mercado de Criptomonedas
                  <span className="text-xs bg-[#f0b90b] text-black px-2 py-1 rounded">
                    ACTUALIZACIÓN MANUAL
                  </span>
                </h3>
              </div>
              <div>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                  {cryptos.map(crypto => {
                    const price = prices?.[crypto.id];
                    if (!price) return null;

                    return (
                      <div
                        key={crypto.id}
                        className={`p-4 rounded-lg transition-all duration-200 hover:transform hover:-translate-y-1 cursor-pointer ${
                          crypto.native
                            ? 'bg-gradient-to-br from-[#2b1810] to-[#1e2329] border-2 border-[#f0b90b]'
                            : 'bg-[#1e2329] border border-[#2b3139] hover:border-[#f0b90b]'
                        }`}
                        onClick={() => setSelectedPair(`${crypto.symbol}/USDT`)}
                      >
                        {crypto.native && (
                          <div className="text-xs bg-[#f0b90b] text-black px-2 py-1 rounded mb-2 font-bold">
                            TOKEN NATIVO
                          </div>
                        )}
                        
                        <div className="flex items-center gap-3 mb-3">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                            crypto.native ? 'bg-[#f0b90b] text-black' : 'bg-[#3d4651] text-white'
                          }`}>
                            {crypto.symbol.charAt(0)}
                          </div>
                          <div>
                            <div className="font-semibold text-white">{crypto.name}</div>
                            <div className="text-[#848e9c] text-xs">{crypto.symbol}</div>
                          </div>
                        </div>

                        <div className="text-xl font-bold text-white mb-2">
                          ${typeof price.price === 'number' 
                            ? price.price.toLocaleString('en-US', {
                                minimumFractionDigits: price.price < 1 ? 4 : 2,
                                maximumFractionDigits: price.price < 1 ? 4 : 2
                              })
                            : price.price}
                        </div>

                        <div className="flex items-center gap-2">
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                            price.change24h >= 0 
                              ? 'bg-[#0ecb81]/20 text-[#0ecb81]' 
                              : 'bg-[#f6465d]/20 text-[#f6465d]'
                          }`}>
                            {price.change24h >= 0 ? '↗' : '↘'}
                          </div>
                          <span className={`font-semibold ${
                            price.change24h >= 0 ? 'text-[#0ecb81]' : 'text-[#f6465d]'
                          }`}>
                            {price.change24h >= 0 ? '+' : ''}{price.change24h.toFixed(2)}%
                          </span>
                          <span className="text-[#848e9c] text-xs">24h</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Trading Panel */}
          <div>
            <div className="bg-[#181a20] border border-[#2b3139] rounded-xl p-6">
              <div className="mb-6">
                <h3 className="text-[#f0b90b] font-semibold text-lg">
                  🔄 Trading: {selectedPair}
                </h3>
              </div>
              <div>
                <div className="space-y-4">
                  {/* Precio actual */}
                  <div className="text-center p-4 bg-[#1e2329] rounded-lg">
                    <div className="text-2xl font-bold text-[#0ecb81] mb-1">
                      ${prices?.pablex?.price ? prices.pablex.price.toFixed(4) : '0.0120'}
                    </div>
                    <div className="text-[#848e9c] text-sm">Precio actual PABLEX</div>
                  </div>

                  {/* Formularios de compra/venta */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-[#0ecb81]/10 p-3 rounded border border-[#0ecb81]/30">
                      <h4 className="text-[#0ecb81] font-semibold mb-2 text-sm">COMPRAR</h4>
                      <input 
                        type="number" 
                        placeholder="Cantidad"
                        className="w-full bg-[#2b3139] border border-[#373a41] rounded px-2 py-1 text-sm text-white"
                      />
                      <button className="w-full mt-2 bg-[#0ecb81] hover:bg-[#0aad6a] text-white text-xs py-1 rounded px-2">
                        Comprar PABLEX
                      </button>
                    </div>
                    
                    <div className="bg-[#f6465d]/10 p-3 rounded border border-[#f6465d]/30">
                      <h4 className="text-[#f6465d] font-semibold mb-2 text-sm">VENDER</h4>
                      <input 
                        type="number" 
                        placeholder="Cantidad"
                        className="w-full bg-[#2b3139] border border-[#373a41] rounded px-2 py-1 text-sm text-white"
                      />
                      <button className="w-full mt-2 bg-[#f6465d] hover:bg-[#d73946] text-white text-xs py-1 rounded px-2">
                        Vender PABLEX
                      </button>
                    </div>
                  </div>

                  {/* Información del portfolio */}
                  {portfolio && portfolio.length > 0 && (
                    <div className="bg-[#1e2329] p-3 rounded">
                      <h4 className="text-[#f0b90b] font-semibold mb-2 text-sm">Mi Portfolio</h4>
                      {portfolio.slice(0, 3).map((item: any) => (
                        <div key={item.cryptoId} className="flex justify-between items-center py-1">
                          <span className="text-[#848e9c] text-xs">{item.cryptoId}</span>
                          <span className="text-white text-xs">{parseFloat(item.balance).toFixed(4)}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Información adicional */}
        <div className="mt-6 bg-[#181a20] border border-[#2b3139] rounded-xl p-6">
          <div className="p-6">
            <div className="text-center">
              <h3 className="text-[#f0b90b] text-xl font-bold mb-3">
                🚀 Pablex Exchange - Optimizado para Rendimiento
              </h3>
              <p className="text-[#848e9c] mb-4">
                Sistema de trading profesional sin actualizaciones automáticas para máximo rendimiento.
                Los precios se actualizan solo cuando presionas el botón de actualización.
              </p>
              <div className="flex justify-center items-center gap-4 text-sm text-[#848e9c]">
                <span>✅ Sin peticiones automáticas</span>
                <span>✅ Actualización manual controlada</span>
                <span>✅ Rendimiento optimizado</span>
                <span>✅ Listo para producción</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}