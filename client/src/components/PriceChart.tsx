import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function PriceChart() {
  return (
    <Card className="bg-dark-secondary border-border-dark">
      <CardHeader>
        <CardTitle className="text-text-primary">Gráfico de Precios</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-64 flex items-center justify-center">
          <div className="text-text-muted text-center">
            <p className="text-xl mb-2">📈</p>
            <p>Gráfico temporalmente deshabilitado</p>
            <p className="text-sm mt-2">Los precios se actualizan en tiempo real en las otras secciones</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}