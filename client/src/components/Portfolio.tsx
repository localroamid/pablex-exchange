import { useQuery } from "@tanstack/react-query";
import { Portfolio as PortfolioType } from "@shared/schema";
import { usePrices } from "../hooks/usePrices";

// Componentes UI simples
const Card = ({ children, className }: any) => (
  <div className={`bg-gray-800 border border-gray-700 rounded-lg ${className || ""}`}>
    {children}
  </div>
);

const CardHeader = ({ children }: any) => (
  <div className="p-6 pb-0">{children}</div>
);

const CardTitle = ({ children, className }: any) => (
  <h3 className={`text-lg font-semibold ${className || ""}`}>{children}</h3>
);

const CardContent = ({ children, className }: any) => (
  <div className={`p-6 ${className || ""}`}>{children}</div>
);

export default function Portfolio() {
  const { data: portfolio, isLoading } = useQuery<(PortfolioType & { currentPrice?: number, priceChange24h?: number })[]>({
    queryKey: ["/api/portfolio"],
    retry: false,
  });
  
  const { prices } = usePrices(); // Hook para precios en tiempo real

  const getCryptoIcon = (cryptoId: string) => {
    const icons: Record<string, { bg: string, icon: string }> = {
      'bitcoin': { bg: 'bg-orange-500', icon: '₿' },
      'ethereum': { bg: 'bg-blue-500', icon: 'Ξ' },
      'litecoin': { bg: 'bg-gray-400', icon: 'Ł' },
      'binancecoin': { bg: 'bg-yellow-500', icon: 'B' },
      'tether': { bg: 'bg-green-500', icon: 'U' },
      'bnb': { bg: 'bg-yellow-500', icon: 'B' },
      'usdt': { bg: 'bg-green-500', icon: 'U' },
      'pablex': { bg: 'bg-purple-500', icon: 'P' },
      'usd': { bg: 'bg-green-500', icon: '$' },
    };
    return icons[cryptoId] || { bg: 'bg-gray-500', icon: cryptoId[0]?.toUpperCase() };
  };

  const getCryptoName = (cryptoId: string) => {
    const names: Record<string, string> = {
      'bitcoin': 'Bitcoin',
      'ethereum': 'Ethereum', 
      'litecoin': 'Litecoin',
      'binancecoin': 'BNB',
      'tether': 'Tether USD',
      'bnb': 'BNB',
      'usdt': 'Tether USD',
      'pablex': 'Pablex Token',
      'usd': 'US Dollar',
    };
    return names[cryptoId] || cryptoId;
  };

  if (isLoading) {
    return (
      <Card className="bg-dark-secondary border-border-dark" data-testid="card-portfolio-loading">
        <CardHeader>
          <CardTitle className="text-text-primary">Mi Portafolio</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-text-secondary">
            Cargando portafolio...
          </div>
        </CardContent>
      </Card>
    );
  }

  const portfolioItems = portfolio?.filter((item: PortfolioType) => {
    const balance = parseFloat(item.balance);
    // Mostrar BNB incluso con balances muy pequeños, otros con balance > 0
    return item.cryptoId === 'bnb' ? balance > 0.00001 : balance > 0;
  }) || [];

  if (portfolioItems.length === 0) {
    return (
      <Card className="bg-dark-secondary border-border-dark" data-testid="card-portfolio-empty">
        <CardHeader>
          <CardTitle className="text-text-primary">Mi Portafolio</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-text-secondary">
            Tu portafolio está vacío
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-dark-secondary border-border-dark" data-testid="card-portfolio">
      <CardHeader>
        <CardTitle className="text-text-primary">Mi Portafolio</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {portfolioItems.map((item: PortfolioType & { currentPrice?: number, priceChange24h?: number }) => {
          const iconData = getCryptoIcon(item.cryptoId);
          const balance = parseFloat(item.balance);
          
          // Usar precio en tiempo real si está disponible, sino usar el del portfolio
          const priceKey = item.cryptoId === 'bnb' ? 'binancecoin' : 
                          item.cryptoId === 'usdt' ? 'tether' : 
                          item.cryptoId;
          const realtimePrice = prices[priceKey]?.price;
          const currentPrice = realtimePrice || item.currentPrice || 0;
          
          // Debug específico para BNB
          if (item.cryptoId === 'bnb') {
            console.log(`🔥 Portfolio BNB Debug:
              - priceKey: ${priceKey}
              - realtimePrice: ${realtimePrice}
              - item.currentPrice: ${item.currentPrice}
              - currentPrice final: ${currentPrice}
              - prices disponibles:`, prices);
          }
          
          const totalValue = balance * currentPrice;
          const priceChange = prices[priceKey]?.change24h || item.priceChange24h || 0;
          
          return (
            <div 
              key={item.cryptoId} 
              className="flex items-center justify-between"
              data-testid={`portfolio-item-${item.cryptoId}`}
            >
              <div className="flex items-center space-x-3">
                <div className={`w-8 h-8 ${iconData.bg} rounded-full flex items-center justify-center`}>
                  <span className="text-white text-sm font-bold">{iconData.icon}</span>
                </div>
                <div>
                  <p className="font-medium text-text-primary">
                    {getCryptoName(item.cryptoId)}
                  </p>
                  <p className="text-text-muted text-sm" data-testid={`balance-${item.cryptoId}`}>
                    {balance.toFixed(item.cryptoId === 'usd' ? 2 : 8)} {item.cryptoId === 'usd' ? 'USD' : item.cryptoId.toUpperCase()}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold text-text-primary" data-testid={`value-${item.cryptoId}`}>
                  ${totalValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
                {item.cryptoId !== 'usd' && (
                  <p className={`text-sm ${priceChange >= 0 ? 'text-green-accent' : 'text-red-accent'}`} data-testid={`change-${item.cryptoId}`}>
                    {priceChange >= 0 ? '+' : ''}{priceChange.toFixed(2)}%
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
