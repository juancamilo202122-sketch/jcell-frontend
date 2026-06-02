/**
 * ClienteForm.jsx
 * Formulario controlado para crear y editar clientes.
 * Incluye validación de campos antes de guardar.
 * Props: clienteEditar, onGuardar, onCancelar
 */
import { useState, useEffect } from "react";
import { Save, X } from "lucide-react";

const FORMULARIO_VACIO = { nombre: "", telefono: "", email: "", direccion: "" };

const ClienteForm = ({ clienteEditar, onGuardar, onCancelar }) => {
  const [formulario, setFormulario] = useState(FORMULARIO_VACIO);
  const [errores, setErrores] = useState({});

  // Carga los datos del cliente cuando entra en modo edición
  useEffect(() => {
    if (clienteEditar) {
      setFormulario({
        nombre: clienteEditar.nombre,
        telefono: clienteEditar.telefono,
        email: clienteEditar.email,
        direccion: clienteEditar.direccion,
      });
    } else {
      setFormulario(FORMULARIO_VACIO);
    }
    setErrores({});
  }, [clienteEditar]);

  // Actualiza el campo correspondiente al escribir
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormulario((prev) => ({ ...prev, [name]: value }));
    if (errores[name]) setErrores((prev) => ({ ...prev, [name]: "" }));
  };

  // Valida todos los campos antes de guardar
  const validar = () => {
    const nuevosErrores = {};
    if (!formulario.nombre.trim())
      nuevosErrores.nombre = "El nombre es obligatorio.";
    if (!formulario.telefono.trim())
      nuevosErrores.telefono = "El teléfono es obligatorio.";
    else if (!/^\d{10}$/.test(formulario.telefono))
      nuevosErrores.telefono = "El teléfono debe tener 10 dígitos.";
    if (!formulario.email.trim())
      nuevosErrores.email = "El correo es obligatorio.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formulario.email))
      nuevosErrores.email = "Ingresa un correo válido.";
    if (!formulario.direccion.trim())
      nuevosErrores.direccion = "La dirección es obligatoria.";
    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validar()) onGuardar(formulario);
  };

  return (
    <div className="form-overlay">
      <div className="form-modal">
        <div className="form-modal-header">
          <h2>{clienteEditar ? "Editar Cliente" : "Nuevo Cliente"}</h2>
          <button className="btn-icon" onClick={onCancelar} title="Cerrar">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className={`form-group ${errores.nombre ? "has-error" : ""}`}>
            <label htmlFor="nombre">Nombre completo *</label>
            <input type="text" id="nombre" name="nombre"
              value={formulario.nombre} onChange={handleChange}
              placeholder="Ej: Carlos Martínez" />
            {errores.nombre && <span className="error-msg">{errores.nombre}</span>}
          </div>

          <div className={`form-group ${errores.telefono ? "has-error" : ""}`}>
            <label htmlFor="telefono">Teléfono *</label>
            <input type="tel" id="telefono" name="telefono"
              value={formulario.telefono} onChange={handleChange}
              placeholder="Ej: 3101234567" maxLength={10} />
            {errores.telefono && <span className="error-msg">{errores.telefono}</span>}
          </div>

          <div className={`form-group ${errores.email ? "has-error" : ""}`}>
            <label htmlFor="email">Correo electrónico *</label>
            <input type="email" id="email" name="email"
              value={formulario.email} onChange={handleChange}
              placeholder="Ej: cliente@correo.com" />
            {errores.email && <span className="error-msg">{errores.email}</span>}
          </div>

          <div className={`form-group ${errores.direccion ? "has-error" : ""}`}>
            <label htmlFor="direccion">Dirección *</label>
            <input type="text" id="direccion" name="direccion"
              value={formulario.direccion} onChange={handleChange}
              placeholder="Ej: Calle 45 # 12-30, Bogotá" />
            {errores.direccion && <span className="error-msg">{errores.direccion}</span>}
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={onCancelar}>
              Cancelar
            </button>
            <button type="submit" className="btn btn-primary">
              <Save size={16} /> Guardar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ClienteForm;