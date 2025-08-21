import React from 'react';

// Página completamente limpia sin dependencias externas
export default function App() {
  const [prices, setPrices] = React.useState({
    pablex: { price: 0.012, change24h: 0, symbol: 'PABLEX', name: 'Pablex Token' },
    bitcoin: { price: 114095, change24h: 1.2, symbol: 'BTC', name: 'Bitcoin' },
    ethereum: { price: 4317, change24h: 0.8, symbol: 'ETH', name: 'Ethereum' },
    bnb: { price: 868, change24h: -0.3, symbol: 'BNB', name: 'BNB' },
    usdt: { price: 1.0, change24h: 0.0, symbol: 'USDT', name: 'Tether USD' },
    litecoin: { price: 115, change24h: 0.5, symbol: 'LTC', name: 'Litecoin' }
  });
  
  const [loading, setLoading] = React.useState(false);
  const [lastUpdate, setLastUpdate] = React.useState(new Date());

  const updatePrices = async () => {
    setLoading(true);
    try {
      console.log('🔄 Actualizando precios manualmente...');
      const response = await fetch('/api/prices?manual=true&t=' + Date.now());
      if (response.ok) {
        const data = await response.json();
        setPrices(data);
        setLastUpdate(new Date());
        console.log('✅ Precios actualizados exitosamente');
      }
    } catch (error) {
      console.error('❌ Error actualizando precios:', error);
    } finally {
      setLoading(false);
    }
  };

  const cryptos = [
    { id: 'pablex', name: 'Pablex Token', symbol: 'PABLEX' },
    { id: 'bitcoin', name: 'Bitcoin', symbol: 'BTC' },
    { id: 'ethereum', name: 'Ethereum', symbol: 'ETH' }, 
    { id: 'bnb', name: 'BNB', symbol: 'BNB' },
    { id: 'usdt', name: 'Tether USD', symbol: 'USDT' },
    { id: 'litecoin', name: 'Litecoin', symbol: 'LTC' },
  ];

  return React.createElement('div', {
    style: {
      padding: '20px',
      backgroundColor: '#0b0e11',
      color: '#eaecef',
      minHeight: '100vh',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }
  }, [
    // Header
    React.createElement('div', {
      key: 'header',
      style: { textAlign: 'center', marginBottom: '30px' }
    }, [
      React.createElement('h1', {
        key: 'title',
        style: {
          color: '#f0b90b',
          fontSize: '42px',
          margin: '0 0 20px 0',
          fontWeight: '900'
        }
      }, 'Pablex Exchange'),
      
      React.createElement('p', {
        key: 'subtitle',
        style: {
          fontSize: '18px',
          color: '#848e9c',
          margin: '0 0 30px 0'
        }
      }, 'Tu Plataforma de Trading de Criptomonedas'),

      React.createElement('button', {
        key: 'updateBtn',
        onClick: updatePrices,
        disabled: loading,
        style: {
          backgroundColor: loading ? '#3d4651' : '#f0b90b',
          color: loading ? '#848e9c' : '#0b0e11',
          border: 'none',
          padding: '16px 32px',
          borderRadius: '12px',
          fontSize: '18px',
          fontWeight: '700',
          cursor: loading ? 'not-allowed' : 'pointer',
          transition: 'all 0.2s ease',
          boxShadow: loading ? 'none' : '0 4px 12px rgba(240, 185, 11, 0.3)'
        }
      }, loading ? '🔄 Actualizando...' : '🔄 Actualizar Precios'),

      React.createElement('div', {
        key: 'lastUpdate',
        style: {
          marginTop: '20px',
          fontSize: '14px',
          color: '#848e9c'
        }
      }, `Última actualización: ${lastUpdate.toLocaleTimeString()}`)
    ]),

    // Grid de criptomonedas
    React.createElement('div', {
      key: 'cryptoGrid',
      style: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '24px'
      }
    }, cryptos.map(crypto => {
      const price = prices[crypto.id as keyof typeof prices];
      if (!price) return null;

      return React.createElement('div', {
        key: crypto.id,
        style: {
          backgroundColor: '#181a20',
          border: crypto.id === 'pablex' ? '3px solid #f0b90b' : '1px solid #2b3139',
          borderRadius: '16px',
          padding: '24px',
          position: 'relative',
          transition: 'all 0.3s ease'
        },
        onMouseEnter: (e: any) => {
          e.currentTarget.style.transform = 'translateY(-4px)';
          e.currentTarget.style.boxShadow = '0 8px 25px rgba(240, 185, 11, 0.15)';
        },
        onMouseLeave: (e: any) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = 'none';
        }
      }, [
        // Badge para PABLEX
        crypto.id === 'pablex' ? React.createElement('div', {
          key: 'badge',
          style: {
            position: 'absolute',
            top: '12px',
            right: '12px',
            backgroundColor: '#f0b90b',
            color: '#0b0e11',
            fontSize: '10px',
            fontWeight: '800',
            padding: '6px 12px',
            borderRadius: '16px',
            textTransform: 'uppercase',
            letterSpacing: '1px'
          }
        }, 'TOKEN NATIVO') : null,

        // Header con icono y nombre
        React.createElement('div', {
          key: 'cryptoHeader',
          style: {
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            marginBottom: '24px'
          }
        }, [
          React.createElement('div', {
            key: 'icon',
            style: {
              width: '56px',
              height: '56px',
              borderRadius: '50%',
              backgroundColor: crypto.id === 'pablex' ? '#f0b90b' : '#3d4651',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '24px',
              fontWeight: '900',
              color: crypto.id === 'pablex' ? '#0b0e11' : '#eaecef',
              boxShadow: crypto.id === 'pablex' ? '0 4px 16px rgba(240, 185, 11, 0.4)' : 'none'
            }
          }, crypto.symbol.charAt(0)),

          React.createElement('div', {
            key: 'nameContainer'
          }, [
            React.createElement('div', {
              key: 'name',
              style: {
                fontWeight: '800',
                fontSize: '20px',
                color: '#eaecef',
                marginBottom: '4px'
              }
            }, crypto.name),
            React.createElement('div', {
              key: 'symbol',
              style: {
                fontSize: '14px',
                color: '#848e9c',
                fontWeight: '600',
                letterSpacing: '1px'
              }
            }, crypto.symbol)
          ])
        ]),

        // Precio
        React.createElement('div', {
          key: 'price',
          style: {
            fontSize: '32px',
            fontWeight: '900',
            marginBottom: '16px',
            color: '#eaecef',
            lineHeight: '1.2'
          }
        }, `$${typeof price.price === 'number' ? 
          price.price.toLocaleString('en-US', {
            minimumFractionDigits: price.price < 1 ? 4 : 2,
            maximumFractionDigits: price.price < 1 ? 4 : 2
          }) : 
          price.price
        }`),

        // Cambio 24h
        React.createElement('div', {
          key: 'change',
          style: {
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }
        }, [
          React.createElement('div', {
            key: 'changeIcon',
            style: {
              width: '28px',
              height: '28px',
              borderRadius: '50%',
              backgroundColor: price.change24h >= 0 ? 'rgba(14, 203, 129, 0.2)' : 'rgba(246, 70, 93, 0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '14px'
            }
          }, price.change24h >= 0 ? '↗' : '↘'),

          React.createElement('span', {
            key: 'changeValue',
            style: {
              fontSize: '18px',
              fontWeight: '800',
              color: price.change24h >= 0 ? '#0ecb81' : '#f6465d'
            }
          }, `${price.change24h >= 0 ? '+' : ''}${price.change24h.toFixed(2)}%`),

          React.createElement('span', {
            key: 'changeLabel',
            style: { fontSize: '12px', color: '#848e9c' }
          }, '24h')
        ])
      ]);
    })),

    // Footer informativo
    React.createElement('div', {
      key: 'footer',
      style: {
        marginTop: '50px',
        padding: '30px',
        backgroundColor: '#181a20',
        border: '1px solid #2b3139',
        borderRadius: '16px',
        textAlign: 'center'
      }
    }, [
      React.createElement('h3', {
        key: 'footerTitle',
        style: {
          color: '#f0b90b',
          fontSize: '24px',
          margin: '0 0 20px 0',
          fontWeight: '800'
        }
      }, 'App Lista para Lanzamiento'),

      React.createElement('p', {
        key: 'footerText',
        style: {
          fontSize: '16px',
          color: '#848e9c',
          lineHeight: '1.6',
          maxWidth: '600px',
          margin: '0 auto'
        }
      }, 'Sistema completamente optimizado sin peticiones automáticas. Los precios se actualizan solo cuando presionas el botón, eliminando cualquier problema de rendimiento.')
    ])
  ]);
}