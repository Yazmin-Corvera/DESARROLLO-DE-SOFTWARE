document.addEventListener('DOMContentLoaded', () => {

    const API_URL = 'http://localhost:3000/api/libros'; // Ejemplo: 'http://localhost:3000/api/libros'
    const searchInput = document.getElementById('searchInput');
    const searchButton = document.getElementById('searchButton');
    const booksTableBody = document.getElementById('booksTableBody');
    const noBooksMessage = document.getElementById('noBooksMessage');


    // Función para obtener los libros desde la API del back y mostrarlos en la tabla
    async function fetchLibros(searchTerm = '') {
        try {
            const response = await fetch(`${API_URL}?search=${searchTerm}`); //IMPORTANTE: solicitud http (get) desde el front al back
            const libros = await response.json();

            // Limpia la tabla antes de agregar nuevos datos
            booksTableBody.innerHTML = '';

            if (libros.length === 0) {
                noBooksMessage.style.display = 'block'; // Muestra el mensaje si no hay libros
            } else {
                noBooksMessage.style.display = 'none'; // Oculta el mensaje si hay libros
                libros.forEach(libro => {
                    const row = document.createElement('tr');
                    row.innerHTML = `
                        <td>${libro.IdLibro}</td>
                        <td>${libro.Titulo}</td>
                        <td>${libro.Autor}</td>
                        <td>${libro.AnioPublicacion}</td>
                        <td><button class="btn btn-danger btn-sm" data-id="${libro.IdLibro}">Eliminar</button></td>
                    `;
                    booksTableBody.appendChild(row);
                });
            }
        } catch (error) {
            console.error('Error al obtener libros:', error);
        }
    }   


    // Función para eliminar un libro
    async function deleteLibro(id) {
        try {
            const response = await fetch(`${API_URL}/${id}`, {
                method: 'DELETE'
            });
            if (!response.ok) {
                throw new Error('Error al eliminar el libro');
            }
            return true;
        } catch (error) {
            console.error('Error al eliminar el libro:', error);
            return false;
        }
    }

    //Manejador de eventos 
    // Evento para buscar libros
    searchButton.addEventListener('click', () => {
        const searchTerm = searchInput.value.trim();
        fetchLibros(searchTerm);
    });

    // Evento para manejar el clic en el botón "Eliminar"
    booksTableBody.addEventListener('click', (e) => {
        if (e.target.classList.contains('btn-danger')) {
            const id = e.target.getAttribute('data-id');
            deleteLibro(id);
        }
    });

fetchLibros(); // Carga inicial sin término de búsqueda

});