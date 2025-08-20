import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Transaction } from "@shared/schema";

export default function History() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading } = useAuth();

  const { data: transactions, isLoading: transactionsLoading } = useQuery<Transaction[]>({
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

  if (isLoading || transactionsLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-text-primary">Cargando historial...</div>
      </div>
    );
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge className="bg-green-accent bg-opacity-20 text-green-accent">Completado</Badge>;
      case 'pending':
        return <Badge className="bg-yellow-500 bg-opacity-20 text-yellow-500">Pendiente</Badge>;
      case 'failed':
        return <Badge className="bg-red-accent bg-opacity-20 text-red-accent">Fallido</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  const getTypeBadge = (type: string) => {
    switch (type) {
      case 'buy':
        return <Badge className="bg-green-accent bg-opacity-20 text-green-accent">Compra</Badge>;
      case 'sell':
        return <Badge className="bg-red-accent bg-opacity-20 text-red-accent">Venta</Badge>;
      default:
        return <Badge>{type}</Badge>;
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-text-primary mb-6">Historial de Transacciones</h2>
      </div>

      <Card className="bg-dark-secondary border-border-dark" data-testid="card-transaction-history">
        <CardHeader>
          <CardTitle className="text-text-primary">Transacciones Recientes</CardTitle>
        </CardHeader>
        <CardContent>
          {!transactions || transactions.length === 0 ? (
            <div className="text-center py-8 text-text-secondary">
              No hay transacciones para mostrar
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-text-muted text-sm border-b border-border-dark">
                    <th className="text-left py-3">Fecha</th>
                    <th className="text-left py-3">Par</th>
                    <th className="text-left py-3">Tipo</th>
                    <th className="text-right py-3">Cantidad</th>
                    <th className="text-right py-3">Precio</th>
                    <th className="text-right py-3">Comisión</th>
                    <th className="text-right py-3">Estado</th>
                  </tr>
                </thead>
                <tbody className="text-text-primary">
                  {transactions.map((transaction: Transaction) => (
                    <tr 
                      key={transaction.id} 
                      className="border-b border-border-dark"
                      data-testid={`transaction-${transaction.id}`}
                    >
                      <td className="py-3">
                        {transaction.createdAt ? new Date(transaction.createdAt).toLocaleString('es-ES') : 'N/A'}
                      </td>
                      <td className="py-3">
                        {(transaction.fromCryptoId || '').toUpperCase()}/{(transaction.toCryptoId || '').toUpperCase()}
                      </td>
                      <td className="py-3">
                        {getTypeBadge(transaction.type)}
                      </td>
                      <td className="py-3 text-right" data-testid={`amount-${transaction.id}`}>
                        {parseFloat(transaction.fromAmount || '0').toFixed(8)} {(transaction.fromCryptoId || '').toUpperCase()}
                      </td>
                      <td className="py-3 text-right" data-testid={`price-${transaction.id}`}>
                        ${parseFloat(transaction.price || "0").toLocaleString('en-US', { minimumFractionDigits: 2 })}
                      </td>
                      <td className="py-3 text-right text-green-accent" data-testid={`commission-${transaction.id}`}>
                        ${parseFloat(transaction.commission || '0').toFixed(2)}
                      </td>
                      <td className="py-3 text-right">
                        {getStatusBadge(transaction.status)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
