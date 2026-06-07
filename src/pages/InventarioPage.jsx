/**
 * InventarioPage.jsx
 * Página del módulo de Inventario de JCELL.
 * Conectada a la API REST para operaciones CRUD reales con MySQL.
 *
 * @author  Camilo
 * @version 1.0
 * @project JCELL Frontend
 */

import { useState, useEffect } from "react";
import { Plus, Package, Pencil, Trash2 } from "lucide-react";
import { getAll, crear, actualizar, eliminar } from "../api";

const InventarioPage = () => {
  const [partes, setPartes] = useState([]);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [parteEditar, setParteEditar] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [formulario, setFormulario] = useState({
    nombre: "", precio: "", costo: "", stock: ""
  });

  useEffect(() => { cargarPartes(); }, []);

  const cargarPartes = async () => {
    try {
      setCargando(true);
      const datos = await getAll("inventario");
      setPartes(datos);
    } catch (error) {
      console.error("Error al cargar inventario:", error);
    } finally {
      setCargando(false);
    }
  };

  const handleAbrir = (parte = null) => {
    setParteEditar(parte);
    setFormulario(parte
      ? { nombre: parte.nombre, precio: parte.precio, costo: parte.costo, stock: parte.stock }
      : { nombre: "", precio: "", costo: "", stock: "" }
    );
    setMostrarFormulario(true);
  };

  const handleGuardar = async (e) => {
    e.preventDefault();
    try {
      if (parteEditar) {
        await actualizar("inventario", parteEditar.id_parte, formulario);
      } else {
        await crear("inventario", formulario);
      }
      await cargarPartes();
      setMostrarFormulario(false);
    } catch (error) {
      console.error("Error al guardar parte:", error);
    }
  };

  const handleEliminar = async (id) => {
    if (window.confirm("¿Eliminar esta parte del inventario?")) {
      try {
        await eliminar("inventario", id);
        await cargarPartes();
      } catch (error) {
        console.error("Error al eliminar parte:", error);
      }
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div className="page-title">
          <h1>Inventario de Partes</h1>
          <p className="page-subtitle">Administra el inventario de repuestos de JCELL</p>
        </div>
        <button className="btn btn-primary" onClick={() => handleAbrir()}>
          <Plus size={18} /> Nueva Parte
        </button>
      </div>

      {cargando ? (
        <div className="empty-state"><p>Cargando inventario...</p></div>
      ) : (
        <div className="clientes-grid">
          {partes.map((parte) => (
            <div key={parte.id_parte} className="cliente-card">
              <div className="card-header">
                <div className="avatar"><Package size={24} /></div>
                <div className="card-title">
                  <h3>{parte.nombre}</h3>
                  <span className="cliente-id">ID #{parte.id_parte}</span>
                </div>
              </div>
              <div className="card-body">
                <div className="info-row"><span>💰 Precio: ${parte.precio}</span></div>
                <div className="info-row"><span>📦 Costo: ${parte.costo}</span></div>
                <div className="info-row"><span>🔢 Stock: {parte.stock} unidades</span></div>
              </div>
              <div className="card-footer">
                <span className={parte.stock === 0 ? "error-msg" : ""}>
                  {parte.stock === 0 ? "Sin stock" : "En stock"}
                </span>
                <div className="card-actions">
                  <button className="btn-icon btn-edit" onClick={() => handleAbrir(parte)}><Pencil size={16} /></button>
                  <button className="btn-icon btn-delete" onClick={() => handleEliminar(parte.id_parte)}><Trash2 size={16} /></button>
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
              <h2>{parteEditar ? "Editar Parte" : "Nueva Parte"}</h2>
              <button className="btn-icon" onClick={() => setMostrarFormulario(false)}>✕</button>
            </div>
            <form onSubmit={handleGuardar}>
              <div className="form-group">
                <label>Nombre *</label>
                <input type="text" value={formulario.nombre}
                  onChange={(e) => setFormulario({ ...formulario, nombre: e.target.value })}
                  placeholder="Ej: Pantalla Samsung A52" required />
              </div>
              <div className="form-group">
                <label>Precio de venta</label>
                <input type="number" value={formulario.precio}
                  onChange={(e) => setFormulario({ ...formulario, precio: e.target.value })}
                  placeholder="0" />
              </div>
              <div className="form-group">
                <label>Costo</label>
                <input type="number" value={formulario.costo}
                  onChange={(e) => setFormulario({ ...formulario, costo: e.target.value })}
                  placeholder="0" />
              </div>
              <div className="form-group">
                <label>Stock</label>
                <input type="number" value={formulario.stock}
                  onChange={(e) => setFormulario({ ...formulario, stock: e.target.value })}
                  placeholder="0" />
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

export default InventarioPage;