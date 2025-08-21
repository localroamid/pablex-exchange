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
      <Route path="/convertidor" component={SimpleConverter} />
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