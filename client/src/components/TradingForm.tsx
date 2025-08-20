import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowUpDown } from "lucide-react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { Cryptocurrency, CommissionSettings } from "@shared/schema";

interface MarketData {
  id: string;
  symbol: string;
  name: string;
  current_price: number;
  price_change_percentage_24h: number;
}

interface CommissionData {
  settings: CommissionSettings;
  totalCommissions: string;
  monthlyCommissions: string;
}

export default function TradingForm() {
  const [fromCrypto, setFromCrypto] = useState("usd");
  const [toCrypto, setToCrypto] = useState("bitcoin");
  const [fromAmount, setFromAmount] = useState("");
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data: cryptocurrencies } = useQuery<Cryptocurrency[]>({
    queryKey: ["/api/cryptocurrencies"],
    retry: false,
  });

  const { data: marketData } = useQuery<MarketData[]>({
    queryKey: ["/api/market/prices"],
    retry: false,
  });

  const { data: commissionSettings } = useQuery<CommissionData>({
    queryKey: ["/api/admin/commissions"],
    retry: false,
  });

  const tradeMutation = useMutation({
    mutationFn: async (data: { fromCryptoId: string; toCryptoId: string; fromAmount: string }) => {
      return await apiRequest("POST", "/api/trade", data);
    },
    onSuccess: () => {
      toast({
        title: "Éxito",
        description: "Intercambio completado exitosamente",
      });
      setFromAmount("");
      queryClient.invalidateQueries({ queryKey: ["/api/portfolio"] });
      queryClient.invalidateQueries({ queryKey: ["/api/transactions"] });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "No autorizado",
          description: "Iniciando sesión nuevamente...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: error.message || "Error al procesar el intercambio",
        variant: "destructive",
      });
    },
  });

  const getPrice = (cryptoId: string) => {
    if (cryptoId === 'usd') return 1;
    const market = marketData?.find(m => m.id === cryptoId);
    return market?.current_price || 0;
  };

  const calculateToAmount = () => {
    if (!fromAmount || fromAmount === "0") return "0";
    
    const fromPrice = getPrice(fromCrypto);
    const toPrice = getPrice(toCrypto);
    
    if (fromPrice === 0 || toPrice === 0) return "0";
    
    const amount = parseFloat(fromAmount);
    const baseAmount = amount * fromPrice;
    const toAmount = baseAmount / toPrice;
    
    // Apply commission
    const commission = commissionSettings?.settings?.tradingCommission ? parseFloat(commissionSettings.settings.tradingCommission) : 0.0025;
    const finalAmount = toAmount * (1 - commission);
    
    return finalAmount.toFixed(toCrypto === 'usd' ? 2 : 8);
  };

  const calculateCommission = () => {
    if (!fromAmount || fromAmount === "0") return "0";
    
    const fromPrice = getPrice(fromCrypto);
    const amount = parseFloat(fromAmount);
    const baseAmount = amount * fromPrice;
    
    const commission = commissionSettings?.settings?.tradingCommission ? parseFloat(commissionSettings.settings.tradingCommission) : 0.0025;
    const commissionAmount = baseAmount * commission;
    
    return commissionAmount.toFixed(2);
  };

  const handleTrade = async () => {
    if (!fromAmount || parseFloat(fromAmount) <= 0) {
      toast({
        title: "Monto inválido",
        description: "Ingresa un monto válido para intercambiar",
        variant: "destructive",
      });
      return;
    }

    tradeMutation.mutate({
      fromCryptoId: fromCrypto,
      toCryptoId: toCrypto,
      fromAmount: fromAmount,
    });
  };

  const handleSwap = () => {
    const temp = fromCrypto;
    setFromCrypto(toCrypto);
    setToCrypto(temp);
  };

  const getCryptoName = (id: string) => {
    const crypto = cryptocurrencies?.find(c => c.id === id);
    return crypto ? `${crypto.name} (${crypto.symbol.toUpperCase()})` : id.toUpperCase();
  };

  const availableCryptos = ["usd", "bitcoin", "ethereum", "litecoin"];

  return (
    <Card className="bg-dark-secondary border-border-dark">
      <CardHeader>
        <CardTitle className="text-text-primary">Intercambio de Criptomonedas</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        
        {/* From Currency Selection */}
        <div className="space-y-2">
          <Label className="text-text-secondary">Intercambiar desde:</Label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {availableCryptos.map((cryptoId) => (
              <Button
                key={cryptoId}
                variant={fromCrypto === cryptoId ? "default" : "outline"}
                size="sm"
                onClick={() => setFromCrypto(cryptoId)}
                className={
                  fromCrypto === cryptoId
                    ? "bg-green-accent text-white"
                    : "border-border-dark text-text-secondary hover:bg-dark-tertiary"
                }
                data-testid={`button-from-${cryptoId}`}
              >
                {getCryptoName(cryptoId).split('(')[1]?.replace(')', '') || cryptoId.toUpperCase()}
              </Button>
            ))}
          </div>
        </div>

        {/* Amount Input */}
        <div className="space-y-2">
          <Label htmlFor="from-amount" className="text-text-secondary">Monto</Label>
          <Input
            id="from-amount"
            type="number"
            placeholder="0.00"
            value={fromAmount}
            onChange={(e) => setFromAmount(e.target.value)}
            className="bg-dark-tertiary border-border-dark text-text-primary text-lg h-12"
            data-testid="input-from-amount"
          />
        </div>

        {/* Swap Button */}
        <div className="flex justify-center">
          <Button
            variant="ghost"
            size="icon"
            onClick={handleSwap}
            className="w-12 h-12 bg-dark-tertiary rounded-full text-text-primary hover:bg-border-dark transition-colors touch-manipulation"
            data-testid="button-swap"
          >
            <ArrowUpDown className="h-5 w-5" />
          </Button>
        </div>

        {/* To Currency Selection */}
        <div className="space-y-2">
          <Label className="text-text-secondary">Intercambiar a:</Label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {availableCryptos.map((cryptoId) => (
              <Button
                key={cryptoId}
                variant={toCrypto === cryptoId ? "default" : "outline"}
                size="sm"
                onClick={() => setToCrypto(cryptoId)}
                className={
                  toCrypto === cryptoId
                    ? "bg-blue-accent text-white"
                    : "border-border-dark text-text-secondary hover:bg-dark-tertiary"
                }
                data-testid={`button-to-${cryptoId}`}
              >
                {getCryptoName(cryptoId).split('(')[1]?.replace(')', '') || cryptoId.toUpperCase()}
              </Button>
            ))}
          </div>
        </div>

        {/* Result Display */}
        <div className="bg-dark-tertiary p-4 rounded-lg space-y-2">
          <div className="flex justify-between">
            <span className="text-text-muted">Recibirás:</span>
            <span className="text-text-primary font-medium" data-testid="text-to-amount">
              {calculateToAmount()} {getCryptoName(toCrypto).split('(')[1]?.replace(')', '') || toCrypto.toUpperCase()}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-text-muted">Comisión:</span>
            <span className="text-text-secondary text-sm" data-testid="text-commission">
              ${calculateCommission()} USD
            </span>
          </div>
        </div>

        {/* Trade Button */}
        <Button
          onClick={handleTrade}
          disabled={tradeMutation.isPending || !fromAmount || parseFloat(fromAmount) <= 0}
          className="w-full bg-green-accent hover:bg-green-accent/80 text-white font-semibold py-4 rounded-lg transition-colors disabled:opacity-50 text-lg touch-manipulation"
          data-testid="button-trade"
        >
          {tradeMutation.isPending ? "Procesando..." : "Intercambiar"}
        </Button>
      </CardContent>
    </Card>
  );
}