import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Wallet as WalletIcon, 
  DollarSign,
  Bitcoin,
  CircleDollarSign,
  ArrowUpRight,
  ArrowDownLeft
} from "lucide-react";
import { User, Portfolio, Cryptocurrency } from "@shared/schema";
import { isUnauthorizedError } from "@/lib/authUtils";

export default function Wallet() {
  const { user, isAuthenticated, isLoading } = useAuth() as { user: User | null, isAuthenticated: boolean, isLoading: boolean };
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Redirect to home if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, isLoading, toast]);

  const { data: portfolio, isLoading: portfolioLoading } = useQuery<Portfolio[]>({
    queryKey: ["/api/portfolio"],
    retry: false,
  });

  const { data: cryptocurrencies } = useQuery<Cryptocurrency[]>({
    queryKey: ["/api/cryptocurrencies"],
    retry: false,
  });

  // Initialize balance mutation
  const initializeMutation = useMutation({
    mutationFn: async () => {
      const response = await fetch("/api/wallet/initialize", { 
        method: "POST",
        credentials: "include" 
      });
      if (!response.ok) throw new Error(await response.text());
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/portfolio"] });
      toast({
        title: "¡Balance iniciado!",
        description: "Se te ha otorgado $5,000 USD para comenzar a operar.",
        variant: "default",
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "No se pudo inicializar el balance",
        variant: "destructive",
      });
    },
  });

  const getCryptoIcon = (cryptoId: string) => {
    switch (cryptoId) {
      case 'bitcoin':
        return <Bitcoin className="h-6 w-6 text-orange-500" />;
      case 'ethereum':
        return <CircleDollarSign className="h-6 w-6 text-blue-500" />;
      case 'usd':
        return <DollarSign className="h-6 w-6 text-green-accent" />;
      default:
        return <WalletIcon className="h-6 w-6 text-text-secondary" />;
    }
  };

  if (isLoading || portfolioLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-text-primary">Cargando billetera...</div>
      </div>
    );
  }

  const hasBalance = portfolio && portfolio.length > 0;

  return (
    <div className="space-y-6 md:space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold text-text-primary mb-2">Mi Billetera</h2>
        <p className="text-text-muted">Gestiona tus criptomonedas y balances</p>
      </div>

      {/* Balance Cards */}
      {!hasBalance ? (
        <Card className="bg-dark-secondary border-border-dark">
          <CardContent className="p-8 text-center">
            <WalletIcon className="h-16 w-16 text-text-muted mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-text-primary mb-2">¡Comienza a operar!</h3>
            <p className="text-text-muted mb-6">
              Inicializa tu billetera con fondos de prueba para comenzar a intercambiar criptomonedas
            </p>
            <Button 
              onClick={() => initializeMutation.mutate()}
              disabled={initializeMutation.isPending}
              className="bg-green-accent hover:bg-green-accent/80 text-white text-lg py-3 px-6"
              data-testid="button-initialize"
            >
              {initializeMutation.isPending ? "Inicializando..." : "Obtener $5,000 USD de prueba"}
            </Button>
          </CardContent>
        </Card>
      ) : (
        <>
          {/* Balance Summary */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {portfolio.map((item) => {
              const balance = parseFloat(item.balance);
              const cryptoData = cryptocurrencies?.find(c => c.id === item.cryptoId);
              
              return (
                <Card key={item.id} className="bg-dark-secondary border-border-dark hover-scale" data-testid={`card-balance-${item.cryptoId}`}>
                  <CardContent className="p-4 md:p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        {getCryptoIcon(item.cryptoId)}
                        <div>
                          <h3 className="font-semibold text-text-primary">
                            {cryptoData?.name || item.cryptoId.toUpperCase()}
                          </h3>
                          <p className="text-text-muted text-sm">
                            {cryptoData?.symbol.toUpperCase() || item.cryptoId.toUpperCase()}
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div>
                        <p className="text-text-muted text-sm">Balance</p>
                        <p className="text-xl font-bold text-text-primary" data-testid={`text-balance-${item.cryptoId}`}>
                          {item.cryptoId === 'usd' 
                            ? `$${balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}`
                            : `${balance.toLocaleString('en-US', { minimumFractionDigits: 6 })} ${cryptoData?.symbol.toUpperCase()}`
                          }
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={() => window.location.href = "/trading"}
              className="bg-green-accent hover:bg-green-accent/80 text-white text-lg py-3 px-8"
              data-testid="button-go-trading"
            >
              🚀 Ir a Intercambiar
            </Button>
            <Button 
              onClick={() => window.location.href = "/history"}
              variant="outline"
              className="border-border-dark text-text-primary hover:bg-dark-tertiary text-lg py-3 px-8"
              data-testid="button-go-history"
            >
              📊 Ver Historial
            </Button>
          </div>

          {/* Recent Transactions Preview */}
          <Card className="bg-dark-secondary border-border-dark">
            <CardContent className="p-4 md:p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-text-primary">Actividad Reciente</h3>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => window.location.href = "/history"}
                  className="text-green-accent hover:text-green-accent hover:bg-green-accent/10"
                  data-testid="button-view-all-transactions"
                >
                  Ver todas <ArrowUpRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-dark-tertiary rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-accent bg-opacity-20 rounded-full flex items-center justify-center">
                      <ArrowDownLeft className="w-4 h-4 text-green-accent" />
                    </div>
                    <div>
                      <p className="text-text-primary font-medium">Balance Inicial</p>
                      <p className="text-text-muted text-sm">Fondos de prueba</p>
                    </div>
                  </div>
                  <p className="text-green-accent font-semibold">+$5,000.00</p>
                </div>
                
                <div className="text-center py-4">
                  <p className="text-text-muted">¡Ya tienes fondos! Ve a la sección de Intercambio para empezar a operar</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}