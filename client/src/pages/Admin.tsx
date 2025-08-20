import { useEffect, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Crown, Percent, DollarSign } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import { User, CommissionSettings } from "@shared/schema";

interface CommissionData {
  settings: CommissionSettings;
  totalCommissions: string;
  monthlyCommissions: string;
}

export default function Admin() {
  const { toast } = useToast();
  const { user, isAuthenticated, isLoading } = useAuth() as { user: User | null, isAuthenticated: boolean, isLoading: boolean };
  const queryClient = useQueryClient();
  const [tradingCommission, setTradingCommission] = useState("");
  const [withdrawalCommission, setWithdrawalCommission] = useState("");

  const { data: commissionData, isLoading: commissionLoading } = useQuery<CommissionData>({
    queryKey: ["/api/admin/commissions"],
    retry: false,
  });

  const updateCommissionMutation = useMutation({
    mutationFn: async (data: { tradingCommission: string; withdrawalCommission: string }) => {
      return await apiRequest("PUT", "/api/admin/commissions", data);
    },
    onSuccess: () => {
      toast({
        title: "Éxito",
        description: "Comisiones actualizadas correctamente",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/commissions"] });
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
        description: error.message || "Error al actualizar comisiones",
        variant: "destructive",
      });
    },
  });

  // Redirect if not authenticated or not admin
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

    if (!isLoading && isAuthenticated && !user?.isAdmin) {
      toast({
        title: "Acceso denegado",
        description: "No tienes permisos de administrador",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/";
      }, 1000);
      return;
    }
  }, [isAuthenticated, isLoading, user, toast]);

  // Update form when data loads
  useEffect(() => {
    if (commissionData?.settings) {
      setTradingCommission(commissionData.settings.tradingCommission);
      setWithdrawalCommission(commissionData.settings.withdrawalCommission);
    }
  }, [commissionData]);

  if (isLoading || commissionLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-text-primary">Cargando panel de administración...</div>
      </div>
    );
  }

  if (!user?.isAdmin) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-text-secondary">Acceso denegado</div>
      </div>
    );
  }

  const handleUpdateCommissions = () => {
    if (!tradingCommission || !withdrawalCommission) {
      toast({
        title: "Error",
        description: "Completa todos los campos",
        variant: "destructive",
      });
      return;
    }

    updateCommissionMutation.mutate({
      tradingCommission,
      withdrawalCommission,
    });
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-text-primary mb-6 flex items-center">
          <Crown className="mr-3 text-yellow-400" />
          Panel de Administración
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Commission Stats */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="bg-dark-secondary border-border-dark" data-testid="card-total-commissions">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-text-muted text-sm">Comisiones Totales</p>
                  <p className="text-2xl font-bold text-green-accent" data-testid="text-total-commissions-admin">
                    ${parseFloat(commissionData?.totalCommissions || "0").toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </p>
                </div>
                <div className="w-12 h-12 bg-green-accent bg-opacity-20 rounded-lg flex items-center justify-center">
                  <DollarSign className="h-6 w-6 text-green-accent" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-dark-secondary border-border-dark" data-testid="card-monthly-commissions">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-text-muted text-sm">Comisiones del Mes</p>
                  <p className="text-2xl font-bold text-green-accent" data-testid="text-monthly-commissions">
                    ${parseFloat(commissionData?.monthlyCommissions || "0").toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </p>
                </div>
                <div className="w-12 h-12 bg-green-accent bg-opacity-20 rounded-lg flex items-center justify-center">
                  <Percent className="h-6 w-6 text-green-accent" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Commission Configuration */}
        <div className="gradient-border" data-testid="card-commission-config">
          <div className="gradient-border-content">
            <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center">
              <Crown className="text-yellow-400 mr-2" />
              Configuración de Comisiones
            </h3>
            
            <div className="space-y-4">
              <div>
                <Label className="text-text-muted text-sm mb-2 block">
                  Comisión de Trading (%)
                </Label>
                <Input
                  type="number"
                  step="0.0001"
                  value={tradingCommission}
                  onChange={(e) => setTradingCommission(e.target.value)}
                  className="bg-dark-tertiary border-border-dark text-text-primary"
                  data-testid="input-trading-commission"
                />
              </div>
              
              <div>
                <Label className="text-text-muted text-sm mb-2 block">
                  Comisión de Retiro (%)
                </Label>
                <Input
                  type="number"
                  step="0.0001"
                  value={withdrawalCommission}
                  onChange={(e) => setWithdrawalCommission(e.target.value)}
                  className="bg-dark-tertiary border-border-dark text-text-primary"
                  data-testid="input-withdrawal-commission"
                />
              </div>
              
              <Button
                onClick={handleUpdateCommissions}
                disabled={updateCommissionMutation.isPending}
                className="w-full bg-blue-accent hover:bg-blue-accent/80 text-white font-medium py-2 rounded-lg transition-colors"
                data-testid="button-update-commissions"
              >
                {updateCommissionMutation.isPending ? "Actualizando..." : "Actualizar Comisiones"}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
