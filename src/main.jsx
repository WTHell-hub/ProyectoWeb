<<<<<<< HEAD
import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./index.css";

// Importamos el Layout y las páginas
import MainLayout from "./layouts/MainLayout";
import Dashboard from "./pages/Dashboard";
import OrdenesLista from "./pages/OrdenesLista";
import OrdenDetalle from "./pages/OrdenDetalle";
import ClientesLista from "./pages/ClientesLista";
import NuevaOrden from "./pages/NuevaOrden";
import NotFound from "./pages/NotFound";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <NotFound />,
    children: [
      { path: "/", element: <Dashboard /> },
      { path: "/ordenes", element: <OrdenesLista /> },
      { path: "/ordenes/:id", element: <OrdenDetalle /> },
      { path: "/clientes", element: <ClientesLista /> },
      { path: "/nueva-orden", element: <NuevaOrden /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
);
=======
import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './index.css';

// Importamos el Layout y las páginas
import MainLayout from './layouts/MainLayout'; // Ojo: recuerda renombrar la carpeta a 'layouts' con 's'
import Dashboard from './pages/Dashboard';
import OrdenesLista from './pages/OrdenesLista';
import OrdenDetalle from './pages/OrdenDetalle';
import ClientesLista from './pages/ClientesLista';
import NuevaOrden from './pages/NuevaOrden';
import NotFound from './pages/NotFound';

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    errorElement: <NotFound />,
    children: [
      { path: '/', element: <Dashboard /> },
      { path: '/ordenes', element: <OrdenesLista /> },
      { path: '/ordenes/:id', element: <OrdenDetalle /> },
      { path: '/clientes', element: <ClientesLista /> },
      { path: '/nueva-orden', element: <NuevaOrden /> },
      { path: '*', element: <NotFound /> }
    ]
  }
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
>>>>>>> 6169660458ad1d8bc01d5581377b5533ba67c846
