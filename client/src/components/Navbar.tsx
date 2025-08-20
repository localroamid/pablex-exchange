import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Bell, Menu } from "lucide-react";
import { User } from "@shared/schema";

interface NavbarProps {
  onMenuToggle?: () => void;
}

export default function Navbar({ onMenuToggle }: NavbarProps) {
  const { user } = useAuth() as { user: User | null };

  const getInitials = (firstName?: string | null, lastName?: string | null) => {
    if (!firstName && !lastName) return "U";
    return `${firstName?.[0] || ""}${lastName?.[0] || ""}`.toUpperCase();
  };

  const getDisplayName = (firstName?: string | null, lastName?: string | null, email?: string | null) => {
    if (firstName || lastName) {
      return `${firstName || ""} ${lastName || ""}`.trim();
    }
    return email || "Usuario";
  };

  return (
    <nav className="bg-dark-secondary border-b border-border-dark px-4 md:px-6 py-4" data-testid="navbar">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3 md:space-x-8">
          {/* Mobile Menu Button */}
          <Button 
            variant="ghost" 
            size="icon" 
            className="md:hidden text-text-primary hover:text-text-primary hover:bg-dark-tertiary"
            onClick={onMenuToggle}
            data-testid="button-mobile-menu"
          >
            <Menu className="h-6 w-6" />
          </Button>
          
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-green-accent to-blue-accent rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">P</span>
            </div>
            <h1 className="text-xl md:text-2xl font-bold text-text-primary">Pablex</h1>
          </div>
        </div>
        <div className="flex items-center space-x-2 md:space-x-4">
          <Button 
            variant="ghost" 
            size="icon" 
            className="text-text-secondary hover:text-text-primary hidden sm:flex"
            data-testid="button-notifications"
          >
            <Bell className="h-5 w-5" />
          </Button>
          <div className="flex items-center space-x-2">
            <div 
              className="w-8 h-8 bg-green-accent rounded-full flex items-center justify-center"
              data-testid="avatar-user"
            >
              <span className="text-white text-sm font-medium">
                {getInitials(user?.firstName, user?.lastName)}
              </span>
            </div>
            <span className="text-text-secondary hidden sm:inline" data-testid="text-username">
              {getDisplayName(user?.firstName, user?.lastName, user?.email)}
            </span>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => window.location.href = "/api/logout"}
              className="text-text-secondary hover:text-text-primary"
              data-testid="button-logout"
            >
              <span className="hidden sm:inline">Salir</span>
              <span className="sm:hidden">⋅⋅⋅</span>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
