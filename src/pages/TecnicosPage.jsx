/**
 * TecnicosPage.jsx
 * Página del módulo de Gestión de Técnicos de JCELL.
 * Conectada a la API REST para operaciones CRUD reales con MySQL.
 *
 * @author  Camilo
 * @version 1.0
 * @project JCELL Frontend
 */

import { useState, useEffect } from "react";
import { UserPlus, Wrench, Pencil, Trash2 } from "lucide-react";
import { getAll, crear, actualizar, eliminar } from "../api";

const TecnicosPage = () => {
  const [tecnicos, setTecnicos] = useState([]);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [tecnicoEditar, setTecnicoEditar] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [formulario, setFormulario] = useState({
    nombre: "", trabajo_realizado: "", costo_final: ""
  });

  useEffect(() => { cargarTecnicos(); }, []);

  const cargarTecnicos = async () => {
    try {
      setCargando(true);
      const datos = await getAll("tecnicos");
      setTecnicos(datos);
    } catch (error) {
      console.error("Error al cargar técnicos:", error);
    } finally {
      setCargando(false);
    }
  };

  const handleAbrir = (tecnico = null) => {
    setTecnicoEditar(tecnico);
    setFormulario(tecnico
      ? { nombre: tecnico.nombre, trabajo_realizado: tecnico.trabajo_realizado, costo_final: tecnico.costo_final }
      : { nombre: "", trabajo_realizado: "", costo_final: "" }
    );
    setMostrarFormulario(true);
  };

  const handleGuardar = async (e) => {
    e.preventDefault();
    try {
      if (tecnicoEditar) {
        await actualizar("tecnicos", tecnicoEditar.id_tecnico, formulario);
      } else {
        await crear("tecnicos", formulario);
      }
      await cargarTecnicos();
      setMostrarFormulario(false);
    } catch (error) {
      console.error("Error al guardar técnico:", error);
    }
  };

  const handleEliminar = async (id) => {
    if (window.confirm("¿Eliminar este técnico?")) {
      try {
        await eliminar("tecnicos", id);
        await cargarTecnicos();
      } catch (error) {
        console.error("Error al eliminar técnico:", error);
      }
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div className="page-title">
          <h1>Gestión de Técnicos</h1>
          <p className="page-subtitle">Administra el equipo técnico de JCELL</p>
        </div>
        <button className="btn btn-primary" onClick={() => handleAbrir()}>
          <UserPlus size={18} /> Nuevo Técnico
        </button>
      </div>

      {cargando ? (
        <div className="empty-state"><p>Cargando técnicos...</p></div>
      ) : (
        <div className="clientes-grid">
          {tecnicos.map((tecnico) => (
            <div key={tecnico.id_tecnico} className="cliente-card">
              <div className="card-header">
                <div className="avatar"><Wrench size={24} /></div>
                <div className="card-title">
                  <h3>{tecnico.nombre}</h3>
                  <span className="cliente-id">ID #{tecnico.id_tecnico}</span>
                </div>
              </div>
              <div className="card-body">
                <div className="info-row"><span>🔧 {tecnico.trabajo_realizado}</span></div>
                <div className="info-row"><span>💰 Costo: ${tecnico.costo_final}</span></div>
              </div>
              <div className="card-footer">
                <span></span>
                <div className="card-actions">
                  <button className="btn-icon btn-edit" onClick={() => handleAbrir(tecnico)}><Pencil size={16} /></button>
                  <button className="btn-icon btn-delete" onClick={() => handleEliminar(tecnico.id_tecnico)}><Trash2 size={16} /></button>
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
              <h2>{tecnicoEditar ? "Editar Técnico" : "Nuevo Técnico"}</h2>
              <button className="btn-icon" onClick={() => setMostrarFormulario(false)}>✕</button>
            </div>
            <form onSubmit={handleGuardar}>
              <div className="form-group">
                <label>Nombre *</label>
                <input type="text" value={formulario.nombre}
                  onChange={(e) => setFormulario({ ...formulario, nombre: e.target.value })}
                  placeholder="Nombre del técnico" required />
              </div>
              <div className="form-group">
                <label>Especialidad</label>
                <input type="text" value={formulario.trabajo_realizado}
                  onChange={(e) => setFormulario({ ...formulario, trabajo_realizado: e.target.value })}
                  placeholder="Ej: Especialista en pantallas" />
              </div>
              <div className="form-group">
                <label>Costo final</label>
                <input type="number" value={formulario.costo_final}
                  onChange={(e) => setFormulario({ ...formulario, costo_final: e.target.value })}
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

export default TecnicosPage;