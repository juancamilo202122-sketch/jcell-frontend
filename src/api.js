/**
 * api.js
 * Configuración central de la API de JCELL.
 * Centraliza la URL base y las funciones de comunicación
 * con el backend para todos los módulos del sistema.
 *
 * @author  Camilo
 * @version 1.0
 * @project JCELL Frontend
 */

// URL base de la API REST
const API_URL = "http://localhost:3000/api";

/**
 * Obtiene todos los registros de un módulo.
 * @param {string} modulo - Nombre del módulo (clientes, tecnicos, etc.)
 */
export const getAll = async (modulo) => {
  const res = await fetch(`${API_URL}/${modulo}`);
  const data = await res.json();
  return data.datos;
};

/**
 * Obtiene un registro por ID.
 * @param {string} modulo - Nombre del módulo
 * @param {number} id - ID del registro
 */
export const getById = async (modulo, id) => {
  const res = await fetch(`${API_URL}/${modulo}/${id}`);
  const data = await res.json();
  return data.datos;
};

/**
 * Crea un nuevo registro.
 * @param {string} modulo - Nombre del módulo
 * @param {Object} datos - Datos del nuevo registro
 */
export const crear = async (modulo, datos) => {
  const res = await fetch(`${API_URL}/${modulo}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(datos),
  });
  return await res.json();
};

/**
 * Actualiza un registro existente.
 * @param {string} modulo - Nombre del módulo
 * @param {number} id - ID del registro
 * @param {Object} datos - Datos actualizados
 */
export const actualizar = async (modulo, id, datos) => {
  const res = await fetch(`${API_URL}/${modulo}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(datos),
  });
  return await res.json();
};

/**
 * Elimina un registro.
 * @param {string} modulo - Nombre del módulo
 * @param {number} id - ID del registro
 */
export const eliminar = async (modulo, id) => {
  const res = await fetch(`${API_URL}/${modulo}/${id}`, {
    method: "DELETE",
  });
  return await res.json();
};