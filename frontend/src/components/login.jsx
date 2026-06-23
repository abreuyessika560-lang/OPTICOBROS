import React, { useState } from 'react';

const Login = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const response = await fetch('http://127.0.0.1:8000/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      if (response.ok) {
        onLoginSuccess(data.usuario);
      } else {
        setError(data.detail || 'Error al iniciar sesión');
      }
    } catch (err) {
      setError('Error de conexión.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    // Contenedor principal con la imagen de fondo
    <div 
      className="min-h-screen w-full flex items-center justify-center p-4 relative"
      style={{ 
        backgroundImage: "url('/login-bg.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      
      {/* Capa oscura semitransparente (overlay) para oscurecer un poco la foto y que la tarjeta blanca resalte al máximo */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Tarjeta flotante blanca (relative y z-10 aseguran que esté por encima de la capa oscura) */}
      <div className="w-full max-w-md p-8 bg-white rounded-2xl shadow-2xl border border-gray-100 relative z-10">
        
        {/* Título principal */}
        <h1 className="text-2xl font-black text-center text-[#0197AF] tracking-widest uppercase mb-2">
          OPTICOBROS CONDOMINIOS
        </h1>
        
        {/* Subtítulo en negrita */}
        <h2 className="text-xl font-bold text-center text-gray-800 mb-8">
          Acceso al sistema
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Correo Electrónico</label>
            <input 
              type="email" 
              placeholder="nombre@correo.com" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#00EEDO] focus:border-transparent transition-all" 
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Contraseña</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#00EEDO] focus:border-transparent transition-all" 
            />
          </div>
          
          {error && <p className="text-red-500 font-bold text-sm text-center bg-red-50 py-2 rounded-lg">{error}</p>}
          
          <button 
            type="submit" 
            className="w-full py-3 mt-4 bg-[#0197AF] text-white font-bold rounded-lg hover:bg-[#017a8e] transition-all duration-300 shadow-md tracking-wide"
          >
            {isLoading ? 'Autenticando...' : 'INGRESAR'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;