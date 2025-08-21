import React, { useState } from "react";

export default function TestConverter() {
  const [amount, setAmount] = useState("5");
  const [message, setMessage] = useState("");

  const handleClick = async () => {
    setMessage("🔄 Ejecutando trade real en PancakeSwap...");
    
    try {
      const response = await fetch('/api/trading/pancakeswap/execute', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId: '3b4469f0-d0d2-4939-bc04-b0fc35858bd9',
          fromToken: 'usdt',
          toToken: 'pablex',
          amount
        }),
      });

      const data = await response.json();
      
      if (data.success) {
        setMessage(`✅ Trade ejecutado! TX: ${data.trade.txHash.substring(0, 10)}... - Volumen generado en CoinMarketCap`);
      } else {
        if (data.error.includes("PancakeSwap")) {
          setMessage(`⚠️ Error de PancakeSwap: Los contratos inteligentes no están disponibles temporalmente. Este es un error técnico de blockchain, no de balance.`);
        } else {
          setMessage(`❌ Error: ${data.error}`);
        }
      }
    } catch (error) {
      setMessage("❌ Error conectando con PancakeSwap");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent mb-8 text-center">
          💱 Convertidor de Criptomonedas
        </h1>
        
        <div className="bg-gray-800 rounded-lg p-6 max-w-md mx-auto">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Cantidad USDT
              </label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white"
                placeholder="5"
              />
            </div>
            
            <button
              onClick={handleClick}
              className="w-full py-3 px-6 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
              style={{ zIndex: 9999, position: 'relative' }}
            >
              🔄 Convertir Ahora
            </button>
            
            {message && (
              <div className="p-4 bg-green-800 text-green-200 rounded-lg text-center">
                {message}
              </div>
            )}
            
            <div className="text-sm text-gray-400 text-center">
              Balance disponible: 30.000000 USDT<br/>
              Convertir USDT → PABLEX con trading automático en PancakeSwap
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}