import React, { useState } from "react";

function SimpleConverter() {
  const [amount, setAmount] = useState("5");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleConvert = async () => {
    setIsLoading(true);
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
        if (data.error && data.error.includes("PancakeSwap")) {
          setMessage(`⚠️ Error de PancakeSwap: Los contratos inteligentes no están disponibles temporalmente. Este es un error técnico de blockchain, no de balance.`);
        } else {
          setMessage(`❌ Error: ${data.error || 'Error desconocido'}`);
        }
      }
    } catch (error) {
      setMessage("❌ Error conectando con PancakeSwap");
      console.error('Error en trade:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: '#000', 
      color: '#fff', 
      padding: '24px',
      fontFamily: 'Arial, sans-serif'
    }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{
          fontSize: '2.5rem',
          fontWeight: 'bold',
          background: 'linear-gradient(to right, #facc15, #f97316)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: '32px',
          textAlign: 'center'
        }}>
          💱 Convertidor de Criptomonedas
        </h1>
        
        <div style={{
          backgroundColor: '#1f2937',
          borderRadius: '8px',
          padding: '24px',
          maxWidth: '400px',
          margin: '0 auto'
        }}>
          <div style={{ marginBottom: '16px' }}>
            <label style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: '500',
              color: '#d1d5db',
              marginBottom: '8px'
            }}>
              Cantidad USDT
            </label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              style={{
                width: '100%',
                padding: '12px',
                backgroundColor: '#374151',
                border: '1px solid #4b5563',
                borderRadius: '8px',
                color: '#fff',
                fontSize: '16px'
              }}
              placeholder="5"
            />
          </div>
          
          <button
            onClick={handleConvert}
            disabled={isLoading}
            style={{
              width: '100%',
              padding: '12px 24px',
              backgroundColor: isLoading ? '#4b5563' : '#2563eb',
              color: '#fff',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: '500',
              border: 'none',
              cursor: isLoading ? 'not-allowed' : 'pointer',
              transition: 'background-color 0.2s',
              marginBottom: '16px'
            }}
          >
            {isLoading ? '🔄 Procesando...' : '🔄 Convertir Ahora'}
          </button>
          
          {message && (
            <div style={{
              padding: '16px',
              backgroundColor: message.includes('✅') ? '#065f46' : 
                              message.includes('⚠️') ? '#92400e' : '#7f1d1d',
              color: message.includes('✅') ? '#d1fae5' : 
                     message.includes('⚠️') ? '#fde68a' : '#fecaca',
              borderRadius: '8px',
              textAlign: 'center',
              marginBottom: '16px',
              fontSize: '14px'
            }}>
              {message}
            </div>
          )}
          
          <div style={{
            fontSize: '12px',
            color: '#9ca3af',
            textAlign: 'center',
            lineHeight: '1.5'
          }}>
            Balance disponible: 30.000000 USDT<br/>
            Convertir USDT → PABLEX con trading automático en PancakeSwap
          </div>
        </div>
      </div>
    </div>
  );
}

export default SimpleConverter;