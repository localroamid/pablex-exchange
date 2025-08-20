import { useAuth } from "@/hooks/useAuth";
import { User } from "@shared/schema";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { useState, useEffect } from "react";
import SimpleWallet from "@/pages/SimpleWallet";
import SimpleHistory from "@/pages/SimpleHistory";

// Simple components to avoid useRef issues
const SimpleButton = ({ children, onClick, disabled, className, testId }: any) => (
  <button 
    onClick={onClick} 
    disabled={disabled} 
    className={className || "px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700 disabled:bg-gray-400 transition-colors"}
    data-testid={testId}
  >
    {children}
  </button>
);

const SimpleCard = ({ children, className }: any) => (
  <div className={className || "bg-gray-800 border border-gray-700 rounded-lg p-6"}>
    {children}
  </div>
);

// Simple Trading Component
function SimpleTrading() {
  const [fromAmount, setFromAmount] = useState("");
  const [fromCrypto, setFromCrypto] = useState("usd");
  const [toCrypto, setToCrypto] = useState("bitcoin");

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    const toast = document.createElement('div');
    toast.className = `fixed top-4 right-4 px-6 py-3 rounded-lg text-white z-50 ${
      type === 'success' ? 'bg-green-600' : 'bg-red-600'
    }`;
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => {
      document.body.removeChild(toast);
    }, 3000);
  };

  const handleTrade = async () => {
    if (!fromAmount || parseFloat(fromAmount) <= 0) {
      showToast("Ingresa un monto válido", 'error');
      return;
    }

    try {
      const response = await fetch("/api/trade", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          fromCryptoId: fromCrypto,
          toCryptoId: toCrypto,
          fromAmount: fromAmount,
        }),
      });

      if (!response.ok) {
        if (response.status === 401) {
          showToast("Sesión expirada, redirigiendo...", 'error');
          setTimeout(() => window.location.href = "/api/login", 1500);
          return;
        }
        throw new Error("Error en el intercambio");
      }

      showToast("¡Intercambio exitoso!", 'success');
      setFromAmount("");
    } catch (error) {
      showToast("Error al procesar intercambio", 'error');
    }
  };

  const cryptos = [
    { id: 'usd', name: 'USD', symbol: '$' },
    { id: 'bitcoin', name: 'Bitcoin', symbol: '₿' },
    { id: 'ethereum', name: 'Ethereum', symbol: 'Ξ' },
    { id: 'litecoin', name: 'Litecoin', symbol: 'Ł' },
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="bg-gray-800 p-4 border-b border-gray-700">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-400">Pablex - Trading</h1>
          <div className="flex items-center space-x-4">
            <SimpleButton
              onClick={() => window.location.href = "/"}
              className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded"
            >
              ← Volver
            </SimpleButton>
            <SimpleButton
              onClick={() => window.location.href = "/api/logout"}
              className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded"
            >
              Salir
            </SimpleButton>
          </div>
        </div>
      </header>

      <main className="container mx-auto p-6 space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-blue-400 mb-2">🔄 Intercambio de Criptomonedas</h2>
          <p className="text-gray-300">Convierte entre diferentes criptomonedas</p>
        </div>

        <SimpleCard className="max-w-2xl mx-auto">
          <div className="space-y-6">
            {/* From Section */}
            <div>
              <label className="block text-gray-300 mb-2">Intercambiar desde:</label>
              <div className="grid grid-cols-4 gap-2 mb-4">
                {cryptos.map((crypto) => (
                  <SimpleButton
                    key={crypto.id}
                    onClick={() => setFromCrypto(crypto.id)}
                    className={`p-3 text-center ${
                      fromCrypto === crypto.id
                        ? 'bg-green-500 text-white'
                        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    }`}
                  >
                    <div className="text-lg">{crypto.symbol}</div>
                    <div className="text-xs">{crypto.name}</div>
                  </SimpleButton>
                ))}
              </div>
              <input
                type="number"
                placeholder="Cantidad"
                value={fromAmount}
                onChange={(e) => setFromAmount(e.target.value)}
                className="w-full p-4 bg-gray-700 border border-gray-600 rounded-lg text-white text-lg"
                data-testid="input-from-amount"
              />
            </div>

            {/* Swap Button */}
            <div className="flex justify-center">
              <SimpleButton
                onClick={() => {
                  const temp = fromCrypto;
                  setFromCrypto(toCrypto);
                  setToCrypto(temp);
                }}
                className="bg-gray-700 hover:bg-gray-600 p-3 rounded-full"
                testId="button-swap"
              >
                🔄
              </SimpleButton>
            </div>

            {/* To Section */}
            <div>
              <label className="block text-gray-300 mb-2">Intercambiar a:</label>
              <div className="grid grid-cols-4 gap-2">
                {cryptos.map((crypto) => (
                  <SimpleButton
                    key={crypto.id}
                    onClick={() => setToCrypto(crypto.id)}
                    className={`p-3 text-center ${
                      toCrypto === crypto.id
                        ? 'bg-blue-500 text-white'
                        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    }`}
                  >
                    <div className="text-lg">{crypto.symbol}</div>
                    <div className="text-xs">{crypto.name}</div>
                  </SimpleButton>
                ))}
              </div>
            </div>

            {/* Trade Button */}
            <SimpleButton
              onClick={handleTrade}
              disabled={!fromAmount || parseFloat(fromAmount) <= 0 || fromCrypto === toCrypto}
              className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-4 text-lg rounded-lg disabled:bg-gray-600"
              testId="button-trade"
            >
              Intercambiar
            </SimpleButton>

            {/* Info */}
            <div className="bg-gray-700 p-4 rounded-lg">
              <p className="text-yellow-400 font-semibold mb-2">ℹ️ Información:</p>
              <ul className="text-gray-300 text-sm space-y-1">
                <li>• Comisión del 0.25% por transacción</li>
                <li>• Los precios se actualizan automáticamente</li>
                <li>• Todas las transacciones son instantáneas</li>
              </ul>
            </div>
          </div>
        </SimpleCard>
      </main>
    </div>
  );
}

