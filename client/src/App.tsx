import React from 'react';

export default function App() {
  const handleLogin = () => {
    window.location.href = '/api/login';
  };

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#111827',
      color: 'white',
      fontFamily: 'Arial, sans-serif',
      padding: '20px',
      textAlign: 'center'
    }}>
      <h1 style={{ 
        color: '#10b981', 
        fontSize: '48px', 
        margin: '20px 0' 
      }}>
        🚀 Pablex
      </h1>
      
      <p style={{ 
        color: '#9ca3af', 
        fontSize: '18px', 
        margin: '20px 0' 
      }}>
        Tu Exchange de Criptomonedas
      </p>
      
      <div style={{
        backgroundColor: '#1f2937',
        padding: '30px',
        borderRadius: '12px',
        margin: '20px auto',
        maxWidth: '600px'
      }}>
        <h2 style={{ 
          color: '#10b981', 
          fontSize: '28px', 
          margin: '0 0 20px 0' 
        }}>
          ¡Aplicación Lista! ✅
        </h2>
        
        <p style={{ 
          color: '#d1d5db', 
          fontSize: '16px', 
          margin: '0 0 30px 0' 
        }}>
          Pablex está funcionando correctamente. Haz clic para comenzar.
        </p>
        
        <button 
          onClick={handleLogin}
          style={{
            backgroundColor: '#10b981',
            color: 'white',
            padding: '15px 40px',
            fontSize: '18px',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: 'bold',
            marginBottom: '20px'
          }}
        >
          🔐 Iniciar Sesión
        </button>
        
        <div style={{ 
          color: '#9ca3af', 
          fontSize: '14px' 
        }}>
          Una vez que inicies sesión, tendrás acceso a:
          <br />
          💰 Billetera • 🔄 Trading • 📊 Historial
        </div>
      </div>
      
      <div style={{
        backgroundColor: '#059669',
        padding: '20px',
        borderRadius: '8px',
        margin: '30px auto',
        maxWidth: '600px'
      }}>
        <h3 style={{ 
          color: 'white', 
          margin: '0 0 10px 0' 
        }}>
          📱 PWA para Android
        </h3>
        <p style={{ 
          color: 'white', 
          margin: '0', 
          fontSize: '14px' 
        }}>
          Puedes instalar Pablex como una app en tu teléfono Android desde el navegador.
        </p>
      </div>
    </div>
  );
}