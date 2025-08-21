import React, { useState } from 'react';
import TradingPage from './pages/TradingPage';
import ConverterPage from './pages/ConverterPage';
import PancakeSwapTrading from '../pages/PancakeSwapTrading';
import Portfolio from './components/Portfolio';

export default function App() {
  const [currentPage, setCurrentPage] = useState('trading');

  const renderPage = () => {
    switch (currentPage) {
      case 'trading':
        return <TradingPage />;
      case 'converter':
        return <ConverterPage />;
      case 'pancakeswap':
        return <PancakeSwapTrading />;
      case 'portfolio':
        return (
          <div className="min-h-screen bg-black text-white p-6">
            <div className="max-w-4xl mx-auto">
              <h1 className="text-4xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent mb-8 text-center">
                💼 Mi Portfolio
              </h1>
              <Portfolio />
            </div>
          </div>
        );
      default:
        return <TradingPage />;
    }
  };

  return (
    <div className="min-h-screen bg-black">
      {/* Navegación */}
      <nav className="bg-gray-900 border-b border-gray-700">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-8">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                Pablex Exchange
              </h1>
              <div className="flex space-x-4">
                <button
                  onClick={() => setCurrentPage('trading')}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    currentPage === 'trading'
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-300 hover:text-white hover:bg-gray-700'
                  }`}
                  data-testid="nav-trading"
                >
                  🔥 Trading
                </button>
                <button
                  onClick={() => setCurrentPage('converter')}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    currentPage === 'converter'
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-300 hover:text-white hover:bg-gray-700'
                  }`}
                  data-testid="nav-converter"
                >
                  💱 Convertidor
                </button>
                <button
                  onClick={() => setCurrentPage('pancakeswap')}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    currentPage === 'pancakeswap'
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-300 hover:text-white hover:bg-gray-700'
                  }`}
                  data-testid="nav-pancakeswap"
                >
                  🥞 PancakeSwap
                </button>
                <button
                  onClick={() => setCurrentPage('portfolio')}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    currentPage === 'portfolio'
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-300 hover:text-white hover:bg-gray-700'
                  }`}
                  data-testid="nav-portfolio"
                >
                  💼 Portfolio
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Contenido de la página */}
      {renderPage()}
    </div>
  );
}