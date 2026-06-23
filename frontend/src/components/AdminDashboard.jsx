import React, { useState } from 'react';

const AdminDashboard = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState('resumen');
  // NUEVO: Estado para el menú móvil
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Datos de ejemplo para el directorio de residentes
  const residentes = [
    { apto: '4B', nombre: 'María Pérez', cedula: '12.345.678', telefono: '0414-1234567', email: 'maria@email.com', condicion: 'Tercera Edad' },
    { apto: '2A', nombre: 'Juan Gómez', cedula: '9.876.543', telefono: '0424-7654321', email: 'juan@email.com', condicion: 'Discapacitado' },
    { apto: '1C', nombre: 'Carlos Ruiz', cedula: '20.111.222', telefono: '0412-1112233', email: 'carlos@email.com', condicion: 'Ninguna' },
  ];

  // Datos de ejemplo para el Estado de Cuentas (Morosos/Solventes)
  const estadoCuentas = [
    { apto: '4B', propietario: 'María Pérez', monto: '$0.00', estado: 'Solvente', email: 'maria@email.com' },
    { apto: '2A', propietario: 'Juan Gómez', monto: '$120.00', estado: 'Moroso', email: 'juan@email.com' },
    { apto: '1C', propietario: 'Carlos Ruiz', monto: '$45.00', estado: 'Moroso', email: 'carlos@email.com' },
  ];

  // Datos de ejemplo para la Conciliación Bancaria
  const transaccionesBancarias = [
    { id: 'TX-1001', fecha: '2026-06-20', referencia: '009876', descripcion: 'PAGO MOVIL - MARIA PEREZ', monto: 'Bs. 1,638.90', estado: 'Pendiente' },
    { id: 'TX-1002', fecha: '2026-06-19', referencia: 'REF-8843', descripcion: 'TRANSFERENCIA - JUAN GOMEZ', monto: 'Bs. 4,370.40', estado: 'Conciliado' },
    { id: 'TX-1003', fecha: '2026-06-18', referencia: '001122', descripcion: 'MANTENIMIENTO ASCENSOR', monto: '-Bs. 9,105.00', estado: 'Conciliado' },
    { id: 'TX-1004', fecha: '2026-06-22', referencia: '005544', descripcion: 'PAGO MOVIL - DESCONOCIDO', monto: 'Bs. 500.00', estado: 'No Encontrado' }
  ];

  // Datos de ejemplo para el Directorio de Servicios y Emergencias
  const directorioServicios = [
    { id: 1, categoria: 'Emergencia', nombre: 'Bomberos Montalbán', telefono: '0212-4444444', agregadoPor: 'Administración', status: 'Verificado' },
    { id: 2, categoria: 'Plomería', nombre: 'José Hernández', telefono: '0414-1112233', agregadoPor: 'Apto 4B', status: 'Recomendado por vecino' },
    { id: 3, categoria: 'Electricidad', nombre: 'Carlos Mendoza', telefono: '0424-9998877', agregadoPor: 'Apto 1C', status: 'Recomendado por vecino' },
    { id: 4, categoria: 'Emergencia', nombre: 'Policía Nacional (Cuadrante)', telefono: '0412-0000000', agregadoPor: 'Administración', status: 'Verificado' }
  ];

  // Funciones de simulación
  const enviarFactura = (propietario) => {
    alert(`Enviando factura y recordatorio de pago a ${propietario} vía correo electrónico...`);
  };

  const conciliarTransaccion = (referencia) => {
    alert(`Iniciando proceso de conciliación para la referencia: ${referencia}`);
  };

  // NUEVO: Función para cambiar pestaña y ocultar el menú en móviles
  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setIsMenuOpen(false);
  };

  return (
    <div className="flex h-screen bg-slate-50 relative">
      
      {/* NUEVO: Fondo oscuro transparente al abrir menú en móviles */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden transition-opacity"
          onClick={() => setIsMenuOpen(false)}
        ></div>
      )}

      {/* Menú Lateral - Ajustado con clases transform y z-index para móviles */}
      <aside 
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#0197AF] text-white flex flex-col shadow-xl transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 ${
          isMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-6 border-b border-[#017a8e] flex justify-between items-center md:block text-center">
          <div>
            <h2 className="text-xl md:text-2xl font-bold tracking-wide">OPTICOBROS</h2>
            <p className="text-xs text-cyan-100 mt-1 uppercase tracking-wider">Panel Administrativo</p>
          </div>
          {/* NUEVO: Botón cerrar menú (solo móvil) */}
          <button onClick={() => setIsMenuOpen(false)} className="md:hidden text-3xl p-1 text-white">&times;</button>
        </div>
        
        <nav className="flex-1 p-4 space-y-2 mt-4 overflow-y-auto">
          <button onClick={() => handleTabChange('resumen')} className={`w-full text-left px-4 py-3 rounded-md text-sm font-medium transition-colors ${activeTab === 'resumen' ? 'bg-[#017a8e] border-l-4 border-[#00EEDO]' : 'hover:bg-[#017a8e] text-cyan-100'}`}>📊 Resumen General</button>
          <button onClick={() => handleTabChange('directorio')} className={`w-full text-left px-4 py-3 rounded-md text-sm font-medium transition-colors ${activeTab === 'directorio' ? 'bg-[#017a8e] border-l-4 border-[#00EEDO]' : 'hover:bg-[#017a8e] text-cyan-100'}`}>👥 Directorio Residentes</button>
          <button onClick={() => handleTabChange('servicios')} className={`w-full text-left px-4 py-3 rounded-md text-sm font-medium transition-colors ${activeTab === 'servicios' ? 'bg-[#017a8e] border-l-4 border-[#00EEDO]' : 'hover:bg-[#017a8e] text-cyan-100'}`}>🛠️ Servicios y Emergencias</button>
          <button onClick={() => handleTabChange('cuentas')} className={`w-full text-left px-4 py-3 rounded-md text-sm font-medium transition-colors ${activeTab === 'cuentas' ? 'bg-[#017a8e] border-l-4 border-[#00EEDO]' : 'hover:bg-[#017a8e] text-cyan-100'}`}>🧾 Estado de Cuentas</button>
          <button onClick={() => handleTabChange('conciliacion')} className={`w-full text-left px-4 py-3 rounded-md text-sm font-medium transition-colors ${activeTab === 'conciliacion' ? 'bg-[#017a8e] border-l-4 border-[#00EEDO]' : 'hover:bg-[#017a8e] text-cyan-100'}`}>✅ Conciliación</button>
        </nav>
        
        <div className="p-4 border-t border-[#017a8e]">
          <button onClick={onLogout} className="w-full px-4 py-2 text-sm font-semibold text-white bg-red-500/20 border border-red-500/30 rounded-md hover:bg-red-600 transition">Cerrar Sesión</button>
        </div>
      </aside>

      {/* Área Principal */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto w-full">
        
        {/* NUEVO: Botón Hamburguesa Superior (solo móvil) */}
        <div className="flex items-center gap-4 mb-6 md:hidden">
          <button 
            onClick={() => setIsMenuOpen(true)}
            className="text-[#0197AF] text-2xl focus:outline-none p-2 rounded-md bg-white shadow-sm border border-gray-200"
          >
            ☰
          </button>
          <h2 className="text-xl font-bold text-[#0197AF]">OptiCobros</h2>
        </div>
        
        {/* --- VISTA: RESUMEN --- */}
        {activeTab === 'resumen' && (
          <div className="animate-in fade-in duration-500">
            {/* Arreglado el header para que no se apilen en móvil */}
            <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-[#0197AF]">Bienvenido, Administrador</h1>
                <p className="text-gray-500 mt-1 text-sm md:text-base">Resumen financiero y operativo del mes actual.</p>
              </div>
              <button className="w-full sm:w-auto bg-[#00EEDO] text-[#0197AF] px-5 py-2.5 rounded-md shadow-md hover:bg-[#00bfae] transition font-bold">+ Ejecutar Cierre Mensual</button>
            </header>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100"><h3 className="text-gray-400 text-sm font-semibold uppercase mb-2">Cuentas por Cobrar</h3><p className="text-3xl font-bold text-gray-800">$1,250.00</p></div>
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100"><h3 className="text-gray-400 text-sm font-semibold uppercase mb-2">Pagos por Validar</h3><p className="text-3xl font-bold text-gray-800">5</p></div>
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100"><h3 className="text-gray-400 text-sm font-semibold uppercase mb-2">Tasa BCV</h3><p className="text-3xl font-bold text-gray-800">Bs. 36.42</p></div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-5 border-b border-gray-100 bg-gray-50"><h3 className="font-bold text-[#0197AF]">Últimos Pagos Reportados</h3></div>
              {/* Añadido overflow-x-auto para tablas en móviles */}
              <div className="overflow-x-auto">
                <table className="w-full text-left whitespace-nowrap">
                  <thead className="text-gray-400 text-xs uppercase bg-gray-50">
                    <tr><th className="p-4">Apto</th><th className="p-4">Propietario</th><th className="p-4">Monto</th><th className="p-4 text-right">Acción</th></tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    <tr className="hover:bg-gray-50"><td className="p-4 font-bold text-gray-700">4B</td><td className="p-4">María Pérez</td><td className="p-4 font-bold text-[#0197AF]">$45.00</td><td className="p-4 text-right"><button className="bg-[#0197AF] text-white px-3 py-1 rounded text-sm hover:bg-[#017a8e]">Validar</button></td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* --- VISTA: DIRECTORIO DE RESIDENTES --- */}
        {activeTab === 'directorio' && (
          <div className="animate-in fade-in duration-500">
            <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
              <h1 className="text-2xl md:text-3xl font-bold text-[#0197AF]">👥 Directorio de Residentes</h1>
              <button className="bg-[#0197AF] text-white px-4 py-2 rounded-lg font-bold hover:bg-[#017a8e]">+ Agregar Residente</button>
            </header>
            
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left whitespace-nowrap">
                  <thead className="bg-gray-50 text-gray-400 text-xs uppercase">
                    <tr>
                      <th className="p-4">Apto</th>
                      <th className="p-4">Propietario</th>
                      <th className="p-4">Cédula</th>
                      <th className="p-4">Teléfono</th>
                      <th className="p-4">Email</th>
                      <th className="p-4">Condición</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {residentes.map((res, i) => (
                      <tr key={i} className="hover:bg-gray-50">
                        <td className="p-4 font-bold text-gray-700">{res.apto}</td>
                        <td className="p-4 text-gray-600">{res.nombre}</td>
                        <td className="p-4 text-gray-600">{res.cedula}</td>
                        <td className="p-4 text-gray-600">{res.telefono}</td>
                        <td className="p-4 text-gray-600">{res.email}</td>
                        <td className="p-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-bold ${res.condicion !== 'Ninguna' ? 'bg-orange-100 text-orange-700' : 'bg-gray-100 text-gray-500'}`}>
                            {res.condicion}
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

        {/* --- VISTA: DIRECTORIO DE SERVICIOS Y EMERGENCIAS --- */}
        {activeTab === 'servicios' && (
          <div className="animate-in fade-in duration-500">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-[#0197AF]">🛠️ Servicios y Emergencias</h1>
                <p className="text-gray-500 mt-1 text-sm md:text-base">Contactos útiles recomendados por la comunidad y verificados por administración.</p>
              </div>
              <button className="bg-[#00EEDO] text-[#0197AF] px-4 py-2 rounded-lg font-bold hover:bg-[#00bfae]">+ Añadir Contacto</button>
            </header>
            
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left whitespace-nowrap">
                  <thead className="bg-gray-50 text-gray-400 text-xs uppercase">
                    <tr>
                      <th className="p-4">Categoría</th>
                      <th className="p-4">Nombre / Servicio</th>
                      <th className="p-4">Teléfono</th>
                      <th className="p-4">Agregado por</th>
                      <th className="p-4">Estado</th>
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
                        <td className="p-4 text-gray-600 font-medium">{srv.telefono}</td>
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

        {/* --- VISTA: ESTADO DE CUENTAS --- */}
        {activeTab === 'cuentas' && (
          <div className="animate-in fade-in duration-500">
            <h1 className="text-2xl md:text-3xl font-bold text-[#0197AF] mb-6">🧾 Estado de Cuentas</h1>
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left whitespace-nowrap">
                  <thead className="bg-gray-50 text-gray-400 text-xs uppercase">
                    <tr>
                      <th className="p-4">Apto</th>
                      <th className="p-4">Propietario</th>
                      <th className="p-4">Deuda Actual</th>
                      <th className="p-4">Estado</th>
                      <th className="p-4 text-center">Acción</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {estadoCuentas.map((cta, i) => (
                      <tr key={i} className="hover:bg-gray-50">
                        <td className="p-4 font-bold text-gray-700">{cta.apto}</td>
                        <td className="p-4 text-gray-600">{cta.propietario}</td>
                        <td className="p-4 font-bold text-gray-800">{cta.monto}</td>
                        <td className="p-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-bold ${cta.estado === 'Moroso' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                            {cta.estado}
                          </span>
                        </td>
                        <td className="p-4 text-center">
                          {cta.estado === 'Moroso' ? (
                            <button onClick={() => enviarFactura(cta.propietario)} className="bg-[#00EEDO] text-[#0197AF] px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-[#00bfae] transition-colors">
                              📧 Enviar Factura
                            </button>
                          ) : (
                            <span className="text-gray-400 text-xs italic">Al día</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* --- VISTA: CONCILIACIÓN BANCARIA --- */}
        {activeTab === 'conciliacion' && (
          <div className="animate-in fade-in duration-500">
            <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-[#0197AF]">✅ Conciliación Bancaria</h1>
                <p className="text-gray-500 mt-1 text-sm md:text-base">Cruce de pagos reportados vs. estado de cuenta bancario.</p>
              </div>
              <button className="w-full sm:w-auto bg-[#0197AF] text-white px-4 py-2 rounded-lg font-bold hover:bg-[#017a8e] transition">
                📥 Cargar Estado de Cuenta (CSV)
              </button>
            </header>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left whitespace-nowrap">
                  <thead className="bg-gray-50 text-gray-400 text-xs uppercase">
                    <tr>
                      <th className="p-4">Fecha</th>
                      <th className="p-4">Referencia</th>
                      <th className="p-4">Descripción Banco</th>
                      <th className="p-4">Monto</th>
                      <th className="p-4">Estado</th>
                      <th className="p-4 text-center">Acción</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {transaccionesBancarias.map((tx) => (
                      <tr key={tx.id} className="hover:bg-gray-50">
                        <td className="p-4 text-gray-600">{tx.fecha}</td>
                        <td className="p-4 font-bold text-gray-700">{tx.referencia}</td>
                        <td className="p-4 text-gray-600 text-sm">{tx.descripcion}</td>
                        <td className={`p-4 font-bold ${tx.monto.includes('-') ? 'text-red-500' : 'text-gray-800'}`}>
                          {tx.monto}
                        </td>
                        <td className="p-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-bold 
                            ${tx.estado === 'Conciliado' ? 'bg-green-100 text-green-700' : 
                              tx.estado === 'Pendiente' ? 'bg-yellow-100 text-yellow-700' : 
                              'bg-red-100 text-red-700'}`}>
                            {tx.estado}
                          </span>
                        </td>
                        <td className="p-4 text-center">
                          {tx.estado !== 'Conciliado' && (
                            <button 
                              onClick={() => conciliarTransaccion(tx.referencia)} 
                              className="bg-slate-100 text-slate-700 border border-slate-300 px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-slate-200 transition-colors"
                            >
                              Revisar
                            </button>
                          )}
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

export default AdminDashboard;