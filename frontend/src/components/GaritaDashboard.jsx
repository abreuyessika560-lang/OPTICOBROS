import React, { useState } from 'react';

const GaritaDashboard = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState('validar');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [codigo, setCodigo] = useState('');
  
  // Estados para manejar el flujo de validación + registro
  const [codigoVerificado, setCodigoVerificado] = useState(false);
  const [aptoDestino, setAptoDestino] = useState('');

  // --- DATOS DE EJEMPLO ---
  const historialVisitas = [
    { id: 1, fecha: '23/06/2026 08:30', nombre: 'Carlos Mendoza', cedula: '15.999.888', apto: '4B', placa: 'AA11BB2', metodo: 'Pase QR' },
    { id: 2, fecha: '23/06/2026 09:15', nombre: 'Ana Ramírez', cedula: '20.111.222', apto: '2A', placa: 'Sin vehículo', metodo: 'Manual' },
    { id: 3, fecha: '23/06/2026 10:05', nombre: 'Luis Pérez', cedula: '18.444.333', apto: '1C', placa: 'AB123CD', metodo: 'Código Manual' },
  ];

  const directorioServicios = [
    { id: 1, categoria: 'Emergencia', nombre: 'Bomberos Montalbán', telefono: '0212-4444444', agregadoPor: 'Administración', status: 'Verificado' },
    { id: 2, categoria: 'Emergencia', nombre: 'Policía Nacional (Cuadrante)', telefono: '0412-0000000', agregadoPor: 'Administración', status: 'Verificado' },
    { id: 3, categoria: 'Plomería', nombre: 'José Hernández', telefono: '0414-1112233', agregadoPor: 'Apto 4B', status: 'Recomendado por vecino' },
    { id: 4, categoria: 'Electricidad', nombre: 'Carlos Mendoza', telefono: '0424-9998877', agregadoPor: 'Apto 1C', status: 'Recomendado por vecino' },
  ];

  const handleVerificarCodigo = () => {
    if (!codigo) {
      alert("Por favor, ingrese o escanee un código primero.");
      return;
    }
    // Simulamos que el código es válido y va al apartamento 4B
    setAptoDestino('4B');
    setCodigoVerificado(true);
  };

  const handleRegistroConCodigo = (e) => {
    e.preventDefault();
    alert(`Visita autorizada y registrada con éxito para el Apto ${aptoDestino}.`);
    // Limpiamos la pantalla para el siguiente visitante
    setCodigo('');
    setCodigoVerificado(false);
    setAptoDestino('');
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setIsMenuOpen(false);
    // Reseteamos estados al cambiar de pestaña
    setCodigoVerificado(false);
    setCodigo('');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans relative overflow-x-hidden">
      
      {/* Capa oscura semitransparente cuando el menú está abierto */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-[60] transition-opacity"
          onClick={() => setIsMenuOpen(false)}
        ></div>
      )}

      {/* Menú Lateral Deslizante (Hamburguesa) */}
      <aside 
        className={`fixed inset-y-0 left-0 z-[70] w-72 bg-[#0197AF] text-white flex flex-col shadow-2xl transform transition-transform duration-300 ease-in-out ${
          isMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-6 border-b border-[#017a8e] flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold tracking-wide">MENÚ</h2>
            <p className="text-xs text-cyan-100 mt-1 uppercase tracking-wider">Garita</p>
          </div>
          <button onClick={() => setIsMenuOpen(false)} className="text-3xl p-1 text-white hover:text-[#00EEDO] transition-colors">&times;</button>
        </div>
        
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <button onClick={() => handleTabChange('validar')} className={`w-full text-left px-4 py-4 rounded-xl text-sm font-bold transition-colors ${activeTab === 'validar' ? 'bg-[#017a8e] border-l-4 border-[#00EEDO]' : 'hover:bg-[#017a8e] text-cyan-50'}`}>📸 Validar Ingreso</button>
          <button onClick={() => handleTabChange('servicios')} className={`w-full text-left px-4 py-4 rounded-xl text-sm font-bold transition-colors ${activeTab === 'servicios' ? 'bg-[#017a8e] border-l-4 border-[#00EEDO]' : 'hover:bg-[#017a8e] text-cyan-50'}`}>🚨 Directorio de Emergencias</button>
        </nav>
        
        <div className="p-6 border-t border-[#017a8e]">
          <button onClick={onLogout} className="w-full px-4 py-3 text-sm font-bold text-white bg-red-500/20 border border-red-500/30 rounded-xl hover:bg-red-600 transition-colors">Cerrar Sesión</button>
        </div>
      </aside>

      {/* Encabezado Principal */}
      <header className="bg-[#0197AF] text-white p-4 shadow-md sticky top-0 z-50 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsMenuOpen(true)}
            className="text-white text-3xl focus:outline-none hover:text-[#00EEDO] transition-colors p-1"
          >
            ☰
          </button>
          <div>
            <h1 className="text-xl md:text-3xl font-bold tracking-wide uppercase">Control de Acceso</h1>
            <p className="text-xs md:text-sm text-cyan-100 font-medium tracking-widest uppercase mt-1">Seguridad</p>
          </div>
        </div>
        <button 
          onClick={onLogout}
          className="hidden sm:block text-sm font-semibold text-white border border-white/30 px-4 py-2 rounded-lg hover:bg-white/10 transition duration-200"
        >
          Salir
        </button>
      </header>

      <main className="flex-1 p-4 md:p-8 max-w-4xl w-full mx-auto space-y-8">
        
        {/* --- VISTA: VALIDAR INGRESO (QR + TOMA DE DATOS) --- */}
        {activeTab === 'validar' && (
          <>
            <div className="animate-in fade-in duration-500 bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200">
              {!codigoVerificado ? (
                <div className="text-center">
                  <h2 className="text-2xl font-bold text-[#0197AF] mb-6">Validar Pase de Visitante</h2>
                  
                  <label className="block w-full max-w-sm mx-auto text-center p-12 border-4 border-dashed border-[#0197AF]/30 rounded-2xl cursor-pointer hover:border-[#0197AF] transition bg-slate-50 mb-8">
                    <div className="text-5xl mb-4">📸</div>
                    <span className="text-[#0197AF] font-bold text-lg">Activar Cámara</span>
                    <p className="text-gray-400 text-sm mt-2">Escanear código QR del visitante</p>
                    <input type="file" accept="image/*" capture="environment" className="hidden" onChange={(e) => setCodigo("ABC-9821")} />
                  </label>

                  <div className="relative max-w-sm mx-auto">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-gray-300"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="px-2 bg-white text-gray-500">O ingresar código manualmente</span>
                    </div>
                  </div>

                  <div className="max-w-sm mx-auto mt-8">
                    <input 
                      value={codigo} 
                      onChange={(e) => setCodigo(e.target.value.toUpperCase())} 
                      className="w-full p-4 border-2 border-gray-200 rounded-xl text-center text-xl font-mono tracking-widest uppercase focus:outline-none focus:border-[#00EEDO]" 
                      placeholder="EJ: ABC-1234" 
                    />
                    <button 
                      onClick={handleVerificarCodigo} 
                      className="w-full mt-4 bg-[#0197AF] text-white py-4 rounded-xl font-bold text-lg hover:bg-[#017a8e] transition shadow-md"
                    >
                      Verificar y Registrar Visita
                    </button>
                  </div>
                </div>
              ) : (
                <div className="animate-in slide-in-from-bottom-4 duration-500">
                  <h2 className="text-2xl font-bold text-[#0197AF] mb-4">Completar Datos del Visitante</h2>
                  
                  <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl flex items-start gap-3">
                    <span className="text-2xl">✅</span>
                    <div>
                      <p className="text-green-800 font-bold">Código válido: {codigo}</p>
                      <p className="text-green-600 text-sm mt-1">Autorizado por el <span className="font-black underline">Apartamento {aptoDestino}</span>. Por favor, registre los datos de identidad y vehículo.</p>
                    </div>
                  </div>

                  <form className="space-y-5" onSubmit={handleRegistroConCodigo}>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Nombre y Apellido</label>
                      <input placeholder="Ej: Carlos Mendoza" className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#00EEDO] outline-none transition" required />
                    </div>
                    
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Cédula de Identidad</label>
                      <input placeholder="Ej: 15.999.888" className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#00EEDO] outline-none transition" required />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Número de Placa (Vehículo)</label>
                      <input placeholder="Ej: AA11BB2 (Dejar en blanco si viene a pie)" className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#00EEDO] outline-none transition" />
                    </div>

                    <div className="flex gap-4 mt-6">
                      <button 
                        type="button" 
                        onClick={() => setCodigoVerificado(false)}
                        className="w-1/3 bg-slate-100 text-slate-600 py-4 rounded-xl font-bold hover:bg-slate-200 transition"
                      >
                        Cancelar
                      </button>
                      <button 
                        type="submit" 
                        className="w-2/3 bg-[#0197AF] text-white py-4 rounded-xl font-bold text-lg hover:bg-[#017a8e] transition shadow-md"
                      >
                        Registrar y Permitir Acceso
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>

            {/* CUADRO DE HISTORIAL DE VISITAS */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden animate-in fade-in duration-500">
              <div className="p-5 border-b border-gray-100 bg-gray-50">
                <h3 className="font-bold text-[#0197AF]">Historial de Accesos Recientes</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left whitespace-nowrap">
                  <thead className="bg-gray-50 text-gray-400 text-xs uppercase">
                    <tr>
                      <th className="p-4">Hora</th>
                      <th className="p-4">Visitante</th>
                      <th className="p-4">Cédula</th>
                      <th className="p-4">Destino</th>
                      <th className="p-4">Método</th>
                      <th className="p-4">Placa</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {historialVisitas.map((visita) => (
                      <tr key={visita.id} className="hover:bg-slate-50">
                        <td className="p-4 text-gray-500 text-sm font-medium">{visita.fecha}</td>
                        <td className="p-4 font-bold text-gray-700">{visita.nombre}</td>
                        <td className="p-4 text-gray-600">{visita.cedula}</td>
                        <td className="p-4 font-bold text-[#0197AF]">{visita.apto}</td>
                        <td className="p-4">
                          <span className={`px-2 py-1 rounded-md text-xs font-bold ${
                            visita.metodo.includes('QR') ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                          }`}>
                            {visita.metodo}
                          </span>
                        </td>
                        <td className="p-4 text-gray-500">{visita.placa}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {/* --- VISTA: DIRECTORIO DE SERVICIOS Y EMERGENCIAS --- */}
        {activeTab === 'servicios' && (
          <div className="animate-in fade-in duration-500">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-[#0197AF]">🚨 Directorio de Emergencias</h1>
                <p className="text-gray-500 mt-1 text-sm md:text-base">Contactos útiles para uso inmediato del personal de seguridad.</p>
              </div>
            </header>
            
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left whitespace-nowrap">
                  <thead className="bg-gray-50 text-gray-400 text-xs uppercase">
                    <tr>
                      <th className="p-4">Categoría</th>
                      <th className="p-4">Nombre / Entidad</th>
                      <th className="p-4">Teléfono</th>
                      <th className="p-4">Verificación</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {directorioServicios.map((srv) => (
                      <tr key={srv.id} className="hover:bg-gray-50">
                        <td className="p-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-bold ${srv.categoria === 'Emergencia' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'}`}>
                            {srv.categoria}
                          </span>
                        </td>
                        <td className="p-4 font-bold text-gray-700">{srv.nombre}</td>
                        <td className="p-4 text-[#0197AF] font-bold text-lg">{srv.telefono}</td>
                        <td className="p-4">
                           <span className={`text-xs font-bold ${srv.status === 'Verificado' ? 'text-green-600' : 'text-amber-500'}`}>
                            {srv.status === 'Verificado' ? '✅ ' : '⭐ '}{srv.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

      </main>
    </div>
  );
};

export default GaritaDashboard;