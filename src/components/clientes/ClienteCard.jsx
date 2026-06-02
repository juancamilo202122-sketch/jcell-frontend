/**
 * ClienteCard.jsx
 * Muestra la información de un cliente en formato tarjeta.
 * Props: cliente, onEditar, onEliminar
 */
import { User, Phone, Mail, MapPin, Pencil, Trash2 } from "lucide-react";

const ClienteCard = ({ cliente, onEditar, onEliminar }) => (
  <div className="cliente-card">
    <div className="card-header">
      <div className="avatar"><User size={24} /></div>
      <div className="card-title">
        <h3>{cliente.nombre}</h3>
        <span className="cliente-id">ID #{cliente.id}</span>
      </div>
    </div>

    <div className="card-body">
      <div className="info-row"><Phone size={15} /><span>{cliente.telefono}</span></div>
      <div className="info-row"><Mail size={15} /><span>{cliente.email}</span></div>
      <div className="info-row"><MapPin size={15} /><span>{cliente.direccion}</span></div>
    </div>

    <div className="card-footer">
      <span className="fecha-registro">Registrado: {cliente.fechaRegistro}</span>
      <div className="card-actions">
        <button className="btn-icon btn-edit" onClick={() => onEditar(cliente)} title="Editar">
          <Pencil size={16} />
        </button>
        <button className="btn-icon btn-delete" onClick={() => onEliminar(cliente.id)} title="Eliminar">
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  </div>
);

export default ClienteCard;