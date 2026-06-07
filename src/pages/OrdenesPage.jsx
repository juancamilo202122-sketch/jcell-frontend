/**
 * OrdenesPage.jsx
 * Página del módulo de Órdenes de Servicio de JCELL.
 * Conectada a la API REST para operaciones CRUD reales con MySQL.
 *
 * @author  Camilo
 * @version 1.0
 * @project JCELL Frontend
 */

import { useState, useEffect } from "react";
import { Plus, ClipboardList, Pencil, Trash2 } from "lucide-react";
import { getAll, crear, actualizar, eliminar } from "../api";

const OrdenesPage = () => {
  const [ordenes, setOrdenes] = useState([]);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [ordenEditar, setOrdenEditar] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [formulario, setFormulario] = useState({
    fecha_ingreso: "", descripcion_falla: "", costo_estimado: "",
    id_cliente: "", id_equipo: "", id_tecnico: "", id_estado: ""
  });

  useEffect(() => { cargarOrdenes(); }, []);

  const cargarOrdenes = async () => {
    try {
      setCargando(true);
      const datos = await getAll("ordenes");
      setOrdenes(datos);
    } catch (error) {
      console.error("Error al cargar órdenes:", error);
    } finally {
      setCargando(false);
    }
  };

  const handleAbrir = (orden = null) => {
    setOrdenEditar(orden);
    setFormulario(orden ? {
      fecha_ingreso: orden.fecha_ingreso?.split("T")[0] || "",
      descripcion_falla: orden.descripcion_falla,
      costo_estimado: orden.costo_estimado,
      id_cliente: orden.id_cliente,
      id_equipo: orden.id_equipo,
      id_tecnico: orden.id_tecnico,
      id_estado: orden.id_estado,
    } : {
      fecha_ingreso: "", descripcion_falla: "", costo_estimado: "",
      id_cliente: "", id_equipo: "", id_tecnico: "", id_estado: ""
    });
    setMostrarFormulario(true);
  };

  const handleGuardar = async (e) => {
    e.preventDefault();
    try {
      if (ordenEditar) {
        await actualizar("ordenes", ordenEditar.id_orden, formulario);
      } else {
        await crear("ordenes", formulario);
      }
      await cargarOrdenes();
      setMostrarFormulario(false);
    } catch (error) {
      console.error("Error al guardar orden:", error);
    }
  };

  const handleEliminar = async (id) => {
    if (window.confirm("¿Eliminar esta orden de servicio?")) {
      try {
        await eliminar("ordenes", id);
        await cargarOrdenes();
      } catch (error) {
        console.error("Error al eliminar orden:", error);
      }
    }
  };

  // Determina el color del estado
  const colorEstado = (estado) => {
    const colores = {
      "Recibido": "#4f7cff",
      "En proceso": "#f0a500",
      "Terminado": "#3dd68c",
      "Entregado": "#8890b0",
    };
    return colores[estado] || "#8890b0";
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div className="page-title">
          <h1>Órdenes de Servicio</h1>
          <p className="page-subtitle">Administra las órdenes de reparación de JCELL</p>
        </div>
        <button className="btn btn-primary" onClick={() => handleAbrir()}>
          <Plus size={18} /> Nueva Orden
        </button>
      </div>

      {cargando ? (
        <div className="empty-state"><p>Cargando órdenes...</p></div>
      ) : (
        <div className="clientes-grid">
          {ordenes.map((orden) => (
            <div key={orden.id_orden} className="cliente-card">
              <div className="card-header">
                <div className="avatar"><ClipboardList size={24} /></div>
                <div className="card-title">
                  <h3>Orden #{orden.id_orden}</h3>
                  <span className="cliente-id" style={{ color: colorEstado(orden.estado) }}>
                    {orden.estado}
                  </span>
                </div>
              </div>
              <div className="card-body">
                <div className="info-row"><span>👤 {orden.nombre_cliente} {orden.apellido_cliente}</span></div>
                <div className="info-row"><span>📱 {orden.marca} {orden.modelo}</span></div>
                <div className="info-row"><span>🔧 {orden.nombre_tecnico}</span></div>
                <div className="info-row"><span>⚠️ {orden.descripcion_falla}</span></div>
                <div className="info-row"><span>💰 Costo estimado: ${orden.costo_estimado}</span></div>
              </div>
              <div className="card-footer">
                <span className="fecha-registro">
                  {orden.fecha_ingreso?.split("T")[0]}
                </span>
                <div className="card-actions">
                  <button className="btn-icon btn-edit" onClick={() => handleAbrir(orden)}><Pencil size={16} /></button>
                  <button className="btn-icon btn-delete" onClick={() => handleEliminar(orden.id_orden)}><Trash2 size={16} /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {mostrarFormulario && (
        <div className="form-overlay">
          <div className="form-modal">
            <div className="form-modal-header">
              <h2>{ordenEditar ? "Editar Orden" : "Nueva Orden"}</h2>
              <button className="btn-icon" onClick={() => setMostrarFormulario(false)}>✕</button>
            </div>
            <form onSubmit={handleGuardar}>
              <div className="form-group">
                <label>Fecha de ingreso *</label>
                <input type="date" value={formulario.fecha_ingreso}
                  onChange={(e) => setFormulario({ ...formulario, fecha_ingreso: e.target.value })}
                  required />
              </div>
              <div className="form-group">
                <label>Descripción de la falla *</label>
                <input type="text" value={formulario.descripcion_falla}
                  onChange={(e) => setFormulario({ ...formulario, descripcion_falla: e.target.value })}
                  placeholder="Ej: Pantalla rota" required />
              </div>
              <div className="form-group">
                <label>Costo estimado</label>
                <input type="number" value={formulario.costo_estimado}
                  onChange={(e) => setFormulario({ ...formulario, costo_estimado: e.target.value })}
                  placeholder="0" />
              </div>
              <div className="form-group">
                <label>ID Cliente *</label>
                <input type="number" value={formulario.id_cliente}
                  onChange={(e) => setFormulario({ ...formulario, id_cliente: e.target.value })}
                  placeholder="ID del cliente" required />
              </div>
              <div className="form-group">
                <label>ID Equipo *</label>
                <input type="number" value={formulario.id_equipo}
                  onChange={(e) => setFormulario({ ...formulario, id_equipo: e.target.value })}
                  placeholder="ID del equipo" required />
              </div>
              <div className="form-group">
                <label>ID Técnico *</label>
                <input type="number" value={formulario.id_tecnico}
                  onChange={(e) => setFormulario({ ...formulario, id_tecnico: e.target.value })}
                  placeholder="ID del técnico" required />
              </div>
              <div className="form-group">
                <label>ID Estado *</label>
                <input type="number" value={formulario.id_estado}
                  onChange={(e) => setFormulario({ ...formulario, id_estado: e.target.value })}
                  placeholder="1=Recibido, 2=En proceso, 3=Terminado" required />
              </div>
              <div className="form-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setMostrarFormulario(false)}>Cancelar</button>
                <button type="submit" className="btn btn-primary">Guardar</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrdenesPage;