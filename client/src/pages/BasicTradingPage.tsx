import React, { useState, useEffect } from 'react';

interface Price {
  price: number;
  change24h: number;
  symbol: string;
  name: string;
}

interface Prices {
  [key: string]: Price;
}

// Página completamente básica sin React Query ni dependencias complejas
export default function BasicTradingPage() {
  const [prices, setPrices] = useState<Prices>({});
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());
  const [loading, setLoading] = useState(true);

  const cryptos = [
    { id: 'bitcoin', name: 'Bitcoin', symbol: 'BTC' },
    { id: 'ethereum', name: 'Ethereum', symbol: 'ETH' }, 
    { id: 'litecoin', name: 'Litecoin', symbol: 'LTC' },
    { id: 'bnb', name: 'BNB', symbol: 'BNB' },
    { id: 'usdt', name: 'Tether', symbol: 'USDT' },
    { id: 'pablex', name: 'Pablex Token', symbol: 'PABLEX' },
  ];

  // Solo una función para cargar precios
  const loadPrices = async () => {
    try {
      const response = await fetch('/api/prices');
      if (response.ok) {
        const data = await response.json();
        setPrices(data);
        setLastUpdate(new Date());
        console.log('✅ Precios cargados:', data.bitcoin?.price);
      }
    } catch (error) {
      console.error('❌ Error cargando precios:', error);
    } finally {
      setLoading(false);
    }
  };

  // Cargar solo una vez al inicio
  useEffect(() => {
    loadPrices();
  }, []);

  // Actualizar cada 15 segundos (más conservador)
  useEffect(() => {
    const interval = setInterval(() => {
      loadPrices();
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div style={{ 
        padding: '40px', 
        backgroundColor: '#0b0e11', 
        color: '#eaecef', 
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{
            width: '48px',
            height: '48px',
            border: '4px solid #f0b90b',
            borderTop: '4px solid transparent',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 20px'
          }}></div>
          <div style={{ fontSize: '18px' }}>Cargando Pablex...</div>
        </div>
        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div style={{ 
      padding: '20px', 
      backgroundColor: '#0b0e11', 
      color: '#eaecef', 
      minHeight: '100vh',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <div style={{ 
        maxWidth: '1200px', 
        margin: '0 auto'
      }}>
        <header style={{ marginBottom: '30px', textAlign: 'center' }}>
          <h1 style={{ 
            color: '#f0b90b', 
            fontSize: '32px', 
            margin: '0 0 10px 0',
            fontWeight: '700'
          }}>
            🚀 Pablex Exchange
          </h1>
          <p style={{ 
            fontSize: '16px', 
            color: '#848e9c',
            margin: '0'
          }}>
            Plataforma de Trading de Criptomonedas
          </p>
        </header>
        
        <div style={{ 
          marginBottom: '20px', 
          padding: '12px 16px',
          backgroundColor: '#181a20',
          border: '1px solid #2b3139',
          borderRadius: '8px',
          textAlign: 'center'
        }}>
          <span style={{ fontSize: '14px', color: '#848e9c' }}>
            Última actualización: {lastUpdate.toLocaleTimeString()}
          </span>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
          gap: '20px' 
        }}>
          {cryptos.map(crypto => {
            const price = prices[crypto.id];
            if (!price) return null;

            return (
              <div 
                key={crypto.id}
                style={{
                  backgroundColor: '#181a20',
                  border: crypto.id === 'pablex' ? '2px solid #f0b90b' : '1px solid #2b3139',
                  borderRadius: '12px',
                  padding: '20px',
                  transition: 'transform 0.2s ease',
                  cursor: 'pointer'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.borderColor = '#f0b90b';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.borderColor = crypto.id === 'pablex' ? '#f0b90b' : '#2b3139';
                }}
              >
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '12px', 
                  marginBottom: '16px' 
                }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    backgroundColor: crypto.id === 'pablex' ? '#f0b90b' : '#3d4651',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '18px',
                    fontWeight: '700',
                    color: crypto.id === 'pablex' ? '#0b0e11' : '#eaecef'
                  }}>
                    {crypto.symbol.charAt(0)}
                  </div>
                  <div>
                    <div style={{ 
                      fontWeight: '600', 
                      fontSize: '16px',
                      color: '#eaecef'
                    }}>
                      {crypto.name}
                    </div>
                    <div style={{ 
                      fontSize: '12px', 
                      color: '#848e9c',
                      fontWeight: '500'
                    }}>
                      {crypto.symbol}
                    </div>
                  </div>
                </div>

                <div style={{ 
                  fontSize: '24px', 
                  fontWeight: '700', 
                  marginBottom: '8px',
                  color: '#eaecef'
                }}>
                  ${typeof price.price === 'number' ? 
                    price.price.toLocaleString('en-US', {
                      minimumFractionDigits: price.price < 1 ? 4 : 2,
                      maximumFractionDigits: price.price < 1 ? 4 : 2
                    }) : 
                    price.price
                  }
                </div>

                <div style={{ 
                  fontSize: '14px', 
                  fontWeight: '600',
                  color: price.change24h >= 0 ? '#0ecb81' : '#f6465d',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}>
                  <span>
                    {price.change24h >= 0 ? '↗' : '↘'}
                  </span>
                  <span>
                    {price.change24h >= 0 ? '+' : ''}{price.change24h.toFixed(2)}%
                  </span>
                </div>

                {crypto.id === 'pablex' && (
                  <div style={{ 
                    marginTop: '12px',
                    padding: '8px 12px',
                    backgroundColor: 'rgba(240, 185, 11, 0.1)',
                    border: '1px solid rgba(240, 185, 11, 0.3)',
                    borderRadius: '6px',
                    fontSize: '12px',
                    color: '#f0b90b',
                    textAlign: 'center',
                    fontWeight: '600'
                  }}>
                    🌟 Token Nativo
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div style={{
          marginTop: '40px',
          padding: '20px',
          backgroundColor: '#181a20',
          border: '1px solid #2b3139',
          borderRadius: '12px',
          textAlign: 'center'
        }}>
          <h3 style={{
            color: '#f0b90b',
            fontSize: '18px',
            margin: '0 0 12px 0'
          }}>
            💡 Información del Sistema
          </h3>
          <p style={{
            fontSize: '14px',
            color: '#848e9c',
            margin: '0',
            lineHeight: '1.5'
          }}>
            Los precios se actualizan cada 15 segundos desde fuentes externas confiables.
            <br />
            Esta versión optimizada reduce la carga del servidor y mejora el rendimiento.
          </p>
        </div>
      </div>
    </div>
  );
}