function Landing() {
  return (
    <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
      <SimpleCard className="text-center max-w-md mx-auto">
        <h1 className="text-4xl font-bold mb-4 text-green-400">Pablex</h1>
        <p className="text-gray-300 mb-8">Tu exchange de criptomonedas</p>
        <SimpleButton
          onClick={() => window.location.href = "/api/login"}
          className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-lg font-semibold text-lg transition-colors"
          testId="button-login"
        >
          Iniciar Sesión
        </SimpleButton>
        
        {/* PWA Info */}
        <div className="mt-8 p-4 bg-gray-800 rounded-lg">
          <h3 className="text-lg font-bold text-blue-400 mb-2">📱 App para Android</h3>
          <p className="text-gray-400 text-sm">
            Puedes instalar Pablex como una app en tu teléfono Android.
          </p>
        </div>
      </SimpleCard>
    </div>
  );
}

function Home() {
  const { user } = useAuth() as { user: User | null };
  
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <header className="bg-gray-800 p-4 border-b border-gray-700">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-green-400">Pablex</h1>
          <div className="flex items-center space-x-4">
            <span className="text-gray-300">Hola, {user?.firstName || "Usuario"}</span>
            <SimpleButton
              onClick={() => window.location.href = "/api/logout"}
              className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded"
              testId="button-logout"
            >
              Salir
            </SimpleButton>
          </div>
        </div>
      </header>
      
      <main className="container mx-auto p-6 space-y-8">
        <SimpleCard>
          <h2 className="text-2xl font-bold mb-4 text-green-400">¡Bienvenido a Pablex!</h2>
          <p className="text-gray-300 mb-6">Tu plataforma de intercambio de criptomonedas está lista.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <SimpleCard className="bg-gray-700 p-4">
              <h3 className="font-semibold mb-2 text-green-400">💰 Billetera</h3>
              <p className="text-gray-300 text-sm mb-4">Gestiona tus fondos y balances</p>
              <SimpleButton
                onClick={() => window.location.href = "/wallet"}
                className="w-full bg-green-500 hover:bg-green-600 transition-colors"
                testId="button-go-wallet"
              >
                Ir a Billetera
              </SimpleButton>
            </SimpleCard>
            
            <SimpleCard className="bg-gray-700 p-4">
              <h3 className="font-semibold mb-2 text-blue-400">🔄 Trading</h3>
              <p className="text-gray-300 text-sm mb-4">Intercambia criptomonedas</p>
              <SimpleButton
                onClick={() => window.location.href = "/trading"}
                className="w-full bg-blue-500 hover:bg-blue-600 transition-colors"
                testId="button-go-trading"
              >
                Empezar Trading
              </SimpleButton>
            </SimpleCard>
            
            <SimpleCard className="bg-gray-700 p-4">
              <h3 className="font-semibold mb-2 text-purple-400">📊 Historial</h3>
              <p className="text-gray-300 text-sm mb-4">Ve tus transacciones</p>
              <SimpleButton
                onClick={() => window.location.href = "/history"}
                className="w-full bg-purple-500 hover:bg-purple-600 transition-colors"
                testId="button-go-history"
              >
                Ver Historial
              </SimpleButton>
            </SimpleCard>
          </div>
        </SimpleCard>

        {/* Quick Start Guide */}
        <SimpleCard>
          <h2 className="text-xl font-bold mb-4 text-yellow-400">🚀 Guía Rápida</h2>
          <div className="space-y-3 text-gray-300">
            <div className="flex items-start space-x-3">
              <span className="bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">1</span>
              <p>Ve a <strong>Billetera</strong> y obtén $5,000 USD de prueba</p>
            </div>
            <div className="flex items-start space-x-3">
              <span className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">2</span>
              <p>Usa <strong>Trading</strong> para intercambiar entre criptomonedas</p>
            </div>
            <div className="flex items-start space-x-3">
              <span className="bg-purple-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">3</span>
              <p>Revisa tu <strong>Historial</strong> para ver todas las transacciones</p>
            </div>
          </div>
        </SimpleCard>
      </main>
    </div>
  );
}

function Router() {
  const { isAuthenticated, isLoading } = useAuth();
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  // Simple router based on pathname
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };
    
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-400 mx-auto mb-4"></div>
          <p>Cargando...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Landing />;
  }

  // Simple routing logic
  if (currentPath.includes('wallet')) {
    return <SimpleWallet />;
  } else if (currentPath.includes('trading')) {
    return <SimpleTrading />;
  } else if (currentPath.includes('history')) {
    return <SimpleHistory />;
  } else {
    return <Home />;
  }
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router />
    </QueryClientProvider>
  );
}