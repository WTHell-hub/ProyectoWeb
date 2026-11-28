<<<<<<< HEAD
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
=======
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
>>>>>>> 6169660458ad1d8bc01d5581377b5533ba67c846

export default function Dashboard() {
  const [conteos, setConteos] = useState({});
  const [cargando, setCargando] = useState(true);

<<<<<<< HEAD
  const etapas = [
    "solicitada",
    "en_diagnostico",
    "presupuestada",
    "aprobada",
    "en_reparacion",
    "lista",
    "entregada",
  ];

  useEffect(() => {
    const controller = new AbortController();
    fetch("http://127.0.0.1:8090/api/collections/ordenes/records?perPage=500", {
      signal: controller.signal,
    })
      .then((res) => res.json())
      .then((data) => {
        const contador = {};
        etapas.forEach((etapa) => (contador[etapa] = 0));
        data.items.forEach((orden) => {
          if (contador[orden.estado] !== undefined) contador[orden.estado]++;
        });
=======
  const etapas = ['solicitada', 'en_diagnostico', 'presupuestada', 'aprobada', 'en_reparacion', 'lista', 'entregada'];

  useEffect(() => {
    const controller = new AbortController();
    fetch('http://127.0.0.1:8090/api/collections/ordenes/records?perPage=500', { signal: controller.signal })
      .then(res => res.json())
      .then(data => {
        const contador = {};
        etapas.forEach(etapa => contador[etapa] = 0);
        data.items.forEach(orden => { if (contador[orden.estado] !== undefined) contador[orden.estado]++; });
>>>>>>> 6169660458ad1d8bc01d5581377b5533ba67c846
        setConteos(contador);
        setCargando(false);
      })
      .catch(() => setCargando(false));
    return () => controller.abort();
  }, []);

  if (cargando) return <p>Analizando taller...</p>;

  return (
    <div>
      <div className="header-actions">
        <h1 className="page-title">Visión General del Taller</h1>
<<<<<<< HEAD
        <Link to="/nueva-orden" className="btn btn-outline">
          Registrar Entrada
        </Link>
      </div>

      <div className="orders-grid">
        {etapas.map((etapa) => (
          <div
            key={etapa}
            className="card"
            style={{
              padding: "24px",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            <span
              className={`badge status-${etapa}`}
              style={{ width: "fit-content" }}
            >
              {etapa.replace("_", " ")}
            </span>
            <h2 style={{ fontSize: "2.5rem", fontWeight: "700", margin: 0 }}>
              {conteos[etapa] || 0}
            </h2>
            <p style={{ color: "var(--text-muted)", margin: 0 }}>
              equipos en esta etapa
            </p>
=======
        <Link to="/nueva-orden" className="btn btn-outline">Registrar Entrada</Link>
      </div>

      <div className="orders-grid">
        {etapas.map(etapa => (
          <div key={etapa} className="card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <span className={`badge status-${etapa}`} style={{ width: 'fit-content' }}>{etapa.replace('_', ' ')}</span>
            <h2 style={{ fontSize: '2.5rem', fontWeight: '700', margin: 0 }}>{conteos[etapa] || 0}</h2>
            <p style={{ color: 'var(--text-muted)', margin: 0 }}>equipos en esta etapa</p>
>>>>>>> 6169660458ad1d8bc01d5581377b5533ba67c846
          </div>
        ))}
      </div>
    </div>
  );
<<<<<<< HEAD
}
=======
}
>>>>>>> 6169660458ad1d8bc01d5581377b5533ba67c846
