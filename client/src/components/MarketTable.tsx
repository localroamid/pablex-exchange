import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface MarketData {
  id: string;
  symbol: string;
  name: string;
  current_price: number;
  price_change_percentage_24h: number;
  market_cap: number;
  volume_24h: number;
}

export default function MarketTable() {
  const { data: marketData, isLoading } = useQuery<MarketData[]>({
    queryKey: ["/api/market/prices"],
    retry: false,
    refetchInterval: 30000, // Refresh every 30 seconds
  });

  const getCryptoIcon = (symbol: string) => {
    const icons: Record<string, { bg: string, icon: string }> = {
      'BTC': { bg: 'bg-orange-500', icon: '₿' },
      'ETH': { bg: 'bg-blue-500', icon: 'Ξ' },
      'LTC': { bg: 'bg-gray-400', icon: 'Ł' },
    };
    return icons[symbol] || { bg: 'bg-gray-500', icon: symbol[0] };
  };

  if (isLoading) {
    return (
      <Card className="bg-dark-secondary border-border-dark" data-testid="card-market-loading">
        <CardHeader>
          <CardTitle className="text-text-primary">Mercado de Criptomonedas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-text-secondary">
            Cargando datos del mercado...
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!marketData || marketData.length === 0) {
    return (
      <Card className="bg-dark-secondary border-border-dark" data-testid="card-market-empty">
        <CardHeader>
          <CardTitle className="text-text-primary">Mercado de Criptomonedas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-text-secondary">
            No hay datos de mercado disponibles
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-dark-secondary border-border-dark" data-testid="card-market-table">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-text-primary">Mercado de Criptomonedas</CardTitle>
          <Select defaultValue="24h">
            <SelectTrigger className="w-20 bg-dark-tertiary border-border-dark text-text-primary">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-dark-tertiary border-border-dark">
              <SelectItem value="24h">24h</SelectItem>
              <SelectItem value="7d">7d</SelectItem>
              <SelectItem value="30d">30d</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {marketData.slice(0, 5).map((crypto: MarketData) => {
            const iconData = getCryptoIcon(crypto.symbol?.toUpperCase());
            
            return (
              <div 
                key={crypto.id} 
                className="flex items-center justify-between p-4 bg-dark-tertiary rounded-lg hover:bg-opacity-80 transition-colors cursor-pointer"
                data-testid={`market-item-${crypto.id}`}
              >
                <div className="flex items-center space-x-4">
                  <div className={`w-10 h-10 ${iconData.bg} rounded-full flex items-center justify-center`}>
                    <span className="text-white font-bold">{iconData.icon}</span>
                  </div>
                  <div>
                    <p className="font-semibold text-text-primary">{crypto.name}</p>
                    <p className="text-text-muted text-sm">{crypto.symbol?.toUpperCase()}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-text-primary" data-testid={`price-${crypto.id}`}>
                    ${crypto.current_price?.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </p>
                  <p className={`text-sm ${
                    crypto.price_change_percentage_24h >= 0 ? 'text-green-accent' : 'text-red-accent'
                  }`} data-testid={`change-${crypto.id}`}>
                    {crypto.price_change_percentage_24h >= 0 ? '+' : ''}
                    {crypto.price_change_percentage_24h?.toFixed(2)}%
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
