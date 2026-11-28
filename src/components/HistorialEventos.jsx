export default function HistorialEventos({ eventos }) {
  if (!eventos || eventos.length === 0) return <p>No hay historial registrado.</p>;

  return (
    <div style={{ marginTop: '20px', borderLeft: '3px solid #4f46e5', paddingLeft: '15px' }}>
      <h3>Historial de la Orden</h3>
      {eventos.map((evento) => (
        <div key={evento.id} style={{ marginBottom: '15px' }}>
          <p style={{ margin: 0, fontSize: '0.85rem', color: '#64748b' }}>
            {new Date(evento.created).toLocaleString()}
          </p>
          <p style={{ margin: 0, fontWeight: '500' }}>
            Cambió de <strong style={{ color: '#64748b' }}>{evento.de}</strong> a <strong style={{ color: '#4f46e5' }}>{evento.a}</strong>
          </p>
        </div>
      ))}
    </div>
  );
}