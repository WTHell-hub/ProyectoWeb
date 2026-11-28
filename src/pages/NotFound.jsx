import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      minHeight: '60vh' 
    }}>
      <div className="card" style={{ textAlign: 'center', maxWidth: '400px', padding: '40px' }}>
        <h1 style={{ 
          fontSize: '5rem', 
          margin: '0 0 10px 0', 
          color: 'var(--primary)',
          fontWeight: '800',
          lineHeight: '1'
        }}>
          404
        </h1>
        <h2 style={{ margin: '0 0 15px 0', fontSize: '1.5rem' }}>Página no encontrada</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '25px' }}>
          Lo sentimos, la ruta que buscas no existe o fue movida a otra dirección.
        </p>
        <Link to="/" className="btn btn-primary" style={{ width: '100%', display: 'block' }}>
          Volver al Inicio
        </Link>
      </div>
    </div>
  );
}