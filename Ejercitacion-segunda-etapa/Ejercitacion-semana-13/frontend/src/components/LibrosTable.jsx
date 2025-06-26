// Este componente recibe la lista de libros y los manejadores
//  de acciones como props
import React from 'react';

function LibrosTable({ libros, onDelete, onEdit }) {
  return (
    <table className="table table-striped">
      <thead>
        <tr>
          <th>ID</th>
          <th>Título</th>
          <th>Autor</th>
          <th>Año Publicación</th>
          <th>Acciones</th>
        </tr>
      </thead> 
      <tbody>
        {libros.length === 0 ? (
          <tr>
            <td colSpan="5" className="text-center">No se encontraron libros.</td>
          </tr>
        ) : (
          libros.map(libro => (
            <tr key={libro.IdLibro}>
              <td>{libro.IdLibro}</td>
              <td>{libro.Titulo}</td>
              <td>{libro.Autor}</td>
              <td>{libro.AnioPublicacion || 'N/A'}</td>
              <td>
                <button className="btn btn-secondary btn-sm me-1" onClick={() => onEdit(libro)}>
                  Editar
                </button>
                <button className="btn btn-danger btn-sm" onClick={() => onDelete(libro.IdLibro)}>
                  Eliminar
                </button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}

export default LibrosTable;