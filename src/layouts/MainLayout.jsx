import { Outlet, NavLink } from 'react-router-dom';

export default function MainLayout() {
  return (
    <div>
      <nav className="top-nav">
        <div className="nav-brand">TallerTech</div>
        <div className="nav-links">
          <NavLink to="/" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Inicio</NavLink>
          <NavLink to="/ordenes" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Órdenes</NavLink>
          <NavLink to="/clientes" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Clientes</NavLink>
          <NavLink to="/nueva-orden" className="btn btn-primary" style={{ marginLeft: '10px' }}>+ Nueva Orden</NavLink>
        </div>
      </nav>

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}