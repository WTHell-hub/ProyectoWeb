import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function OrdenesLista() {
  const [ordenes, setOrdenes] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    fetch('http://127.0.0.1:8090/api/collections/ordenes/records?expand=cliente', { signal: controller.signal })
      .then(res => res.json())
      .then(data => { setOrdenes(data.items); setCargando(false); })
      .catch(() => setCargando(false));
    return () => controller.abort();
  }, []);

  if (cargando) return <p>Cargando...</p>;

  return (
    <div>
      <div className="header-actions">
        <h1 className="page-title">Órdenes Registradas</h1>
      </div>

      {ordenes.length === 0 ? <p>No hay órdenes.</p> : (
        <div className="orders-grid">
          {ordenes.map(orden => (
            <div key={orden.id} className="order-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                <span className={`badge status-${orden.estado}`}>{orden.estado.replace('_', ' ')}</span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>#{orden.id.slice(0, 6)}</span>
              </div>
              <h3 style={{ margin: '0 0 5px 0', fontSize: '1.1rem' }}>{orden.equipo}</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: '0 0 15px 0' }}>
                Cliente: {orden.expand?.cliente?.nombre || 'Desconocido'}
              </p>
              <Link to={`/ordenes/${orden.id}`} className="btn btn-outline" style={{ width: '100%', textAlign: 'center' }}>
                Gestionar Orden
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}