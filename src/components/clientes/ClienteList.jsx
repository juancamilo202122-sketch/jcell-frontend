/**
 * ClienteList.jsx
 * Lista de clientes con búsqueda en tiempo real.
 * Filtra por nombre, teléfono o correo.
 * Props: clientes, onEditar, onEliminar
 */
import { useState } from "react";
import { Search, Users } from "lucide-react";
import ClienteCard from "./ClienteCard";

const ClienteList = ({ clientes, onEditar, onEliminar }) => {
  const [busqueda, setBusqueda] = useState("");

  // Filtra los clientes según el texto de búsqueda
  const clientesFiltrados = clientes.filter((cliente) => {
    const termino = busqueda.toLowerCase();
    return (
      cliente.nombre.toLowerCase().includes(termino) ||
      cliente.telefono.includes(termino) ||
      cliente.email.toLowerCase().includes(termino)
    );
  });

  return (
    <div className="cliente-list-container">
      {/* Barra de búsqueda */}
      <div className="search-bar">
        <Search size={18} className="search-icon" />
        <input
          type="text"
          placeholder="Buscar por nombre, teléfono o correo..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          className="search-input"
        />
      </div>

      {/* Contador de resultados */}
      <div className="list-meta">
        <Users size={16} />
        <span>
          {clientesFiltrados.length} cliente
          {clientesFiltrados.length !== 1 ? "s" : ""} encontrado
          {clientesFiltrados.length !== 1 ? "s" : ""}
        </span>
      </div>

      {/* Cuadrícula de tarjetas o mensaje vacío */}
      {clientesFiltrados.length > 0 ? (
        <div className="clientes-grid">
          {clientesFiltrados.map((cliente) => (
            <ClienteCard
              key={cliente.id}
              cliente={cliente}
              onEditar={onEditar}
              onEliminar={onEliminar}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <Users size={48} />
          <p>No se encontraron clientes para &quot;{busqueda}&quot;</p>
        </div>
      )}
    </div>
  );
};

export default ClienteList;