import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Wallet as WalletIcon, 
  Plus, 
  Minus, 
  ArrowUpRight, 
  ArrowDownLeft,
  DollarSign,
  Bitcoin,
  CircleDollarSign
} from "lucide-react";
import { User, Portfolio, Cryptocurrency } from "@shared/schema";
import { isUnauthorizedError } from "@/lib/authUtils";

export default function Wallet() {
  const { user, isAuthenticated, isLoading } = useAuth() as { user: User | null, isAuthenticated: boolean, isLoading: boolean };
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const [showDepositForm, setShowDepositForm] = useState(false);
  const [showWithdrawForm, setShowWithdrawForm] = useState(false);
  const [depositAmount, setDepositAmount] = useState("");
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [selectedCrypto, setSelectedCrypto] = useState("");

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

  // Deposit mutation
  const depositMutation = useMutation({
    mutationFn: async (data: { cryptoId: string; amount: string }) => {
      const response = await fetch("/api/wallet/deposit", {
        method: "POST",
        body: JSON.stringify(data),
        headers: { "Content-Type": "application/json" },
        credentials: "include"
      });
      if (!response.ok) throw new Error(await response.text());
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/portfolio"] });
      setDepositAmount("");
      setSelectedCrypto("");
      setShowDepositForm(false);
      toast({
        title: "¡Depósito exitoso!",
        description: `Se han agregado $${depositAmount} USD a tu cuenta.`,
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
        title: "Error en depósito",
        description: "No se pudo procesar el depósito",
        variant: "destructive",
      });
    },
  });

  // Withdraw mutation
  const withdrawMutation = useMutation({
    mutationFn: async (data: { cryptoId: string; amount: string }) => {
      const response = await fetch("/api/wallet/withdraw", {
        method: "POST",
        body: JSON.stringify(data),
        headers: { "Content-Type": "application/json" },
        credentials: "include"
      });
      if (!response.ok) throw new Error(await response.text());
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/portfolio"] });
      setWithdrawAmount("");
      setSelectedCrypto("");
      setShowWithdrawForm(false);
      toast({
        title: "¡Retiro exitoso!",
        description: `Se han retirado $${withdrawAmount} de tu cuenta.`,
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
        title: "Error en retiro",
        description: "No se pudo procesar el retiro. Verifica tu balance.",
        variant: "destructive",
      });
    },
  });

  const handleDeposit = () => {
    if (!selectedCrypto || !depositAmount || parseFloat(depositAmount) <= 0) {
      toast({
        title: "Datos inválidos",
        description: "Selecciona una moneda y ingresa un monto válido",
        variant: "destructive",
      });
      return;
    }
    
    depositMutation.mutate({ cryptoId: selectedCrypto, amount: depositAmount });
  };

  const handleWithdraw = () => {
    if (!selectedCrypto || !withdrawAmount || parseFloat(withdrawAmount) <= 0) {
      toast({
        title: "Datos inválidos",
        description: "Selecciona una moneda y ingresa un monto válido",
        variant: "destructive",
      });
      return;
    }
    
    withdrawMutation.mutate({ cryptoId: selectedCrypto, amount: withdrawAmount });
  };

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

  const formatCryptoName = (crypto: Portfolio) => {
    const cryptoData = cryptocurrencies?.find(c => c.id === crypto.cryptoId);
    return cryptoData ? `${cryptoData.name} (${cryptoData.symbol.toUpperCase()})` : crypto.cryptoId.toUpperCase();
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
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-text-primary">Mi Billetera</h2>
          <p className="text-text-muted mt-1">Gestiona tus criptomonedas y balances</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3">
          <Button 
            onClick={() => setShowDepositForm(!showDepositForm)}
            className="bg-green-accent hover:bg-green-accent/80 text-white" 
            data-testid="button-deposit"
          >
            <Plus className="w-4 h-4 mr-2" />
            Depositar
          </Button>
          <Button 
            onClick={() => setShowWithdrawForm(!showWithdrawForm)}
            variant="outline" 
            className="border-border-dark text-text-primary hover:bg-dark-tertiary" 
            data-testid="button-withdraw"
          >
            <Minus className="w-4 h-4 mr-2" />
            Retirar
          </Button>
        </div>
      </div>

      {/* Deposit Form */}
      {showDepositForm && (
        <Card className="bg-dark-secondary border-border-dark">
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Depositar Fondos</h3>
            <div className="space-y-4">
              <div>
                <Label htmlFor="deposit-crypto" className="text-text-secondary">Moneda</Label>
                <Select value={selectedCrypto} onValueChange={setSelectedCrypto}>
                  <SelectTrigger className="bg-dark-tertiary border-border-dark text-text-primary" data-testid="select-deposit-crypto">
                    <SelectValue placeholder="Seleccionar moneda" />
                  </SelectTrigger>
                  <SelectContent className="bg-dark-secondary border-border-dark">
                    <SelectItem value="usd">USD ($)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="deposit-amount" className="text-text-secondary">Monto</Label>
                <Input
                  id="deposit-amount"
                  type="number"
                  placeholder="0.00"
                  value={depositAmount}
                  onChange={(e) => setDepositAmount(e.target.value)}
                  className="bg-dark-tertiary border-border-dark text-text-primary"
                  data-testid="input-deposit-amount"
                />
              </div>
              <div className="flex gap-2">
                <Button 
                  onClick={handleDeposit}
                  disabled={depositMutation.isPending}
                  className="bg-green-accent hover:bg-green-accent/80"
                  data-testid="button-confirm-deposit"
                >
                  {depositMutation.isPending ? "Procesando..." : "Confirmar Depósito"}
                </Button>
                <Button 
                  onClick={() => setShowDepositForm(false)}
                  variant="outline"
                  className="border-border-dark text-text-primary hover:bg-dark-tertiary"
                >
                  Cancelar
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Withdraw Form */}
      {showWithdrawForm && (
        <Card className="bg-dark-secondary border-border-dark">
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Retirar Fondos</h3>
            <div className="space-y-4">
              <div>
                <Label htmlFor="withdraw-crypto" className="text-text-secondary">Moneda</Label>
                <Select value={selectedCrypto} onValueChange={setSelectedCrypto}>
                  <SelectTrigger className="bg-dark-tertiary border-border-dark text-text-primary" data-testid="select-withdraw-crypto">
                    <SelectValue placeholder="Seleccionar moneda" />
                  </SelectTrigger>
                  <SelectContent className="bg-dark-secondary border-border-dark">
                    {portfolio?.map((item) => (
                      <SelectItem key={item.id} value={item.cryptoId}>
                        {formatCryptoName(item)} - Balance: {parseFloat(item.balance).toLocaleString()}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="withdraw-amount" className="text-text-secondary">Monto</Label>
                <Input
                  id="withdraw-amount"
                  type="number"
                  placeholder="0.00"
                  value={withdrawAmount}
                  onChange={(e) => setWithdrawAmount(e.target.value)}
                  className="bg-dark-tertiary border-border-dark text-text-primary"
                  data-testid="input-withdraw-amount"
                />
              </div>
              <div className="flex gap-2">
                <Button 
                  onClick={handleWithdraw}
                  disabled={withdrawMutation.isPending}
                  className="bg-red-accent hover:bg-red-accent/80"
                  data-testid="button-confirm-withdraw"
                >
                  {withdrawMutation.isPending ? "Procesando..." : "Confirmar Retiro"}
                </Button>
                <Button 
                  onClick={() => setShowWithdrawForm(false)}
                  variant="outline"
                  className="border-border-dark text-text-primary hover:bg-dark-tertiary"
                >
                  Cancelar
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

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
              className="bg-green-accent hover:bg-green-accent/80 text-white"
              data-testid="button-initialize"
            >
              {initializeMutation.isPending ? "Inicializando..." : "Obtener $5,000 USD de prueba"}
            </Button>
          </CardContent>
        </Card>
      ) : (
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
      )}

      {/* Recent Transactions Preview */}
      {hasBalance && (
        <Card className="bg-dark-secondary border-border-dark">
          <CardContent className="p-4 md:p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-text-primary">Transacciones Recientes</h3>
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
                    <p className="text-text-primary font-medium">Depósito USD</p>
                    <p className="text-text-muted text-sm">Fondos iniciales</p>
                  </div>
                </div>
                <p className="text-green-accent font-semibold">+$5,000.00</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}