import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState, useEffect, useRef } from "react";

export default function PriceChart() {
  const [selectedCoin, setSelectedCoin] = useState("bitcoin");
  const [selectedDays, setSelectedDays] = useState("7");
  const chartRef = useRef<HTMLCanvasElement>(null);
  const chartInstanceRef = useRef<any>(null);

  const { data: chartData, isLoading } = useQuery<number[][]>({
    queryKey: ["/api/market/chart", selectedCoin, selectedDays],
    retry: false,
  });

  useEffect(() => {
    if (chartData && chartRef.current) {
      import('chart.js/auto').then(({ default: Chart }) => {
        const ctx = chartRef.current?.getContext('2d');
        if (!ctx) return;

        // Destroy existing chart
        if (chartInstanceRef.current) {
          chartInstanceRef.current.destroy();
        }

        const labels = chartData.map((point: number[]) => {
          const date = new Date(point[0]);
          return date.toLocaleDateString('es-ES', { month: 'short', day: 'numeric' });
        });

        const prices = chartData.map((point: number[]) => point[1]);

        chartInstanceRef.current = new Chart(ctx, {
          type: 'line',
          data: {
            labels,
            datasets: [{
              label: selectedCoin.toUpperCase(),
              data: prices,
              borderColor: 'hsl(175 100% 41.6%)',
              backgroundColor: 'hsla(175, 100%, 41.6%, 0.1)',
              fill: true,
              tension: 0.4,
              pointRadius: 0,
              pointHoverRadius: 6,
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                display: false
              }
            },
            scales: {
              y: {
                beginAtZero: false,
                grid: {
                  color: 'hsl(215 12% 17.3%)'
                },
                ticks: {
                  color: 'hsl(215 12% 51.8%)',
                  callback: function(value: any) {
                    return '$' + value.toLocaleString();
                  }
                }
              },
              x: {
                grid: {
                  color: 'hsl(215 12% 17.3%)'
                },
                ticks: {
                  color: 'hsl(215 12% 51.8%)'
                }
              }
            },
            interaction: {
              intersect: false,
              mode: 'index'
            }
          }
        });
      });
    }

    return () => {
      if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy();
      }
    };
  }, [chartData, selectedCoin]);

  return (
    <Card className="bg-dark-secondary border-border-dark" data-testid="card-price-chart">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-text-primary">Gráfico de Precios</CardTitle>
          <div className="flex space-x-2">
            <Select value={selectedCoin} onValueChange={setSelectedCoin}>
              <SelectTrigger className="w-32 bg-dark-tertiary border-border-dark text-text-primary">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-dark-tertiary border-border-dark">
                <SelectItem value="bitcoin">Bitcoin</SelectItem>
                <SelectItem value="ethereum">Ethereum</SelectItem>
                <SelectItem value="litecoin">Litecoin</SelectItem>
              </SelectContent>
            </Select>
            <Select value={selectedDays} onValueChange={setSelectedDays}>
              <SelectTrigger className="w-20 bg-dark-tertiary border-border-dark text-text-primary">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-dark-tertiary border-border-dark">
                <SelectItem value="1">1d</SelectItem>
                <SelectItem value="7">7d</SelectItem>
                <SelectItem value="30">30d</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-64 bg-dark-tertiary rounded-lg p-4">
          {isLoading ? (
            <div className="flex items-center justify-center h-full text-text-secondary">
              Cargando gráfico...
            </div>
          ) : (
            <canvas ref={chartRef} className="w-full h-full" data-testid="chart-canvas" />
          )}
        </div>
      </CardContent>
    </Card>
  );
}
