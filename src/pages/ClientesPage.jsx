/**
 * ClientesPage.jsx
 * Página principal del módulo de Gestión de Clientes.
 * Maneja todo el estado CRUD: crear, listar, editar y eliminar clientes.
 */
import { useState } from "react";
import { UserPlus } from "lucide-react";
import ClienteList from "../components/clientes/ClienteList";
import ClienteForm from "../components/clientes/ClienteForm";
import { clientesIniciales } from "../data/clientesData";

const ClientesPage = () => {
  const [clientes, setClientes] = useState(clientesIniciales);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [clienteEditar, setClienteEditar] = useState(null);
  const [proximoId, setProximoId] = useState(clientesIniciales.length + 1);

  // Abre el formulario en modo creación
  const handleAbrirFormulario = () => {
    setClienteEditar(null);
    setMostrarFormulario(true);
  };

  // Cierra el formulario
  const handleCerrarFormulario = () => {
    setMostrarFormulario(false);
    setClienteEditar(null);
  };

  // Abre el formulario en modo edición con los datos del cliente
  const handleEditarCliente = (cliente) => {
    setClienteEditar(cliente);
    setMostrarFormulario(true);
  };

  // Guarda: crea un cliente nuevo o actualiza uno existente
  const handleGuardarCliente = (datosFormulario) => {
    if (clienteEditar) {
      // Modo edición: reemplaza el cliente con el mismo ID
      setClientes((prev) =>
        prev.map((c) =>
          c.id === clienteEditar.id ? { ...c, ...datosFormulario } : c
        )
      );
    } else {
      // Modo creación: agrega el nuevo cliente con ID y fecha de hoy
      const nuevoCliente = {
        id: proximoId,
        ...datosFormulario,
        fechaRegistro: new Date().toISOString().split("T")[0],
      };
      setClientes((prev) => [...prev, nuevoCliente]);
      setProximoId((prev) => prev + 1);
    }
    handleCerrarFormulario();
  };

  // Elimina un cliente tras confirmación
  const handleEliminarCliente = (id) => {
    const confirmar = window.confirm(
      "¿Estás seguro de que deseas eliminar este cliente?"
    );
    if (confirmar) {
      setClientes((prev) => prev.filter((c) => c.id !== id));
    }
  };

  return (
    <div className="page-container">
      {/* Encabezado del módulo */}
      <div className="page-header">
        <div className="page-title">
          <h1>Gestión de Clientes</h1>
          <p className="page-subtitle">
            Administra la información de los clientes de JCELL
          </p>
        </div>
        <button className="btn btn-primary" onClick={handleAbrirFormulario}>
          <UserPlus size={18} />
          Nuevo Cliente
        </button>
      </div>

      {/* Lista con búsqueda */}
      <ClienteList
        clientes={clientes}
        onEditar={handleEditarCliente}
        onEliminar={handleEliminarCliente}
      />

      {/* Formulario modal (visible solo cuando mostrarFormulario es true) */}
      {mostrarFormulario && (
        <ClienteForm
          clienteEditar={clienteEditar}
          onGuardar={handleGuardarCliente}
          onCancelar={handleCerrarFormulario}
        />
      )}
    </div>
  );
};

export default ClientesPage;