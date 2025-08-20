import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Wallet, ArrowUp, BarChart3, Percent } from "lucide-react";
import MarketTable from "@/components/MarketTable";
import Portfolio from "@/components/Portfolio";
import PriceChart from "@/components/PriceChart";
import TradingForm from "@/components/TradingForm";
import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { User, Portfolio as PortfolioType, Transaction } from "@shared/schema";

export default function Dashboard() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading } = useAuth();

  const { data: portfolio, isLoading: portfolioLoading } = useQuery<(PortfolioType & { currentPrice?: number, priceChange24h?: number })[]>({
    queryKey: ["/api/portfolio"],
    retry: false,
  });

  const { data: commissionData } = useQuery<{ totalCommissions: string, monthlyCommissions: string }>({
    queryKey: ["/api/admin/commissions"],
    retry: false,
  });

  const { data: transactions } = useQuery<Transaction[]>({
    queryKey: ["/api/transactions"],
    retry: false,
  });

  // Redirect to home if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "No autorizado",
        description: "Iniciando sesión...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, isLoading, toast]);

  if (isLoading || portfolioLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-text-primary">Cargando dashboard...</div>
      </div>
    );
  }

  const totalBalance = portfolio?.reduce((total: number, item: PortfolioType & { currentPrice?: number }) => {
    const balance = parseFloat(item.balance);
    const price = item.currentPrice || 0;
    return total + (balance * price);
  }, 0) || 0;

  const availableBalance = portfolio?.find((item: PortfolioType) => item.cryptoId === 'usd')?.balance || "0";
  
  const dailyGains = portfolio?.reduce((total: number, item: PortfolioType & { currentPrice?: number, priceChange24h?: number }) => {
    const balance = parseFloat(item.balance);
    const price = item.currentPrice || 0;
    const change = item.priceChange24h || 0;
    return total + (balance * price * change / 100);
  }, 0) || 0;

  const activeOrders = transactions?.filter((tx: Transaction) => tx.status === 'pending').length || 0;

  return (
    <div className="space-y-6 md:space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-2xl md:text-3xl font-bold text-text-primary mb-4 md:mb-6">Dashboard</h2>
        
        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 mb-6 md:mb-8">
          <Card className="bg-dark-secondary border-border-dark hover-scale" data-testid="card-available-balance">
            <CardContent className="p-3 md:p-6">
              <div className="flex items-center justify-between">
                <div className="min-w-0 flex-1">
                  <p className="text-text-muted text-xs md:text-sm truncate">Balance Disponible</p>
                  <p className="text-base md:text-2xl font-bold text-text-primary truncate" data-testid="text-available-balance">
                    ${parseFloat(availableBalance).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </p>
                </div>
                <div className="w-8 h-8 md:w-12 md:h-12 bg-green-accent bg-opacity-20 rounded-lg flex items-center justify-center ml-2">
                  <Wallet className="h-4 w-4 md:h-6 md:w-6 text-green-accent" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-dark-secondary border-border-dark hover-scale" data-testid="card-daily-gains">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-text-muted text-sm">Ganancias 24h</p>
                  <p className={`text-2xl font-bold ${dailyGains >= 0 ? 'text-green-accent' : 'text-red-accent'}`} data-testid="text-daily-gains">
                    {dailyGains >= 0 ? '+' : ''}${Math.abs(dailyGains).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </p>
                </div>
                <div className="w-12 h-12 bg-green-accent bg-opacity-20 rounded-lg flex items-center justify-center">
                  <ArrowUp className="h-6 w-6 text-green-accent" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-dark-secondary border-border-dark hover-scale" data-testid="card-active-orders">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-text-muted text-sm">Órdenes Activas</p>
                  <p className="text-2xl font-bold text-text-primary" data-testid="text-active-orders">
                    {activeOrders}
                  </p>
                </div>
                <div className="w-12 h-12 bg-blue-accent bg-opacity-20 rounded-lg flex items-center justify-center">
                  <BarChart3 className="h-6 w-6 text-blue-accent" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-dark-secondary border-border-dark hover-scale" data-testid="card-commissions">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-text-muted text-sm">Comisiones Ganadas</p>
                  <p className="text-2xl font-bold text-green-accent" data-testid="text-total-commissions">
                    ${parseFloat(commissionData?.totalCommissions || "0").toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </p>
                </div>
                <div className="w-12 h-12 bg-green-accent bg-opacity-20 rounded-lg flex items-center justify-center">
                  <Percent className="h-6 w-6 text-green-accent" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Market and Chart */}
        <div className="lg:col-span-2 space-y-6">
          <MarketTable />
          <PriceChart />
        </div>

        {/* Trading and Portfolio */}
        <div className="space-y-6">
          <TradingForm />
          <Portfolio />
        </div>
      </div>
    </div>
  );
}
