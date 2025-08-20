import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { 
  BarChart3, 
  ArrowLeftRight, 
  Coins, 
  History, 
  Wallet, 
  Settings,
  Crown
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { User, Portfolio as PortfolioType } from "@shared/schema";

interface SidebarProps {
  onItemClick?: () => void;
}

export default function Sidebar({ onItemClick }: SidebarProps) {
  const [location] = useLocation();
  const { user } = useAuth() as { user: User | null };

  const { data: portfolio } = useQuery<PortfolioType[]>({
    queryKey: ["/api/portfolio"],
    retry: false,
  });

  const totalBalance = portfolio?.reduce((total: number, item: PortfolioType & { currentPrice?: number }) => {
    const balance = parseFloat(item.balance);
    const price = item.currentPrice || 0;
    return total + (balance * price);
  }, 0) || 0;

  const navItems = [
    { path: "/", icon: BarChart3, label: "Dashboard" },
    { path: "/trading", icon: ArrowLeftRight, label: "Intercambio" },
    { path: "/markets", icon: Coins, label: "Mercados" },
    { path: "/history", icon: History, label: "Historial" },
    { path: "/wallet", icon: Wallet, label: "Billetera" },
    { path: "/settings", icon: Settings, label: "Configuración" },
  ];

  return (
    <aside className="w-64 bg-dark-secondary border-r border-border-dark min-h-screen p-4 md:p-6" data-testid="sidebar">
      <div className="space-y-6">
        {/* Balance Card */}
        <div className="bg-dark-tertiary rounded-lg p-4" data-testid="card-balance">
          <h3 className="text-text-secondary text-sm font-medium mb-3">Balance Total</h3>
          <div className="text-2xl font-bold text-text-primary" data-testid="text-total-balance">
            ${totalBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <div className="text-green-accent text-sm">+2.3% (24h)</div>
        </div>
        
        {/* Navigation */}
        <nav className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location === item.path;
            
            return (
              <Link key={item.path} href={item.path}>
                <a 
                  className={cn(
                    "flex items-center space-x-3 p-4 rounded-lg transition-colors touch-manipulation",
                    isActive 
                      ? "bg-dark-tertiary text-text-primary" 
                      : "text-text-secondary hover:text-text-primary hover:bg-dark-tertiary active:bg-dark-tertiary"
                  )}
                  data-testid={`nav-${item.label.toLowerCase().replace(' ', '-')}`}
                  onClick={onItemClick}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </a>
              </Link>
            );
          })}
          
          {/* Admin Panel */}
          {user?.isAdmin && (
            <Link href="/admin">
              <a 
                className={cn(
                  "flex items-center space-x-3 p-4 rounded-lg transition-colors touch-manipulation",
                  location === "/admin"
                    ? "bg-dark-tertiary text-text-primary" 
                    : "text-text-secondary hover:text-text-primary hover:bg-dark-tertiary active:bg-dark-tertiary"
                )}
                data-testid="nav-admin"
                onClick={onItemClick}
              >
                <Crown className="w-5 h-5" />
                <span className="font-medium">Admin Panel</span>
              </a>
            </Link>
          )}
        </nav>
      </div>
    </aside>
  );
}
