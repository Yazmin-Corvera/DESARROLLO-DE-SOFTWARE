import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:3000/api/libros';

function LibroForm({ bookToEdit, onSave, onCancel }) {
  const [formData, setFormData] = useState({
    Titulo: '',
    Autor: '',
    AnioPublicacion: ''
  });

  useEffect(() => {
    if (bookToEdit) {
      setFormData({
        Titulo: bookToEdit.Titulo || '',
        Autor: bookToEdit.Autor || '',
        AnioPublicacion: bookToEdit.AnioPublicacion || ''
      });
    } else {
      setFormData({
        Titulo: '',
        Autor: '',
        AnioPublicacion: ''
      });
    }
  }, [bookToEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (bookToEdit) {
        await axios.put(`${API_URL}/${bookToEdit.IdLibro}`, formData);
        alert('Libro actualizado exitosamente.');
      } else {
        await axios.post(API_URL, formData);
        alert('Libro creado exitosamente.');
      }
      if (onSave) onSave();
    } catch (error) {
      alert('Error al guardar el libro.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card p-3">
      <h2>{bookToEdit ? 'Modificar Libro' : 'Agregar Nuevo Libro'}</h2>
      <div className="mb-3">
        <label className="form-label">Título</label>
        <input
          type="text"
          name="Titulo"
          value={formData.Titulo}
          onChange={handleChange}
          className="form-control"
          required
        />
      </div>
      <div className="mb-3">
        <label className="form-label">Autor</label>
        <input
          type="text"
          name="Autor"
          value={formData.Autor}
          onChange={handleChange}
          className="form-control"
          required
        />
      </div>
      <div className="mb-3">
        <label className="form-label">Año Publicación</label>
        <input
          type="number"
          name="AnioPublicacion" 
          value={formData.AnioPublicacion}
          onChange={handleChange}
          className="form-control"
          required
        />
      </div>
      <button type="submit" className="btn btn-primary me-2">Guardar</button>
      <button type="button" className="btn btn-secondary" onClick={onCancel}>Cancelar</button>
    </form>
  );
}

export default LibroForm;