import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function Landing() {
  return (
    <div className="min-h-screen bg-dark-primary">
      {/* Hero Section */}
      <div className="container mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-green-accent to-blue-accent rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-2xl">P</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-text-primary">Pablex</h1>
          </div>
          <p className="text-xl md:text-2xl text-text-secondary mb-8 max-w-2xl mx-auto">
            El exchange de criptomonedas más avanzado y seguro para traders profesionales
          </p>
          <div className="space-y-4 md:space-y-0 md:space-x-4 md:flex md:justify-center">
            <Button 
              size="lg" 
              className="bg-green-accent hover:bg-green-accent/80 text-white w-full md:w-auto"
              onClick={() => window.location.href = "/api/login"}
              data-testid="button-login"
            >
              Comenzar Trading
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-border-dark text-text-primary hover:bg-dark-secondary w-full md:w-auto"
              data-testid="button-learn-more"
            >
              Conocer Más
            </Button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <Card className="bg-dark-secondary border-border-dark hover-scale">
            <CardHeader>
              <div className="w-12 h-12 bg-green-accent bg-opacity-20 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-green-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <CardTitle className="text-text-primary">Trading Avanzado</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-text-secondary">
                Herramientas profesionales para trading con gráficos en tiempo real y análisis técnico avanzado.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="bg-dark-secondary border-border-dark hover-scale">
            <CardHeader>
              <div className="w-12 h-12 bg-blue-accent bg-opacity-20 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-blue-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <CardTitle className="text-text-primary">Máxima Seguridad</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-text-secondary">
                Tecnología de seguridad de vanguardia para proteger tus activos digitales con autenticación robusta.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="bg-dark-secondary border-border-dark hover-scale">
            <CardHeader>
              <div className="w-12 h-12 bg-green-accent bg-opacity-20 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-green-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              </div>
              <CardTitle className="text-text-primary">Comisiones Bajas</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-text-secondary">
                Estructura de comisiones competitivas que maximiza tus ganancias en cada operación.
              </CardDescription>
            </CardContent>
          </Card>
        </div>

        {/* Stats Section */}
        <div className="bg-dark-secondary rounded-lg p-8 border border-border-dark">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-green-accent mb-2">$500M+</div>
              <div className="text-text-secondary">Volumen Diario</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-accent mb-2">50+</div>
              <div className="text-text-secondary">Criptomonedas</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-accent mb-2">99.9%</div>
              <div className="text-text-secondary">Uptime</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-accent mb-2">1M+</div>
              <div className="text-text-secondary">Usuarios Activos</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
