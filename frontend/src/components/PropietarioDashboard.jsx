import React, { useState } from 'react';

const PropietarioDashboard = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState('cuenta');
  const [qrGenerated, setQrGenerated] = useState(false);
  const [ticketEnviado, setTicketEnviado] = useState(false);
  const [pagoEnviado, setPagoEnviado] = useState(false);
  
  // NUEVO: Estado para controlar el menú hamburguesa
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // --- DATOS DE EJEMPLO ---

  const incidenciasComunidad = [
    { id: 1, fecha: '22/06/2026', titulo: 'Falla de luz pasillo piso 4', estado: 'En revisión' },
    { id: 2, fecha: '20/06/2026', titulo: 'Filtración estacionamiento sótano 1', estado: 'Atendido' },
  ];

  const historialPagos = [
    { id: 1, fecha: '05/05/2026', referencia: '003456', monto: '$45.00', estado: 'Aprobado' },
    { id: 2, fecha: '05/06/2026', referencia: '008912', monto: '$45.00', estado: 'En Revisión' },
  ];

  const historialVisitas = [
    { id: 1, fecha: '18/06/2026 14:30', nombre: 'Carlos Mendoza', cedula: '15.999.888', placa: 'AA11BB2', estado: 'Ingresó' },
    { id: 2, fecha: '10/06/2026 09:15', nombre: 'Ana Ramírez', cedula: '20.111.222', placa: 'Sin vehículo', estado: 'Ingresó' },
  ];

  const directorioServicios = [
    { id: 1, categoria: 'Emergencia', nombre: 'Bomberos Montalbán', telefono: '0212-4444444', agregadoPor: 'Administración', status: 'Verificado' },
    { id: 2, categoria: 'Plomería', nombre: 'José Hernández', telefono: '0414-1112233', agregadoPor: 'Apto 4B', status: 'Recomendado por vecino' },
    { id: 3, categoria: 'Electricidad', nombre: 'Carlos Mendoza', telefono: '0424-9998877', agregadoPor: 'Apto 1C', status: 'Recomendado por vecino' },
  ];

  // NUEVO: Función para cambiar de pestaña y cerrar el menú automáticamente
  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans relative overflow-x-hidden">
      
      {/* NUEVO: Capa oscura semitransparente cuando el menú está abierto */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-[60] transition-opacity"
          onClick={() => setIsMenuOpen(false)}
        ></div>
      )}

      {/* NUEVO: Menú Lateral Deslizante (Hamburguesa) */}
      <aside 
        className={`fixed inset-y-0 left-0 z-[70] w-72 bg-[#0197AF] text-white flex flex-col shadow-2xl transform transition-transform duration-300 ease-in-out ${
          isMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-6 border-b border-[#017a8e] flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold tracking-wide">MENÚ PRINCIPAL</h2>
            <p className="text-xs text-cyan-100 mt-1 uppercase tracking-wider">OptiCobros</p>
          </div>
          <button onClick={() => setIsMenuOpen(false)} className="text-3xl p-1 text-white hover:text-[#00EEDO] transition-colors">&times;</button>
        </div>
        
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <button onClick={() => handleTabChange('cuenta')} className={`w-full text-left px-4 py-4 rounded-xl text-sm font-bold transition-colors ${activeTab === 'cuenta' ? 'bg-[#017a8e] border-l-4 border-[#00EEDO]' : 'hover:bg-[#017a8e] text-cyan-50'}`}>💵 Mi Cuenta</button>
          <button onClick={() => handleTabChange('pago')} className={`w-full text-left px-4 py-4 rounded-xl text-sm font-bold transition-colors ${activeTab === 'pago' ? 'bg-[#017a8e] border-l-4 border-[#00EEDO]' : 'hover:bg-[#017a8e] text-cyan-50'}`}>🧾 Reportar Pago</button>
          <button onClick={() => handleTabChange('qr')} className={`w-full text-left px-4 py-4 rounded-xl text-sm font-bold transition-colors ${activeTab === 'qr' ? 'bg-[#017a8e] border-l-4 border-[#00EEDO]' : 'hover:bg-[#017a8e] text-cyan-50'}`}>🔑 Pases QR</button>
          <button onClick={() => handleTabChange('incidencias')} className={`w-full text-left px-4 py-4 rounded-xl text-sm font-bold transition-colors ${activeTab === 'incidencias' ? 'bg-[#017a8e] border-l-4 border-[#00EEDO]' : 'hover:bg-[#017a8e] text-cyan-50'}`}>⚠️ Reportar Incidencias</button>
          <button onClick={() => handleTabChange('servicios')} className={`w-full text-left px-4 py-4 rounded-xl text-sm font-bold transition-colors ${activeTab === 'servicios' ? 'bg-[#017a8e] border-l-4 border-[#00EEDO]' : 'hover:bg-[#017a8e] text-cyan-50'}`}>🛠️ Servicios y Emergencias</button>
        </nav>
        
        <div className="p-6 border-t border-[#017a8e]">
          <button onClick={onLogout} className="w-full px-4 py-3 text-sm font-bold text-white bg-red-500/20 border border-red-500/30 rounded-xl hover:bg-red-600 transition-colors">Cerrar Sesión</button>
        </div>
      </aside>

      {/* Encabezado Principal */}
      <header className="bg-[#0197AF] text-white p-4 shadow-md sticky top-0 z-50 flex justify-between items-center">
        <div className="flex items-center gap-4">
          {/* Botón para abrir el menú hamburguesa */}
          <button 
            onClick={() => setIsMenuOpen(true)}
            className="text-white text-3xl focus:outline-none hover:text-[#00EEDO] transition-colors p-1"
          >
            ☰
          </button>
          <div>
            <h1 className="text-xl md:text-3xl font-bold tracking-wide">PORTAL DE RESIDENTES</h1>
            <p className="text-xs md:text-sm text-cyan-100 font-medium tracking-widest uppercase mt-1">OptiCobros</p>
          </div>
        </div>
        {/* Botón de salir secundario (se oculta en móviles muy pequeños para no saturar) */}
        <button 
          onClick={onLogout}
          className="hidden sm:block text-sm font-semibold text-white border border-white/30 px-4 py-2 rounded-lg hover:bg-white/10 transition duration-200"
        >
          Salir
        </button>
      </header>

      <main className="flex-1 p-4 md:p-8 max-w-5xl w-full mx-auto">
        
        {/* --- PESTAÑA 1: MI CUENTA (BALANCE + INCIDENCIAS COMUNIDAD) --- */}
        {activeTab === 'cuenta' && (
          <div className="space-y-6 animate-in fade-in duration-500">
            {/* Balance */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-[#0197AF] text-sm font-bold uppercase tracking-wider mb-4">Balance Consolidado (Apto 4B)</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-slate-50 p-5 rounded-xl border border-slate-100">
                  <p className="text-xs text-gray-400 font-semibold uppercase">Deuda en Divisas</p>
                  <p className="text-4xl font-black text-[#0197AF] mt-1">$45.00</p>
                </div>
                <div className="bg-slate-50 p-5 rounded-xl border border-slate-100">
                  <p className="text-xs text-gray-400 font-semibold uppercase">Equivalente en Bolívares</p>
                  <p className="text-4xl font-black text-[#0197AF] mt-1">Bs. 1,638.90</p>
                </div>
              </div>
            </div>

            {/* Incidencias de la Comunidad */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-[#0197AF] text-sm font-bold uppercase tracking-wider mb-4">📢 Reportes de la Comunidad</h2>
              <div className="space-y-3">
                {incidenciasComunidad.map((inc) => (
                  <div key={inc.id} className="flex justify-between items-center p-4 bg-slate-50 rounded-xl border border-slate-100">
                    <div>
                      <p className="font-bold text-gray-700">{inc.titulo}</p>
                      <p className="text-xs text-gray-400 mt-1">Reportado el {inc.fecha}</p>
                    </div>
                    <span className={`text-xs font-bold px-3 py-1 rounded-full ${inc.estado === 'Atendido' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                      {inc.estado}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* --- PESTAÑA 2: REPORTAR PAGO --- */}
        {activeTab === 'pago' && (
          <div className="space-y-6 animate-in fade-in duration-500">
            {/* Formulario de Pago */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-[#0197AF] mb-6">🧾 Registrar Nuevo Pago</h2>
              {!pagoEnviado ? (
                <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setPagoEnviado(true); }}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Banco Origen</label>
                      <select className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#00EEDO] focus:border-transparent outline-none">
                        <option>Banesco</option><option>Mercantil</option><option>Provincial</option><option>Pago Móvil</option><option>Zelle</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Nro. de Referencia</label>
                      <input type="text" placeholder="Ej: 12345678" className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#00EEDO] outline-none" required />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Fecha del Pago</label>
                      <input type="date" className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#00EEDO] outline-none" required />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Monto Pagado</label>
                      <input type="number" step="0.01" placeholder="Ej: 45.00" className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#00EEDO] outline-none" required />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Comprobante (Captura o PDF)</label>
                    <input type="file" accept="image/*,.pdf" className="w-full p-3 border border-dashed border-gray-300 rounded-lg text-sm text-gray-500 cursor-pointer hover:border-[#0197AF] transition" required />
                  </div>
                  <button type="submit" className="w-full mt-4 bg-[#0197AF] text-white font-bold py-3 rounded-xl hover:bg-[#017a8e] transition shadow-md">
                    Enviar Reporte de Pago
                  </button>
                </form>
              ) : (
                <div className="text-center py-8">
                  <p className="text-5xl mb-4">✅</p>
                  <h3 className="text-xl font-bold text-[#0197AF]">Pago Reportado con Éxito</h3>
                  <p className="text-gray-500 mt-2">La administración validará la transacción pronto.</p>
                  <button onClick={() => setPagoEnviado(false)} className="mt-6 text-sm text-[#0197AF] underline font-bold">Reportar otro pago</button>
                </div>
              )}
            </div>

            {/* Historial de Pagos */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-5 border-b border-gray-100 bg-gray-50">
                <h3 className="font-bold text-[#0197AF]">Historial de Pagos Reportados</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-gray-50 text-gray-400 text-xs uppercase">
                    <tr><th className="p-4">Fecha</th><th className="p-4">Referencia</th><th className="p-4">Monto</th><th className="p-4">Estado</th></tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {historialPagos.map((pago) => (
                      <tr key={pago.id} className="hover:bg-slate-50">
                        <td className="p-4 text-gray-600 font-medium">{pago.fecha}</td>
                        <td className="p-4 font-bold text-gray-700">{pago.referencia}</td>
                        <td className="p-4 font-bold text-[#0197AF]">{pago.monto}</td>
                        <td className="p-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-bold ${pago.estado === 'Aprobado' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                            {pago.estado}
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

        {/* --- PESTAÑA 3: PASES QR --- */}
        {activeTab === 'qr' && (
          <div className="space-y-6 animate-in fade-in duration-500">
            {/* Generador QR */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center flex flex-col items-center">
              <h2 className="text-xl font-bold text-[#0197AF] mb-2 self-start">Control de Acceso de Visitas</h2>
              <p className="text-gray-500 text-sm self-start mb-6">Genera un pase rápido para que tus invitados ingresen sin demoras en garita.</p>
              
              {!qrGenerated ? (
                <button 
                  onClick={() => setQrGenerated(true)}
                  className="bg-[#00EEDO] text-[#0197AF] font-bold px-8 py-4 rounded-xl hover:bg-[#00bfae] transition shadow-lg flex items-center gap-2"
                >
                  <span className="text-2xl">⚡</span> Generar Pase QR
                </button>
              ) : (
                <div className="text-center p-8 bg-white border-2 border-[#00EEDO] rounded-2xl shadow-lg w-full max-w-xs">
                  <div className="w-48 h-48 bg-[#0197AF] mx-auto mb-6 flex items-center justify-center text-white font-bold rounded-lg">IMAGEN QR</div>
                  <p className="text-3xl font-mono font-black text-[#0197AF] tracking-widest">ABC-9821</p>
                  <p className="text-xs text-gray-400 mt-2 uppercase font-bold">Válido por 24 horas</p>
                  <button onClick={() => setQrGenerated(false)} className="mt-6 text-sm text-gray-500 underline font-semibold hover:text-red-500 transition">Ocultar QR</button>
                </div>
              )}
            </div>

            {/* Historial de Visitas */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-5 border-b border-gray-100 bg-gray-50">
                <h3 className="font-bold text-[#0197AF]">Historial de Visitas (Garita)</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left whitespace-nowrap">
                  <thead className="bg-gray-50 text-gray-400 text-xs uppercase">
                    <tr><th className="p-4">Fecha y Hora</th><th className="p-4">Nombre Visitante</th><th className="p-4">Cédula</th><th className="p-4">Placa</th><th className="p-4">Estado</th></tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {historialVisitas.map((visita) => (
                      <tr key={visita.id} className="hover:bg-slate-50">
                        <td className="p-4 text-gray-500 text-sm">{visita.fecha}</td>
                        <td className="p-4 font-bold text-gray-700">{visita.nombre}</td>
                        <td className="p-4 text-gray-600">{visita.cedula}</td>
                        <td className="p-4 text-gray-600">{visita.placa}</td>
                        <td className="p-4">
                          <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-600">
                            {visita.estado}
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

        {/* --- PESTAÑA 4: INCIDENCIAS --- */}
        {activeTab === 'incidencias' && (
          <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100 animate-in fade-in duration-500">
            <h2 className="text-xl font-bold text-[#0197AF] mb-6">⚠️ Reportar Problema o Incidencia</h2>
            {!ticketEnviado ? (
              <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); setTicketEnviado(true); }}>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Título breve</label>
                  <input type="text" placeholder="Ej: Foco quemado en pasillo" className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#00EEDO] outline-none" required />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Ubicación / Área</label>
                  <select className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#00EEDO] outline-none">
                    <option>Áreas Comunes (Pasillos/Lobby)</option><option>Estacionamiento</option><option>Ascensores</option><option>Áreas Verdes/Piscina</option><option>Seguridad/Vigilancia</option><option>Otro</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Descripción Detallada</label>
                  <textarea rows="4" placeholder="Describe el problema aquí..." className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#00EEDO] outline-none resize-none" required></textarea>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Evidencia (Foto) - Opcional</label>
                  <input type="file" accept="image/*" className="w-full p-3 border border-dashed border-gray-300 rounded-lg text-sm text-gray-500 cursor-pointer hover:border-[#0197AF]" />
                </div>
                <button type="submit" className="w-full bg-[#0197AF] text-white font-bold py-4 rounded-xl hover:bg-[#017a8e] transition shadow-md mt-4">
                  REPORTAR 
                </button>
              </form>
            ) : (
              <div className="text-center py-12">
                <p className="text-6xl mb-4">✅</p>
                <h3 className="text-2xl font-bold text-[#0197AF]">Ticket Registrado</h3>
                <p className="text-gray-500 mt-2">La junta de condominio ha sido notificada.</p>
                <button onClick={() => setTicketEnviado(false)} className="mt-8 text-sm bg-slate-100 text-slate-600 font-bold px-6 py-2 rounded-lg hover:bg-slate-200 transition">Reportar otra incidencia</button>
              </div>
            )}
          </div>
        )}

        {/* --- PESTAÑA 5: SERVICIOS Y EMERGENCIAS --- */}
        {activeTab === 'servicios' && (
          <div className="animate-in fade-in duration-500">
            <header className="flex justify-between items-center mb-6">
              <div>
                <h1 className="text-2xl font-bold text-[#0197AF]">🛠️ Directorio de Servicios</h1>
                <p className="text-gray-500 text-sm mt-1">Plomeros, electricistas y emergencias recomendados.</p>
              </div>
              <button className="bg-[#00EEDO] text-[#0197AF] px-4 py-2 rounded-lg font-bold hover:bg-[#00bfae] shadow-sm text-sm md:text-base">
                + Sugerir Contacto
              </button>
            </header>
            
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left whitespace-nowrap">
                  <thead className="bg-gray-50 text-gray-400 text-xs uppercase">
                    <tr>
                      <th className="p-4">Categoría</th>
                      <th className="p-4">Nombre / Servicio</th>
                      <th className="p-4">Teléfono</th>
                      <th className="p-4">Sugerido por</th>
                      <th className="p-4">Validación</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {directorioServicios.map((srv) => (
                      <tr key={srv.id} className="hover:bg-slate-50">
                        <td className="p-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-bold ${srv.categoria === 'Emergencia' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'}`}>
                            {srv.categoria}
                          </span>
                        </td>
                        <td className="p-4 font-bold text-gray-700">{srv.nombre}</td>
                        <td className="p-4 text-[#0197AF] font-bold">{srv.telefono}</td>
                        <td className="p-4 text-gray-500 text-sm">{srv.agregadoPor}</td>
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

export default PropietarioDashboard;