import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

export default function NuevaOrden() {
  const navigate = useNavigate();
  const [clientes, setClientes] = useState([]);
  const [formData, setFormData] = useState({ cliente: '', equipo: '', problema: '' });
  const fotosRef = useRef(null);

  useEffect(() => {
    fetch('http://127.0.0.1:8090/api/collections/clientes/records')
      .then(res => res.json())
      .then(data => setClientes(data.items));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append('cliente', formData.cliente);
    data.append('equipo', formData.equipo);
    data.append('problema', formData.problema);
    data.append('estado', 'solicitada');

    const files = fotosRef.current.files;
    for (let i = 0; i < files.length; i++) data.append('fotos', files[i]);

    await fetch('http://127.0.0.1:8090/api/collections/ordenes/records', { method: 'POST', body: data });
    navigate('/ordenes');
  };

  return (
    <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
      <h1 className="page-title" style={{ marginBottom: '30px' }}>Recepción de Equipo</h1>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Asignar Cliente</label>
          <select name="cliente" className="form-control" onChange={e => setFormData({...formData, cliente: e.target.value})} required>
            <option value="">Seleccione...</option>
            {clientes.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Equipo (Marca/Modelo)</label>
          <input type="text" className="form-control" onChange={e => setFormData({...formData, equipo: e.target.value})} required />
        </div>
        <div className="form-group">
          <label className="form-label">Falla Reportada</label>
          <textarea className="form-control" rows="3" onChange={e => setFormData({...formData, problema: e.target.value})} required></textarea>
        </div>
        <div className="form-group">
          <label className="form-label">Fotografías (Opcional)</label>
          <input type="file" className="form-control" multiple accept="image/*" ref={fotosRef} />
        </div>
        <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '10px' }}>Generar Orden</button>
      </form>
    </div>
  );
}