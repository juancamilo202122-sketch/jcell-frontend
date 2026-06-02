/**
 * App.jsx — Componente raíz de JCELL
 * Configura el layout y el enrutamiento principal con React Router.
 */
import { BrowserRouter, Routes, Route, Navigate, NavLink } from "react-router-dom";
import ClientesPage from "./pages/ClientesPage";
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
      <span className="nav-link nav-link--disabled">🔧 Órdenes</span>
      <span className="nav-link nav-link--disabled">📦 Inventario</span>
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
        </Routes>
      </main>
    </div>
  </BrowserRouter>
);

export default App;