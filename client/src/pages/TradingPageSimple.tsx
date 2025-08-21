import React, { useState, useEffect } from 'react';

interface Price {
  price: number;
  change24h: number;
  symbol: string;
}

interface Prices {
  [key: string]: Price;
}

interface Trade {
  id: string;
  fromCrypto: string;
  toCrypto: string;
  amount: number;
  rate: number;
  total: number;
  timestamp: string;
  status: string;
}

export default function TradingPageSimple() {
  const [prices, setPrices] = useState<Prices>({});
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());
  const [trades, setTrades] = useState<Trade[]>([]);
  const [portfolios, setPortfolios] = useState<any[]>([]);
  const [commission, setCommission] = useState<any>(null);

  const cryptos = [
    { id: 'bitcoin', name: 'Bitcoin', symbol: 'BTC' },
    { id: 'ethereum', name: 'Ethereum', symbol: 'ETH' }, 
    { id: 'litecoin', name: 'Litecoin', symbol: 'LTC' },
    { id: 'bnb', name: 'BNB', symbol: 'BNB' },
    { id: 'usdt', name: 'Tether', symbol: 'USDT' },
    { id: 'pablex', name: 'Pablex Token', symbol: 'PABLEX' },
  ];

  // Cargar datos solo una vez al montar
  useEffect(() => {
    const loadData = async () => {
      try {
        console.log('Loading initial data...');
        const [pricesRes, tradesRes, commissionRes, portfolioRes] = await Promise.all([
          fetch('/api/prices'),
          fetch('/api/trade/history'),
          fetch('/api/commission-settings'), 
          fetch('/api/portfolio')
        ]);

        setPrices(await pricesRes.json());
        setTrades(await tradesRes.json());
        setCommission(await commissionRes.json());
        setPortfolios(await portfolioRes.json());
        setLastUpdate(new Date());
        console.log('Initial data loaded');
      } catch (error) {
        console.error('Error loading data:', error);
      }
    };

    loadData();
  }, []); // Sin dependencias para evitar re-ejecución

  // Actualizar solo precios cada 10 segundos
  useEffect(() => {
    const updatePrices = async () => {
      try {
        const response = await fetch(`/api/prices?t=${Date.now()}`);
        const newPrices = await response.json();
        setPrices(newPrices);
        setLastUpdate(new Date());
        console.log('Prices updated:', newPrices.bitcoin?.price);
      } catch (error) {
        console.error('Error updating prices:', error);
      }
    };

    const interval = setInterval(updatePrices, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ padding: '20px', backgroundColor: '#0b0e11', color: '#eaecef', minHeight: '100vh' }}>
      <h1 style={{ color: '#f0b90b', marginBottom: '20px' }}>
        Pablex Trading - Simple Version
      </h1>
      
      <div style={{ marginBottom: '20px', fontSize: '14px', color: '#848e9c' }}>
        Last Update: {lastUpdate.toLocaleTimeString()}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px' }}>
        {cryptos.map(crypto => {
          const price = prices[crypto.id];
          if (!price) return null;

          return (
            <div 
              key={crypto.id}
              style={{
                backgroundColor: '#181a20',
                border: '1px solid #2b3139',
                borderRadius: '8px',
                padding: '16px',
                borderColor: crypto.id === 'pablex' ? '#f0b90b' : '#2b3139'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                <div style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  backgroundColor: '#f0b90b',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '12px',
                  fontWeight: '700',
                  color: '#0b0e11'
                }}>
                  {crypto.symbol.charAt(0)}
                </div>
                <div>
                  <div style={{ fontWeight: '600', fontSize: '14px' }}>
                    {crypto.name}
                  </div>
                  <div style={{ fontSize: '12px', color: '#848e9c' }}>
                    {crypto.symbol}
                  </div>
                </div>
              </div>

              <div style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px' }}>
                ${typeof price.price === 'number' ? price.price.toLocaleString() : price.price}
              </div>

              <div style={{ 
                fontSize: '12px', 
                color: price.change24h >= 0 ? '#0ecb81' : '#f6465d' 
              }}>
                {price.change24h >= 0 ? '+' : ''}{price.change24h}%
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}