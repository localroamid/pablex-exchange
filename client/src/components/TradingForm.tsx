import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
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
    const crypto = marketData?.find((item: MarketData) => item.id === cryptoId);
    return crypto?.current_price || 0;
  };

  const calculateToAmount = () => {
    if (!fromAmount || !marketData) return "0.00";
    
    const fromAmountNum = parseFloat(fromAmount);
    const fromPrice = getPrice(fromCrypto);
    const toPrice = getPrice(toCrypto);
    const commissionRate = parseFloat(commissionSettings?.settings?.tradingCommission || "0.0025");
    
    if (fromPrice === 0 || toPrice === 0) return "0.00";
    
    const fromValueUsd = fromAmountNum * fromPrice;
    const commission = fromValueUsd * commissionRate;
    const netValueUsd = fromValueUsd - commission;
    const toAmount = netValueUsd / toPrice;
    
    return toAmount.toFixed(8);
  };

  const calculateCommission = () => {
    if (!fromAmount || !marketData) return "0.00";
    
    const fromAmountNum = parseFloat(fromAmount);
    const fromPrice = getPrice(fromCrypto);
    const commissionRate = parseFloat(commissionSettings?.settings?.tradingCommission || "0.0025");
    
    const fromValueUsd = fromAmountNum * fromPrice;
    const commission = fromValueUsd * commissionRate;
    
    return commission.toFixed(2);
  };

  const handleSwap = () => {
    const temp = fromCrypto;
    setFromCrypto(toCrypto);
    setToCrypto(temp);
    setFromAmount("");
  };

  const handleTrade = () => {
    if (!fromAmount || parseFloat(fromAmount) <= 0) {
      toast({
        title: "Error",
        description: "Ingresa una cantidad válida",
        variant: "destructive",
      });
      return;
    }

    tradeMutation.mutate({
      fromCryptoId: fromCrypto,
      toCryptoId: toCrypto,
      fromAmount,
    });
  };

  const getCryptoName = (cryptoId: string) => {
    if (cryptoId === 'usd') return 'USD';
    const crypto = cryptocurrencies?.find((c: Cryptocurrency) => c.id === cryptoId);
    return crypto?.symbol?.toUpperCase() || cryptoId.toUpperCase();
  };

  return (
    <Card className="bg-dark-secondary border-border-dark" data-testid="card-trading-form">
      <CardHeader>
        <CardTitle className="text-text-primary">Intercambio Rápido</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* From */}
        <div>
          <Label className="text-text-muted text-sm mb-2 block">Desde</Label>
          <div className="flex space-x-2">
            <Select value={fromCrypto} onValueChange={setFromCrypto}>
              <SelectTrigger className="flex-1 bg-dark-tertiary border-border-dark text-text-primary">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-dark-tertiary border-border-dark">
                <SelectItem value="usd">USD</SelectItem>
                {cryptocurrencies?.filter((c: Cryptocurrency) => c.id !== 'usd').map((crypto: Cryptocurrency) => (
                  <SelectItem key={crypto.id} value={crypto.id}>
                    {crypto.symbol.toUpperCase()}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Input
              type="number"
              placeholder="0.00"
              value={fromAmount}
              onChange={(e) => setFromAmount(e.target.value)}
              className="flex-1 bg-dark-tertiary border-border-dark text-text-primary"
              data-testid="input-from-amount"
            />
          </div>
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

        {/* To */}
        <div>
          <Label className="text-text-muted text-sm mb-2 block">Hacia</Label>
          <div className="flex space-x-2">
            <Select value={toCrypto} onValueChange={setToCrypto}>
              <SelectTrigger className="flex-1 bg-dark-tertiary border-border-dark text-text-primary">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-dark-tertiary border-border-dark">
                <SelectItem value="usd">USD</SelectItem>
                {cryptocurrencies?.filter((c: Cryptocurrency) => c.id !== 'usd').map((crypto: Cryptocurrency) => (
                  <SelectItem key={crypto.id} value={crypto.id}>
                    {crypto.symbol.toUpperCase()}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Input
              type="number"
              value={calculateToAmount()}
              readOnly
              className="flex-1 bg-dark-tertiary border-border-dark text-text-primary"
              data-testid="input-to-amount"
            />
          </div>
        </div>

        {/* Transaction Summary */}
        <div className="bg-dark-tertiary rounded-lg p-4 space-y-2">
          <div className="flex justify-between items-center text-sm">
            <span className="text-text-muted">
              Comisión ({parseFloat(commissionSettings?.settings?.tradingCommission || "0.0025") * 100}%)
            </span>
            <span className="text-text-primary" data-testid="text-commission">
              ${calculateCommission()}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-text-muted text-sm">Total a recibir</span>
            <span className="text-text-primary font-semibold" data-testid="text-total-receive">
              {calculateToAmount()} {getCryptoName(toCrypto)}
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
