import { useState, useEffect } from 'react';

export default function ClientesLista() {
  const [clientes, setClientes] = useState([]);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [nuevoCliente, setNuevoCliente] = useState({ nombre: '', telefono: '' });

  const cargarClientes = () => {
    fetch('http://127.0.0.1:8090/api/collections/clientes/records')
      .then(res => res.json())
      .then(data => setClientes(data.items));
  };

  useEffect(() => { cargarClientes(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch('http://127.0.0.1:8090/api/collections/clientes/records', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(nuevoCliente)
    });
    setNuevoCliente({ nombre: '', telefono: '' });
    setMostrarFormulario(false);
    cargarClientes();
  };

  return (
    <div>
      <div className="header-actions">
        <h1 className="page-title">Directorio de Clientes</h1>
        <button onClick={() => setMostrarFormulario(!mostrarFormulario)} className="btn btn-primary">
          {mostrarFormulario ? 'Cerrar Formulario' : '+ Nuevo Cliente'}
        </button>
      </div>

      {mostrarFormulario && (
        <div className="card" style={{ marginBottom: '30px' }}>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Nombre</label>
                <input type="text" className="form-control" value={nuevoCliente.nombre} onChange={e => setNuevoCliente({...nuevoCliente, nombre: e.target.value})} required />
              </div>
              <div className="form-group">
                <label className="form-label">Teléfono</label>
                <input type="text" className="form-control" value={nuevoCliente.telefono} onChange={e => setNuevoCliente({...nuevoCliente, telefono: e.target.value})} required />
              </div>
            </div>
            <button type="submit" className="btn btn-primary">Guardar Cliente</button>
          </form>
        </div>
      )}

      <div className="orders-grid">
        {clientes.map(cliente => (
          <div key={cliente.id} className="card" style={{ padding: '20px' }}>
            <h3 style={{ margin: '0 0 5px 0', fontSize: '1.1rem' }}>{cliente.nombre}</h3>
            <p style={{ color: 'var(--text-muted)', margin: 0 }}>📞 {cliente.telefono}</p>
          </div>
        ))}
      </div>
    </div>
  );
}