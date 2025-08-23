import React, { useState } from 'react';
import { Router, Route, useLocation, Link } from 'wouter';
import { useAuth } from './hooks/useAuth';
import Portfolio from './components/Portfolio';
import TradingPage from './pages/TradingPage';
import ConverterPage from './pages/ConverterPage';
import WithdrawPage from './pages/WithdrawPage';
import SimpleHistory from './pages/SimpleHistory';

// 📱 COMPONENTE DE LOGIN MÓVIL
function MobileLogin() {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
      const body = isLogin
        ? { username, password }
        : { username, password, firstName, email };

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage(isLogin ? '✅ Bienvenido a Pablex!' : '✅ Cuenta creada exitosamente!');
        setTimeout(() => window.location.reload(), 1000);
      } else {
        setMessage(`❌ ${data.error || 'Error en la autenticación'}`);
      }
    } catch (error) {
      setMessage('❌ Error de conexión');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-black flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-transparent bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text">
            💰 Pablex
          </h1>
          <p className="text-gray-300 mt-2">Tu Exchange de Confianza</p>
        </div>

        {/* Formulario */}
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
          <div className="flex mb-6">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-3 text-center rounded-l-xl transition-all ${
                isLogin
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              Iniciar Sesión
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-3 text-center rounded-r-xl transition-all ${
                !isLogin
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              Registrarse
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <>
                <input
                  type="text"
                  placeholder="Nombre"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="w-full p-4 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none"
                  required
                />
                <input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-4 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none"
                  required
                />
              </>
            )}
            <input
              type="text"
              placeholder="Usuario"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full p-4 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none"
              required
            />
            <input
              type="password"
              placeholder="Contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-4 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none"
              required
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all disabled:opacity-50"
            >
              {loading ? '⏳ Procesando...' : (isLogin ? '🚀 Entrar' : '✨ Crear Cuenta')}
            </button>
          </form>

          {message && (
            <div className={`mt-4 p-3 rounded-xl text-center ${
              message.includes('✅') ? 'bg-green-600/20 text-green-400' : 'bg-red-600/20 text-red-400'
            }`}>
              {message}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// 📱 NAVEGACIÓN MÓVIL BOTTOM BAR
function MobileBottomNav() {
  const [location] = useLocation();

  const navItems = [
    { path: '/', icon: '💼', label: 'Home' },
    { path: '/trading', icon: '📈', label: 'Buy' },
    { path: '/convertidor', icon: '💱', label: 'Swap' },
    { path: '/retiros', icon: '📤', label: 'Send' },
    { path: '/transacciones', icon: '📋', label: 'Log' },
  ];

  return (
    <div 
      className="fixed bottom-0 left-0 right-0 bg-gray-900 border-t border-gray-700"
      style={{
        zIndex: '999999',
        height: '70px',
        paddingBottom: '10px'
      }}
    >
      <div 
        className="flex items-center justify-around h-full px-2"
        style={{ width: '100%' }}
      >
        {navItems.map((item) => (
          <Link key={item.path} href={item.path}>
            <a 
              className={`flex flex-col items-center justify-center py-2 transition-colors ${
                location === item.path
                  ? 'text-blue-400'
                  : 'text-gray-400 hover:text-white'
              }`}
              style={{ 
                minWidth: '60px',
                maxWidth: '60px',
                fontSize: '11px'
              }}
            >
              <span style={{ fontSize: '16px', marginBottom: '4px' }}>{item.icon}</span>
              <span style={{ fontSize: '10px', textAlign: 'center' }}>{item.label}</span>
            </a>
          </Link>
        ))}
      </div>
    </div>
  );
}

// 📱 HEADER MÓVIL
function MobileHeader({ user }: { user: any }) {
  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      window.location.reload();
    } catch (error) {
      console.error('Error en logout:', error);
    }
  };

  return (
    <div className="bg-gray-900/95 backdrop-blur-sm border-b border-gray-700 px-4 py-3 safe-area-inset-top">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-transparent bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text">
            Pablex
          </h1>
          <p className="text-sm text-gray-400">Hola, {user?.firstName || 'Usuario'}</p>
        </div>
        <button
          onClick={handleLogout}
          className="bg-red-600/20 text-red-400 px-3 py-2 rounded-lg text-sm hover:bg-red-600/30 transition-colors"
        >
          Salir
        </button>
      </div>
    </div>
  );
}

// 📱 CONTENIDO PRINCIPAL MÓVIL
function MobileAppContent({ user }: { user: any }) {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden" style={{paddingBottom: '85px'}}>
      <MobileHeader user={user} />
      
      <div className="p-3">
        <Route path="/">
          <div>
            <h2 className="text-2xl font-bold mb-6 text-center">💼 Mi Billetera</h2>
            <Portfolio />
          </div>
        </Route>
        <Route path="/trading" component={TradingPage} />
        <Route path="/convertidor" component={ConverterPage} />
        <Route path="/retiros" component={WithdrawPage} />
        <Route path="/transacciones" component={SimpleHistory} />
      </div>

      <MobileBottomNav />
    </div>
  );
}

// 📱 APP PRINCIPAL
export default function App() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin text-6xl mb-4">⚡</div>
          <p className="text-gray-400">Cargando Pablex...</p>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <div className="min-h-screen">
        {user ? (
          <MobileAppContent user={user} />
        ) : (
          <MobileLogin />
        )}
      </div>
    </Router>
  );
}