// Muestra el resultado en un listado
//  (incluye botones para modificar, eliminar y consultar)

import React from "react";

function formatFecha(fechaIso) {
  if (!fechaIso) return "";
  const d = new Date(fechaIso);
  return d.toLocaleDateString("es-AR");
} 

function formatMoneda(valor) {
  return valor !== undefined && valor !== null
    ? valor.toLocaleString("es-AR", { style: "currency", currency: "ARS", minimumFractionDigits: 2 })
    : "";
}

function ContactoListado({ contactos, onConsultar, onModificar, onEliminar }) {
  return (
    <table className="table table-striped">
      <thead>
        <tr>
          <th>Id</th>
          <th>Nombre</th>
          <th>Fecha Nac.</th>
          <th>Teléfono</th>
          <th>Categoría</th>
          <th>Importe Contribución</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {contactos.length === 0 ? (
          <tr>
            <td colSpan="7" className="text-center">No se encontraron contactos.</td>
          </tr>
        ) : (
          contactos.map((c) => (
            <tr key={c.IdContacto}>
              <td>{c.IdContacto}</td>
              <td>{c.Nombre}</td>
              <td>{formatFecha(c.FechaNacimiento)}</td>
              <td>{c.Telefono}</td>
              <td>{c.IdCategoria}</td>
              <td>{formatMoneda(c.ImporteContribucion)}</td>
              <td>
                <button className="btn btn-info btn-sm me-1" onClick={() => onConsultar(c)}>Consultar</button>
                <button className="btn btn-warning btn-sm me-1" onClick={() => onModificar(c)}>Modificar</button>
                <button className="btn btn-danger btn-sm" onClick={() => onEliminar(c)}>Eliminar</button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}

export default ContactoListado;

