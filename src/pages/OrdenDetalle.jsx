import { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import HistorialEventos from '../components/HistorialEventos';

export default function OrdenDetalle() {
  const { id } = useParams();
  
  const [orden, setOrden] = useState(null);
  const [eventos, setEventos] = useState([]);
  const [cargando, setCargando] = useState(true);
  
  const [diagnostico, setDiagnostico] = useState('');
  const [manoObra, setManoObra] = useState(0);
  const [piezas, setPiezas] = useState([]);
  const [nuevaPieza, setNuevaPieza] = useState({ descripcion: '', cantidad: 1, precio: 0 });

        const cargarDatos = () => {
    const controller = new AbortController();
    
    // Construimos los parámetros de búsqueda de forma segura
    const params = new URLSearchParams({
      filter: `(orden='${id}')`,
      sort: 'created'
    });
    
    Promise.all([
      fetch(`http://127.0.0.1:8090/api/collections/ordenes/records/${id}?expand=cliente`, { signal: controller.signal }).then(res => res.json()),
      fetch(`http://127.0.0.1:8090/api/collections/eventos/records?${params.toString()}`, { signal: controller.signal }).then(res => res.json())
    ])
      .then(([dataOrden, dataEventos]) => {
        setOrden(dataOrden);
        console.log("Eventos recibidos:", dataEventos); 
        // Si dataEventos.items no existe, guardamos un array vacío para evitar errores
        setEventos(dataEventos.items || []);
        
        if (dataOrden.diagnostico) setDiagnostico(dataOrden.diagnostico);
        if (dataOrden.manoObra) setManoObra(dataOrden.manoObra);
        if (dataOrden.piezas) setPiezas(dataOrden.piezas);
        
        setCargando(false);
      })
      .catch(err => {
        if (err.name !== 'AbortError') {
          console.error(err);
          setCargando(false);
        }
      });

    return () => controller.abort();
  };

  useEffect(() => {
    cargarDatos();
  }, [id]);

  const totalPresupuesto = useMemo(() => {
    const totalPiezas = piezas.reduce((suma, p) => suma + (p.cantidad * p.precio), 0);
    return Number(manoObra) + totalPiezas;
  }, [manoObra, piezas]);

  const cambiarEstado = async (nuevoEstado) => {
    const estadoAnterior = orden.estado;
    const payload = { estado: nuevoEstado };
    
    if (nuevoEstado === 'presupuestada') {
      payload.diagnostico = diagnostico;
      payload.manoObra = Number(manoObra);
      payload.piezas = piezas;
    }

    try {
      // ARREGLO 2: Comprobar si el PATCH falla y mostrar el error exacto
      const resOrden = await fetch(`http://127.0.0.1:8090/api/collections/ordenes/records/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!resOrden.ok) {
        const errorData = await resOrden.json();
        // Esto te mostrará en pantalla si el Hook está bloqueando el cambio
        alert("PocketBase rechazó el cambio de la ORDEN: " + JSON.stringify(errorData));
        return;
      }

      const resEvento = await fetch('http://127.0.0.1:8090/api/collections/eventos/records', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orden: id,
          de: estadoAnterior,
          a: nuevoEstado
        })
      });

      if (!resEvento.ok) {
        const errorData = await resEvento.json();
        alert("PocketBase rechazó el EVENTO: " + JSON.stringify(errorData));
        return;
      }

      cargarDatos();
    } catch (err) {
      alert("Error de red: " + err.message);
    }
  };

  const agregarPieza = () => {
    if (nuevaPieza.descripcion && nuevaPieza.cantidad > 0) {
      setPiezas([...piezas, nuevaPieza]);
      setNuevaPieza({ descripcion: '', cantidad: 1, precio: 0 });
    }
  };

  if (cargando) return <p>Cargando orden...</p>;
  if (!orden) return <p>Orden no encontrada.</p>;

  return (
    <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap' }}>
      
      <div className="card" style={{ flex: '2 1 500px' }}>
        <div className="header-actions">
          <h1 className="page-title">{orden.equipo}</h1>
          <span className={`badge status-${orden.estado}`}>
            {orden.estado.replace('_', ' ')}
          </span>
        </div>
        
        <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>
          Cliente: <strong>{orden.expand?.cliente?.nombre}</strong> ({orden.expand?.cliente?.telefono})<br/>
          Falla: {orden.problema}
        </p>

        {orden.fotos && orden.fotos.length > 0 && (
          <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
            {orden.fotos.map(foto => (
              <img 
                key={foto} 
                src={`http://127.0.0.1:8090/api/files/ordenes/${orden.id}/${foto}`} 
                alt="Equipo" 
                style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '8px', border: '1px solid var(--border)' }} 
              />
            ))}
          </div>
        )}

        {orden.estado === 'en_diagnostico' && (
          <div style={{ background: '#f8fafc', padding: '20px', borderRadius: '8px', border: '1px solid var(--border)', marginBottom: '20px' }}>
            <h3 style={{ marginBottom: '15px' }}>Registrar Presupuesto</h3>
            <textarea className="form-control" placeholder="Diagnóstico técnico" value={diagnostico} onChange={e => setDiagnostico(e.target.value)} style={{ marginBottom: '10px', height: '80px' }} />
            <input type="number" className="form-control" placeholder="Mano de obra ($)" value={manoObra} onChange={e => setManoObra(e.target.value)} style={{ marginBottom: '10px' }} />
            
            <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
              <input className="form-control" placeholder="Pieza" value={nuevaPieza.descripcion} onChange={e => setNuevaPieza({...nuevaPieza, descripcion: e.target.value})} />
              <input type="number" className="form-control" style={{ width: '80px' }} placeholder="Cant" value={nuevaPieza.cantidad} onChange={e => setNuevaPieza({...nuevaPieza, cantidad: Number(e.target.value)})} />
              <input type="number" className="form-control" style={{ width: '100px' }} placeholder="Precio" value={nuevaPieza.precio} onChange={e => setNuevaPieza({...nuevaPieza, precio: Number(e.target.value)})} />
              <button type="button" className="btn btn-outline" onClick={agregarPieza}>+</button>
            </div>

            {piezas.length > 0 && (
              <ul style={{ marginBottom: '15px', paddingLeft: '20px', color: 'var(--text-muted)' }}>
                {piezas.map((p, i) => <li key={i}>{p.cantidad}x {p.descripcion} - ${p.precio} c/u</li>)}
              </ul>
            )}

            <h4 style={{ textAlign: 'right', marginBottom: '15px' }}>Total: ${totalPresupuesto}</h4>
            <button className="btn btn-primary" onClick={() => cambiarEstado('presupuestada')}>Guardar y Presupuestar</button>
          </div>
        )}

        {orden.diagnostico && orden.estado !== 'en_diagnostico' && (
          <div style={{ marginBottom: '20px', padding: '15px', background: '#ecfdf5', borderRadius: '8px', border: '1px solid #10b981' }}>
            <p><strong>Diagnóstico:</strong> {orden.diagnostico}</p>
            <p><strong>Total:</strong> ${totalPresupuesto}</p>
          </div>
        )}

        <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
          {orden.estado === 'solicitada' && (
            <>
              <button className="btn btn-primary" onClick={() => cambiarEstado('en_diagnostico')}>Iniciar Diagnóstico</button>
              <button className="btn btn-danger" onClick={() => cambiarEstado('cancelada')}>Cancelar</button>
            </>
          )}
          {orden.estado === 'presupuestada' && (
            <>
              <button className="btn btn-primary" onClick={() => cambiarEstado('aprobada')}>Cliente Aprobó</button>
              <button className="btn btn-danger" onClick={() => cambiarEstado('rechazada')}>Cliente Rechazó</button>
            </>
          )}
          {orden.estado === 'aprobada' && <button className="btn btn-primary" onClick={() => cambiarEstado('en_reparacion')}>Iniciar Reparación</button>}
          {orden.estado === 'en_reparacion' && <button className="btn btn-primary" onClick={() => cambiarEstado('lista')}>Terminar Reparación</button>}
          {orden.estado === 'lista' && <button className="btn btn-primary" onClick={() => cambiarEstado('entregada')}>Entregar al Cliente</button>}
          
          {['rechazada', 'cancelada', 'entregada'].includes(orden.estado) && (
            <p style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>Esta orden está cerrada.</p>
          )}
        </div>
      </div>

      <div className="card" style={{ flex: '1 1 300px' }}>
        <HistorialEventos eventos={eventos} />
        <Link to="/ordenes" className="btn btn-outline" style={{ display: 'block', marginTop: '20px', textAlign: 'center' }}>
          ← Volver a la lista
        </Link>
      </div>

    </div>
  );
}