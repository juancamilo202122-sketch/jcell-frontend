/**
 * App.jsx
 * Componente raíz de JCELL.
 * Configura el layout, navegación y rutas de todos los módulos.
 *
 * @author  Camilo
 * @version 1.0
 * @project JCELL Frontend
 */

import { BrowserRouter, Routes, Route, Navigate, NavLink } from "react-router-dom";
import ClientesPage from "./pages/ClientesPage";
import TecnicosPage from "./pages/TecnicosPage";
import InventarioPage from "./pages/InventarioPage";
import OrdenesPage from "./pages/OrdenesPage";
import "./index.css";

const Sidebar = () => (
  <aside className="sidebar">
    <div className="sidebar-brand">
      <span>📱</span>
      <span className="brand-name">JCELL</span>
    </div>
    <nav className="sidebar-nav">
      <NavLink
        to="/clientes"
        className={({ isActive }) => "nav-link" + (isActive ? " nav-link--active" : "")}
      >
        👥 Clientes
      </NavLink>
      <NavLink
        to="/tecnicos"
        className={({ isActive }) => "nav-link" + (isActive ? " nav-link--active" : "")}
      >
        🔧 Técnicos
      </NavLink>
      <NavLink
        to="/inventario"
        className={({ isActive }) => "nav-link" + (isActive ? " nav-link--active" : "")}
      >
        📦 Inventario
      </NavLink>
      <NavLink
        to="/ordenes"
        className={({ isActive }) => "nav-link" + (isActive ? " nav-link--active" : "")}
      >
        📋 Órdenes
      </NavLink>
    </nav>
  </aside>
);

const App = () => (
  <BrowserRouter>
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Navigate to="/clientes" replace />} />
          <Route path="/clientes" element={<ClientesPage />} />
          <Route path="/tecnicos" element={<TecnicosPage />} />
          <Route path="/inventario" element={<InventarioPage />} />
          <Route path="/ordenes" element={<OrdenesPage />} />
        </Routes>
      </main>
    </div>
  </BrowserRouter>
);

export default App;