/**
 * ClientesPage.jsx
 * Página principal del módulo de Gestión de Clientes de JCELL.
 * Conectada a la API REST para operaciones CRUD reales con MySQL.
 *
 * @author  Camilo
 * @version 1.0
 * @project JCELL Frontend
 */

import { useState, useEffect } from "react";
import { UserPlus } from "lucide-react";
import ClienteList from "../components/clientes/ClienteList";
import ClienteForm from "../components/clientes/ClienteForm";
import { getAll, crear, actualizar, eliminar } from "../api";

const ClientesPage = () => {
  const [clientes, setClientes] = useState([]);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [clienteEditar, setClienteEditar] = useState(null);
  const [cargando, setCargando] = useState(true);

  // Carga los clientes desde la API al montar el componente
  useEffect(() => {
    cargarClientes();
  }, []);

  const cargarClientes = async () => {
    try {
      setCargando(true);
      const datos = await getAll("clientes");
      setClientes(datos);
    } catch (error) {
      console.error("Error al cargar clientes:", error);
    } finally {
      setCargando(false);
    }
  };

  const handleAbrirFormulario = () => {
    setClienteEditar(null);
    setMostrarFormulario(true);
  };

  const handleCerrarFormulario = () => {
    setMostrarFormulario(false);
    setClienteEditar(null);
  };

  const handleEditarCliente = (cliente) => {
    setClienteEditar(cliente);
    setMostrarFormulario(true);
  };

  // Guarda: crea o actualiza según el modo
  const handleGuardarCliente = async (datosFormulario) => {
    try {
      if (clienteEditar) {
        await actualizar("clientes", clienteEditar.id, datosFormulario);
      } else {
        await crear("clientes", datosFormulario);
      }
      await cargarClientes();
      handleCerrarFormulario();
    } catch (error) {
      console.error("Error al guardar cliente:", error);
    }
  };

  // Elimina un cliente tras confirmación
  const handleEliminarCliente = async (id) => {
    const confirmar = window.confirm(
      "¿Estás seguro de que deseas eliminar este cliente?"
    );
    if (confirmar) {
      try {
        await eliminar("clientes", id);
        await cargarClientes();
      } catch (error) {
        console.error("Error al eliminar cliente:", error);
      }
    }
  };

  return (
    <div className="page-container">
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

      {/* Indicador de carga */}
      {cargando ? (
        <div className="empty-state">
          <p>Cargando clientes...</p>
        </div>
      ) : (
        <ClienteList
          clientes={clientes}
          onEditar={handleEditarCliente}
          onEliminar={handleEliminarCliente}
        />
      )}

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