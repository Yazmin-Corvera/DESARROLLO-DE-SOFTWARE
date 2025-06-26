import React, { useState, useEffect } from 'react';
import axios from 'axios';
import LibrosTable from './components/LibrosTable';
import LibroForm from './components/LibroForm';

const API_URL = 'http://localhost:3000/api/libros';

function LibrosPage() {
  const [libros, setLibros] = useState([]);
  const [searchTerm, setSearchTerm] = useState(''); // almacena el texto de búsqueda
  const [showForm, setShowForm] = useState(false); // controla si se muestra el formulario de edición o creación
  const [editingBook, setEditingBook] = useState(null); // almacena el libro que se está editando
 
  // Cargar libros al iniciar el componente o cuando cambia el término de búsqueda
  useEffect(() => {
    const Buscar = async () => {
      try {
        const url = searchTerm
          ? `${API_URL}?search=${encodeURIComponent(searchTerm)}`
          : API_URL;
        const response = await axios.get(url);
        setLibros(response.data);
      } catch (error) {
        console.error('Error al cargar libros:', error);
      }
    };
    Buscar();
  }, [searchTerm]);

  const handleSave = async () => {
    setShowForm(false);
    setEditingBook(null);
    
    // Recargar la lista
    const url = searchTerm
      ? `${API_URL}?search=${encodeURIComponent(searchTerm)}`
      : API_URL;
    const response = await axios.get(url);
    setLibros(response.data);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingBook(null);
  };

const handleDelete = async (id) => {
  const confirmed = window.confirm(`¿Estás seguro de que deseas eliminar el libro con ID ${id}?`);
  if (!confirmed) return;
  try {
    await axios.delete(`${API_URL}/${id}`);
    // Recargar la lista
    const url = searchTerm
      ? `${API_URL}?search=${encodeURIComponent(searchTerm)}`
      : API_URL;
    const response = await axios.get(url);
    setLibros(response.data);
  } catch (error) {
    alert('Error al eliminar el libro.');
  }
};

const handleEdit = (book) => {
  setEditingBook(book);
  setShowForm(true);
};

  return (
    <div className="container mt-4">
      <h2>Gestión de Libros</h2>
      <div className="mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Buscar por título..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />
      </div>
      {!showForm && (
        <div className="row mb-3">
          <div className="col text-center">
            <button className="btn btn-success" onClick={() => {
              setEditingBook(null);
              setShowForm(true);
            }}>
              Agregar Nuevo Libro
            </button>
          </div>
        </div>
      )}
      {!showForm && <LibrosTable 
      libros={libros} 
      onDelete={handleDelete}
      onEdit={handleEdit}
      
      />}
      
      {showForm && (
        <LibroForm
          bookToEdit={editingBook}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      )}
    </div>
  );
}

export default LibrosPage; 