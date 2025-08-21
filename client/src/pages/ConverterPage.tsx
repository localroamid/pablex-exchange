import { useState, useEffect } from "react";
import { usePrices } from "../hooks/usePrices";

const Card = ({ children, className }: any) => (
  <div className={`bg-gray-800 rounded-lg shadow-lg ${className || ""}`}>{children}</div>
);

const CardContent = ({ children, className }: any) => (
  <div className={`p-6 ${className || ""}`}>{children}</div>
);

export default function ConverterPage() {
  const { prices } = usePrices();
  const [isLoading, setIsLoading] = useState(true);
  const [fromCrypto, setFromCrypto] = useState("bitcoin");
  const [toCrypto, setToCrypto] = useState("ethereum");
  const [amount, setAmount] = useState("1");
  const [convertedAmount, setConvertedAmount] = useState(0);

  // Lista de criptomonedas disponibles
  const cryptoOptions = [
    { id: "bitcoin", name: "Bitcoin", symbol: "BTC" },
    { id: "ethereum", name: "Ethereum", symbol: "ETH" },
    { id: "binancecoin", name: "BNB", symbol: "BNB" },
    { id: "litecoin", name: "Litecoin", symbol: "LTC" },
    { id: "tether", name: "Tether", symbol: "USDT" },
    { id: "pablex", name: "PABLEX", symbol: "PABLEX" }
  ];

  const getCryptoIcon = (id: string) => {
    switch (id) {
      case 'bitcoin': return '₿';
      case 'ethereum': return 'Ξ';
      case 'litecoin': return 'Ł';
      case 'binancecoin': return 'B';
      case 'tether': return '₮';
      case 'pablex': return '🪙';
      default: return '💰';
    }
  };

  // Función para convertir criptomonedas
  const convertCrypto = () => {
    if (!prices[fromCrypto] || !prices[toCrypto] || !amount) {
      setConvertedAmount(0);
      return;
    }

    const fromPrice = prices[fromCrypto].price;
    const toPrice = prices[toCrypto].price;
    const amountNum = parseFloat(amount);

    if (fromPrice && toPrice && amountNum > 0) {
      // Convertir de crypto origen a USD, luego a crypto destino
      const usdValue = amountNum * fromPrice;
      const convertedValue = usdValue / toPrice;
      setConvertedAmount(convertedValue);
    } else {
      setConvertedAmount(0);
    }
  };

  // Actualizar conversión cuando cambien los datos
  useEffect(() => {
    convertCrypto();
  }, [amount, fromCrypto, toCrypto, prices]);

  // Controlar estado de carga
  useEffect(() => {
    if (Object.keys(prices).length > 0) {
      setIsLoading(false);
    }
  }, [prices]);

  // Función para intercambiar cryptos
  const swapCryptos = () => {
    const temp = fromCrypto;
    setFromCrypto(toCrypto);
    setToCrypto(temp);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-xl">Cargando precios en tiempo real...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent mb-4">
            💱 Convertidor de Criptomonedas
          </h1>
          <p className="text-gray-400">
            Convierte entre diferentes criptomonedas usando precios en tiempo real
          </p>
        </div>

        {/* Convertidor Principal */}
        <Card className="mb-8">
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6 items-center">
              {/* Crypto Origen */}
              <div className="space-y-4">
                <label className="block text-sm font-medium text-gray-300">
                  Desde
                </label>
                <select
                  value={fromCrypto}
                  onChange={(e) => setFromCrypto(e.target.value)}
                  className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500"
                  data-testid="select-from-crypto"
                >
                  {cryptoOptions.map((crypto) => (
                    <option key={crypto.id} value={crypto.id}>
                      {getCryptoIcon(crypto.id)} {crypto.name} ({crypto.symbol})
                    </option>
                  ))}
                </select>
                
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="Cantidad"
                  className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500"
                  data-testid="input-amount"
                />
                
                {prices[fromCrypto] && (
                  <div className="text-sm text-gray-400">
                    Precio: ${prices[fromCrypto].price.toLocaleString('en-US', { 
                      minimumFractionDigits: fromCrypto === 'pablex' ? 6 : 2,
                      maximumFractionDigits: fromCrypto === 'pablex' ? 6 : 2
                    })}
                  </div>
                )}
              </div>

              {/* Botón de intercambio */}
              <div className="flex justify-center">
                <button
                  onClick={swapCryptos}
                  className="p-3 bg-blue-600 hover:bg-blue-700 rounded-full transition-colors"
                  data-testid="button-swap"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                  </svg>
                </button>
              </div>

              {/* Crypto Destino */}
              <div className="space-y-4">
                <label className="block text-sm font-medium text-gray-300">
                  A
                </label>
                <select
                  value={toCrypto}
                  onChange={(e) => setToCrypto(e.target.value)}
                  className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500"
                  data-testid="select-to-crypto"
                >
                  {cryptoOptions.map((crypto) => (
                    <option key={crypto.id} value={crypto.id}>
                      {getCryptoIcon(crypto.id)} {crypto.name} ({crypto.symbol})
                    </option>
                  ))}
                </select>
                
                <div className="p-3 bg-gray-700 border border-gray-600 rounded-lg">
                  <div className="text-2xl font-bold text-green-400" data-testid="text-converted-amount">
                    {convertedAmount.toLocaleString('en-US', { 
                      minimumFractionDigits: toCrypto === 'pablex' ? 6 : 6,
                      maximumFractionDigits: toCrypto === 'pablex' ? 6 : 6 
                    })}
                  </div>
                </div>
                
                {prices[toCrypto] && (
                  <div className="text-sm text-gray-400">
                    Precio: ${prices[toCrypto].price.toLocaleString('en-US', { 
                      minimumFractionDigits: toCrypto === 'pablex' ? 6 : 2,
                      maximumFractionDigits: toCrypto === 'pablex' ? 6 : 2
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* Información de conversión */}
            {amount && parseFloat(amount) > 0 && (
              <div className="mt-6 p-4 bg-gray-700 rounded-lg">
                <div className="text-center text-gray-300">
                  <span className="font-medium">
                    {amount} {cryptoOptions.find(c => c.id === fromCrypto)?.symbol}
                  </span>
                  <span className="mx-3">=</span>
                  <span className="font-medium text-green-400">
                    {convertedAmount.toLocaleString('en-US', { 
                      minimumFractionDigits: 6,
                      maximumFractionDigits: 6 
                    })} {cryptoOptions.find(c => c.id === toCrypto)?.symbol}
                  </span>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Tabla de precios en tiempo real */}
        <Card>
          <CardContent>
            <h2 className="text-2xl font-bold mb-6 text-center">
              📊 Precios en Tiempo Real
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {cryptoOptions.map((crypto) => {
                const price = prices[crypto.id];
                return (
                  <div 
                    key={crypto.id} 
                    className="bg-gray-700 p-4 rounded-lg text-center"
                    data-testid={`price-card-${crypto.id}`}
                  >
                    <div className="text-3xl mb-2">{getCryptoIcon(crypto.id)}</div>
                    <div className="font-medium text-gray-300">{crypto.name}</div>
                    <div className="text-sm text-gray-400 mb-2">{crypto.symbol}</div>
                    <div className="text-lg font-bold text-green-400">
                      ${price?.price?.toLocaleString('en-US', { 
                        minimumFractionDigits: crypto.id === 'pablex' ? 6 : 2,
                        maximumFractionDigits: crypto.id === 'pablex' ? 6 : 2
                      }) || '0.00'}
                    </div>
                    <div className={`text-sm ${price?.change24h >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                      {price?.change24h >= 0 ? '+' : ''}{price?.change24h?.toFixed(2) || '0.00'}%
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}