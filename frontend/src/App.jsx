import { useState } from 'react';
import Login from './components/Login';
import AdminDashboard from './components/AdminDashboard';
import PropietarioDashboard from './components/PropietarioDashboard';
import GaritaDashboard from './components/GaritaDashboard';

function App() {
  const [user, setUser] = useState(null);

  const handleLoginSuccess = (usuarioValidado) => {
    setUser(usuarioValidado);
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <div>
      {user ? (
        user.rol === 'Administrador' ? <AdminDashboard onLogout={handleLogout} /> : 
        user.rol === 'Vigilante' ? <GaritaDashboard onLogout={handleLogout} /> : 
        <PropietarioDashboard onLogout={handleLogout} />
      ) : (
        <Login onLoginSuccess={handleLoginSuccess} />
      )}
    </div>
  );
}

export default App;