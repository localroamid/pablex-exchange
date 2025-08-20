export default function App() {
  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#111827',
      color: 'white',
      fontFamily: 'Arial, sans-serif',
      padding: '20px'
    }}>
      {/* Header */}
      <div style={{
        backgroundColor: '#1f2937',
        padding: '20px',
        borderRadius: '8px',
        marginBottom: '20px',
        textAlign: 'center'
      }}>
        <h1 style={{ color: '#10b981', fontSize: '36px', margin: '0' }}>
          Pablex 🚀
        </h1>
        <p style={{ color: '#9ca3af', margin: '10px 0 0 0' }}>
          Tu Exchange de Criptomonedas
        </p>
      </div>

      {/* Main Content */}
      <div style={{
        backgroundColor: '#1f2937',
        padding: '30px',
        borderRadius: '8px',
        textAlign: 'center'
      }}>
        <h2 style={{ color: '#10b981', fontSize: '24px', marginBottom: '20px' }}>
          ¡Bienvenido a Pablex!
        </h2>
        
        <p style={{ color: '#d1d5db', marginBottom: '30px' }}>
          Tu plataforma de intercambio de criptomonedas está lista para usar.
        </p>

        {/* Login Button */}
        <button
          onClick={() => window.location.href = '/api/login'}
          style={{
            backgroundColor: '#10b981',
            color: 'white',
            padding: '15px 30px',
            fontSize: '18px',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            marginBottom: '30px',
            display: 'block',
            margin: '0 auto 30px auto'
          }}
          onMouseOver={(e) => (e.target as HTMLElement).style.backgroundColor = '#059669'}
          onMouseOut={(e) => (e.target as HTMLElement).style.backgroundColor = '#10b981'}
        >
          🔐 Iniciar Sesión
        </button>

        {/* Features */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '20px',
          marginTop: '30px'
        }}>
          <div style={{
            backgroundColor: '#374151',
            padding: '20px',
            borderRadius: '8px'
          }}>
            <div style={{ fontSize: '30px', marginBottom: '10px' }}>💰</div>
            <h3 style={{ color: '#10b981', margin: '0 0 10px 0' }}>Billetera</h3>
            <p style={{ color: '#9ca3af', margin: '0' }}>
              Obtén $5,000 USD de prueba para comenzar
            </p>
          </div>

          <div style={{
            backgroundColor: '#374151',
            padding: '20px',
            borderRadius: '8px'
          }}>
            <div style={{ fontSize: '30px', marginBottom: '10px' }}>🔄</div>
            <h3 style={{ color: '#3b82f6', margin: '0 0 10px 0' }}>Trading</h3>
            <p style={{ color: '#9ca3af', margin: '0' }}>
              Intercambia entre Bitcoin, Ethereum y más
            </p>
          </div>

          <div style={{
            backgroundColor: '#374151',
            padding: '20px',
            borderRadius: '8px'
          }}>
            <div style={{ fontSize: '30px', marginBottom: '10px' }}>📊</div>
            <h3 style={{ color: '#8b5cf6', margin: '0 0 10px 0' }}>Historial</h3>
            <p style={{ color: '#9ca3af', margin: '0' }}>
              Revisa todas tus transacciones
            </p>
          </div>
        </div>

        {/* PWA Info */}
        <div style={{
          backgroundColor: '#1e40af',
          padding: '20px',
          borderRadius: '8px',
          marginTop: '30px'
        }}>
          <h3 style={{ color: 'white', margin: '0 0 10px 0' }}>
            📱 App para Android
          </h3>
          <p style={{ color: '#ddd', margin: '0' }}>
            Pablex funciona como una PWA. Puedes instalarla en tu teléfono Android desde el navegador.
          </p>
        </div>

        {/* Instructions */}
        <div style={{
          backgroundColor: '#059669',
          padding: '20px',
          borderRadius: '8px',
          marginTop: '20px'
        }}>
          <h3 style={{ color: 'white', margin: '0 0 15px 0' }}>
            🚀 Cómo empezar:
          </h3>
          <div style={{ textAlign: 'left', color: 'white' }}>
            <div style={{ marginBottom: '8px' }}>
              <strong>1.</strong> Haz clic en "Iniciar Sesión"
            </div>
            <div style={{ marginBottom: '8px' }}>
              <strong>2.</strong> Ve a tu billetera y obtén fondos de prueba
            </div>
            <div style={{ marginBottom: '8px' }}>
              <strong>3.</strong> ¡Empieza a hacer trading!
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div style={{
        textAlign: 'center',
        marginTop: '30px',
        color: '#6b7280'
      }}>
        <p>Pablex - Exchange de Criptomonedas 2024</p>
        <p style={{ fontSize: '14px' }}>
          🔒 Seguro • ⚡ Rápido • 📱 Mobile-Ready
        </p>
      </div>
    </div>
  );
}