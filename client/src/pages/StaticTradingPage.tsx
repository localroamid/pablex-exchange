import React, { useState } from 'react';

// Página completamente estática - solo actualiza manualmente
export default function StaticTradingPage() {
  const [prices, setPrices] = useState({
    pablex: { price: 0.012, change24h: 0, symbol: 'PABLEX', name: 'Pablex Token' },
    bitcoin: { price: 114230, change24h: 1.2, symbol: 'BTC', name: 'Bitcoin' },
    ethereum: { price: 4326, change24h: 0.8, symbol: 'ETH', name: 'Ethereum' },
    bnb: { price: 868, change24h: -0.3, symbol: 'BNB', name: 'BNB' },
    usdt: { price: 1.0, change24h: 0.0, symbol: 'USDT', name: 'Tether USD' },
    litecoin: { price: 115, change24h: 0.5, symbol: 'LTC', name: 'Litecoin' }
  });
  
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [loading, setLoading] = useState(false);

  const cryptos = [
    { id: 'bitcoin', name: 'Bitcoin', symbol: 'BTC' },
    { id: 'ethereum', name: 'Ethereum', symbol: 'ETH' }, 
    { id: 'litecoin', name: 'Litecoin', symbol: 'LTC' },
    { id: 'bnb', name: 'BNB', symbol: 'BNB' },
    { id: 'usdt', name: 'Tether USD', symbol: 'USDT' },
    { id: 'pablex', name: 'Pablex Token', symbol: 'PABLEX' },
  ];

  // Función manual para actualizar precios
  const updatePrices = async () => {
    setLoading(true);
    try {
      console.log('🔄 Actualizando precios manualmente...');
      const response = await fetch('/api/prices?manual=true');
      if (response.ok) {
        const data = await response.json();
        setPrices(data);
        setLastUpdate(new Date());
        console.log('✅ Precios actualizados:', data.bitcoin?.price);
      }
    } catch (error) {
      console.error('❌ Error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
      padding: '20px', 
      backgroundColor: '#0b0e11', 
      color: '#eaecef', 
      minHeight: '100vh',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        
        {/* Header */}
        <header style={{ marginBottom: '30px', textAlign: 'center' }}>
          <h1 style={{ 
            color: '#f0b90b', 
            fontSize: '36px', 
            margin: '0 0 15px 0',
            fontWeight: '800'
          }}>
            Pablex Exchange
          </h1>
          <p style={{ 
            fontSize: '18px', 
            color: '#848e9c',
            margin: '0 0 20px 0'
          }}>
            Plataforma de Trading Optimizada - Sin Peticiones Automáticas
          </p>
          
          {/* Botón de actualización manual */}
          <button
            onClick={updatePrices}
            disabled={loading}
            style={{
              backgroundColor: loading ? '#3d4651' : '#f0b90b',
              color: loading ? '#848e9c' : '#0b0e11',
              border: 'none',
              padding: '12px 24px',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'all 0.2s ease'
            }}
            onMouseOver={(e) => {
              if (!loading) {
                e.currentTarget.style.backgroundColor = '#e6a509';
                e.currentTarget.style.transform = 'scale(1.05)';
              }
            }}
            onMouseOut={(e) => {
              if (!loading) {
                e.currentTarget.style.backgroundColor = '#f0b90b';
                e.currentTarget.style.transform = 'scale(1)';
              }
            }}
          >
            {loading ? '🔄 Actualizando...' : '🔄 Actualizar Precios'}
          </button>
        </header>
        
        {/* Status */}
        <div style={{ 
          marginBottom: '30px', 
          padding: '16px',
          backgroundColor: '#181a20',
          border: '1px solid #2b3139',
          borderRadius: '10px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '14px', color: '#848e9c', marginBottom: '8px' }}>
            Última actualización: {lastUpdate.toLocaleTimeString()}
          </div>
          <div style={{ 
            fontSize: '12px', 
            color: loading ? '#f0b90b' : '#0ecb81',
            fontWeight: '500'
          }}>
            {loading ? 'Cargando datos en tiempo real...' : '✅ Sistema optimizado - Sin peticiones automáticas'}
          </div>
        </div>

        {/* Grid de criptomonedas */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '24px' 
        }}>
          {cryptos.map(crypto => {
            const price = prices[crypto.id as keyof typeof prices];
            if (!price) return null;

            return (
              <div 
                key={crypto.id}
                style={{
                  backgroundColor: '#181a20',
                  border: crypto.id === 'pablex' ? '3px solid #f0b90b' : '1px solid #2b3139',
                  borderRadius: '16px',
                  padding: '24px',
                  position: 'relative',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.boxShadow = '0 8px 25px rgba(240, 185, 11, 0.15)';
                  e.currentTarget.style.borderColor = '#f0b90b';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.borderColor = crypto.id === 'pablex' ? '#f0b90b' : '#2b3139';
                }}
              >
                {/* Token nativo badge */}
                {crypto.id === 'pablex' && (
                  <div style={{
                    position: 'absolute',
                    top: '12px',
                    right: '12px',
                    backgroundColor: '#f0b90b',
                    color: '#0b0e11',
                    fontSize: '10px',
                    fontWeight: '700',
                    padding: '4px 8px',
                    borderRadius: '12px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px'
                  }}>
                    NATIVO
                  </div>
                )}

                {/* Header con icono y nombre */}
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '16px', 
                  marginBottom: '20px' 
                }}>
                  <div style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    backgroundColor: crypto.id === 'pablex' ? '#f0b90b' : '#3d4651',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '20px',
                    fontWeight: '800',
                    color: crypto.id === 'pablex' ? '#0b0e11' : '#eaecef',
                    boxShadow: crypto.id === 'pablex' ? '0 4px 12px rgba(240, 185, 11, 0.3)' : 'none'
                  }}>
                    {crypto.symbol.charAt(0)}
                  </div>
                  <div>
                    <div style={{ 
                      fontWeight: '700', 
                      fontSize: '18px',
                      color: '#eaecef',
                      marginBottom: '2px'
                    }}>
                      {crypto.name}
                    </div>
                    <div style={{ 
                      fontSize: '13px', 
                      color: '#848e9c',
                      fontWeight: '600',
                      letterSpacing: '0.5px'
                    }}>
                      {crypto.symbol}
                    </div>
                  </div>
                </div>

                {/* Precio */}
                <div style={{ 
                  fontSize: '28px', 
                  fontWeight: '800', 
                  marginBottom: '12px',
                  color: '#eaecef',
                  lineHeight: '1.2'
                }}>
                  ${typeof price.price === 'number' ? 
                    price.price.toLocaleString('en-US', {
                      minimumFractionDigits: price.price < 1 ? 4 : 2,
                      maximumFractionDigits: price.price < 1 ? 4 : 2
                    }) : 
                    price.price
                  }
                </div>

                {/* Cambio 24h */}
                <div style={{ 
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  marginBottom: '16px'
                }}>
                  <div style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    backgroundColor: price.change24h >= 0 ? 'rgba(14, 203, 129, 0.2)' : 'rgba(246, 70, 93, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '12px'
                  }}>
                    {price.change24h >= 0 ? '↗' : '↘'}
                  </div>
                  <span style={{
                    fontSize: '16px', 
                    fontWeight: '700',
                    color: price.change24h >= 0 ? '#0ecb81' : '#f6465d'
                  }}>
                    {price.change24h >= 0 ? '+' : ''}{price.change24h.toFixed(2)}%
                  </span>
                  <span style={{ fontSize: '12px', color: '#848e9c' }}>
                    24h
                  </span>
                </div>

                {/* Información adicional para PABLEX */}
                {crypto.id === 'pablex' && (
                  <div style={{ 
                    marginTop: '16px',
                    padding: '12px',
                    backgroundColor: 'rgba(240, 185, 11, 0.1)',
                    border: '1px solid rgba(240, 185, 11, 0.3)',
                    borderRadius: '8px',
                    fontSize: '13px',
                    color: '#f0b90b',
                    textAlign: 'center',
                    fontWeight: '600',
                    lineHeight: '1.4'
                  }}>
                    Token oficial de la plataforma Pablex Exchange
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Footer con información */}
        <div style={{
          marginTop: '50px',
          padding: '24px',
          backgroundColor: '#181a20',
          border: '1px solid #2b3139',
          borderRadius: '16px',
          textAlign: 'center'
        }}>
          <h3 style={{
            color: '#f0b90b',
            fontSize: '20px',
            margin: '0 0 16px 0',
            fontWeight: '700'
          }}>
            Sistema Optimizado
          </h3>
          <div style={{
            fontSize: '14px',
            color: '#848e9c',
            lineHeight: '1.6',
            maxWidth: '600px',
            margin: '0 auto'
          }}>
            <p style={{ margin: '0 0 12px 0' }}>
              ✅ <strong>Sin peticiones automáticas</strong> - Solo actualiza cuando lo solicites
            </p>
            <p style={{ margin: '0 0 12px 0' }}>
              ⚡ <strong>Rendimiento optimizado</strong> - Reduce la carga del servidor
            </p>
            <p style={{ margin: '0' }}>
              🔄 <strong>Control total</strong> - Actualiza los precios manualmente cuando necesites
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}