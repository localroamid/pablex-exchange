import React, { useState } from 'react';
import { Router, Route, useLocation, Link } from 'wouter';
import TradingPage from './pages/TradingPage';
import ConverterPage from './pages/ConverterPage';
import TestConverter from './pages/TestConverter';
import SimpleConverter from './pages/SimpleConverter';
import PancakeSwapTrading from '../pages/PancakeSwapTrading';
import Portfolio from './components/Portfolio';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-black">
        <AppContent />
      </div>
    </Router>
  );
}

function AppContent() {
  const [location] = useLocation();

  const getCurrentPage = () => {
    if (location === '/convertidor') return 'convertidor';
    if (location === '/portfolio') return 'portfolio';
    if (location === '/pancakeswap') return 'pancakeswap';
    return 'trading';
  };

  return (
    <>
      {/* Navegación */}
      <nav className="bg-gray-900 border-b border-gray-700">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-8">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                Pablex Exchange
              </h1>
              <div className="flex space-x-4">
                <Link href="/">
                  <a className={`px-4 py-2 rounded-lg transition-colors ${
                    getCurrentPage() === 'trading'
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-300 hover:text-white hover:bg-gray-700'
                  }`}
                  data-testid="nav-trading">
                    🔥 Trading
                  </a>
                </Link>
                <Link href="/convertidor">
                  <a className={`px-4 py-2 rounded-lg transition-colors ${
                    getCurrentPage() === 'convertidor'
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-300 hover:text-white hover:bg-gray-700'
                  }`}
                  data-testid="nav-converter">
                    💱 Convertidor
                  </a>
                </Link>
                <Link href="/pancakeswap">
                  <a className={`px-4 py-2 rounded-lg transition-colors ${
                    getCurrentPage() === 'pancakeswap'
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-300 hover:text-white hover:bg-gray-700'
                  }`}
                  data-testid="nav-pancakeswap">
                    🥞 PancakeSwap
                  </a>
                </Link>
                <Link href="/portfolio">
                  <a className={`px-4 py-2 rounded-lg transition-colors ${
                    getCurrentPage() === 'portfolio'
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-300 hover:text-white hover:bg-gray-700'
                  }`}
                  data-testid="nav-portfolio">
                    💼 Portfolio
                  </a>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Rutas */}
      <Route path="/" component={TradingPage} />
      <Route path="/convertidor">
        <div style={{ minHeight: '100vh', backgroundColor: '#000', color: '#fff', padding: '24px' }}>
          <h1 style={{ color: '#facc15', fontSize: '2rem', textAlign: 'center', marginBottom: '32px' }}>
            💱 Convertidor de Criptomonedas
          </h1>
          <div style={{ maxWidth: '400px', margin: '0 auto', backgroundColor: '#1f2937', padding: '24px', borderRadius: '8px' }}>
            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', color: '#d1d5db', marginBottom: '8px' }}>Cantidad USDT</label>
              <input 
                type="number" 
                defaultValue="5"
                style={{ width: '100%', padding: '12px', backgroundColor: '#374151', border: '1px solid #4b5563', borderRadius: '8px', color: '#fff' }}
              />
            </div>
            <button 
              onClick={() => alert('Convertidor funcionando!')}
              style={{ width: '100%', padding: '12px', backgroundColor: '#2563eb', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer' }}
            >
              🔄 Convertir Ahora
            </button>
            <div style={{ marginTop: '16px', fontSize: '12px', color: '#9ca3af', textAlign: 'center' }}>
              Balance disponible: 30.000000 USDT<br/>
              Convertir USDT → PABLEX con trading automático en PancakeSwap
            </div>
          </div>
        </div>
      </Route>
      <Route path="/convertidor-full" component={ConverterPage} />
      <Route path="/pancakeswap" component={PancakeSwapTrading} />
      <Route path="/portfolio">
        <div className="min-h-screen bg-black text-white p-6">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent mb-8 text-center">
              💼 Mi Portfolio
            </h1>
            <Portfolio />
          </div>
        </div>
      </Route>
    </>
  );
}