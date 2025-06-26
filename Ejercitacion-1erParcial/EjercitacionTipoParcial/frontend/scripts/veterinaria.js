document.addEventListener('DOMContentLoaded', () => {
    const API_URL = 'http://localhost:3000/api/pacientes'; // URL de la API de pacientes apunta al backend
    const patientsTableBody = document.getElementById('patientsTableBody');

    const noPatientsMessage = document.getElementById('no-patients-message');
    const patientFormContainer = document.getElementById('patientFormContainer');
    const patientForm = document.getElementById('patientForm');
    const formTitle = document.getElementById('formTitle');
    const cancelButton = document.getElementById('cancelButton');
    const addPatientButton = document.getElementById('addPatientButton');
    const searchInput = document.getElementById('searchInput');
    const searchButton = document.getElementById('searchButton');

    let editingPatientId = null;

    // Función para renderizar pacientes (actualizar la interfaza de usuario con los datos obtenidos del back, actualiza el DOM)
    function renderPacientes(pacientes) {
        if (pacientes.length === 0) {
            noPatientsMessage.style.display = 'block';
            return;
        }

        noPatientsMessage.style.display = 'none';
        patientsTableBody.innerHTML = ''; // Limpia la tabla

        // Itera sobre los pacientes y crea filas en la tabla por cada uno
        pacientes.forEach(paciente => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${paciente.IdPaciente}</td>
                <td>${paciente.NombreMascota}</td>
                <td>${paciente.Propietario}</td>
                <td>${paciente.Telefono || 'N/A'}</td>
                <td>
                    <button class="btn btn-warning btn-sm edit-button" data-id="${paciente.IdPaciente}">Editar</button>
                    <button class="btn btn-danger btn-sm delete-button" data-id="${paciente.IdPaciente}">Eliminar</button>
                </td>
            `;
            patientsTableBody.appendChild(row);
        });
    }

    // Función para obtener, renderizar todos los pacientes 
    async function fetchPacientes(propietario = '') {
        try {
            const url = propietario ? `${API_URL}?propietario=${encodeURIComponent(propietario)}` : API_URL;
            const response = await fetch(url); //se lo manda al servidor del back
            
            //manejo de errores cuando se accede al servidor, verifica si la solicitud fue exitosa
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const pacientes = await response.json();  //convierte formato JSON en arreglo para JavaScript
            
            //Limpiar contenedor
            patientsTableBody.innerHTML = ''; 
            renderPacientes(pacientes); // Llama a la función para renderizar los pacientes

            //captura errores que ocurre dentro del bloque,en la ejecucion (problemas de red, servidor no disponible)
        } catch (error) {
            console.error('Error al obtener los pacientes:', error);
            patientsTableBody.innerHTML = `<tr><td colspan="5" class="text-danger">Error al cargar los pacientes: ${error.message}</td></tr>`;
        }
    }

    // Función para eliminar un paciente
    async function deletePaciente(id) {
        if (confirm('¿Estás seguro de que deseas eliminar este paciente?')) {
            try {
                await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
                fetchPacientes(); //despues de eliminar recargar la nueva lista sin el que se elimino
            } catch (error) {
                console.error('Error al eliminar paciente:', error);
            }
        }
    }

    // Función para mostrar el formulario de edición/creación
    function showForm(paciente = null) {
        patientFormContainer.style.display = 'block';
        formTitle.textContent = paciente ? 'Editar Paciente' : 'Agregar Paciente';
        patientForm.nombreMascota.value = paciente ? paciente.NombreMascota : '';
        patientForm.propietario.value = paciente ? paciente.Propietario : '';
        patientForm.telefono.value = paciente ? paciente.Telefono || '' : '';
        editingPatientId = paciente ? paciente.IdPaciente : null;
    }

    // Función para ocultar el formulario
    function hideForm() {
        patientFormContainer.style.display = 'none';
        patientForm.reset();
        editingPatientId = null;
    }

    // Función para guardar un paciente (crear o actualizar)
    async function savePaciente(event) {
        event.preventDefault();

        const paciente = {
            NombreMascota: patientForm.nombreMascota.value,
            Propietario: patientForm.propietario.value,
            Telefono: patientForm.telefono.value
        };

        try {
            if (editingPatientId) {
                // Actualizar paciente
                await fetch(`${API_URL}/${editingPatientId}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(paciente)
                });
            } else {
                // Crear nuevo paciente
                await fetch(API_URL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(paciente)
                });
            }

            hideForm();
            fetchPacientes(); //siempre esta para mostrar siempre lo actualizado
        } catch (error) {
            console.error('Error al guardar paciente:', error);
        }
    }

    // Event Listeners
    addPatientButton.addEventListener('click', () => showForm());
    cancelButton.addEventListener('click', hideForm);
    patientForm.addEventListener('submit', savePaciente);
    searchButton.addEventListener('click', () => {
        const query = searchInput.value.trim(); // Obtiene el valor del campo de búsqueda
        fetchPacientes(query); // Llama a fetchPacientes con el parámetro de búsqueda
    }); 

    patientsTableBody.addEventListener('click', (event) => {
        if (event.target.classList.contains('edit-button')) {
            const id = event.target.dataset.id;
            const row = event.target.closest('tr');
            const paciente = {
                IdPaciente: id,
                NombreMascota: row.children[1].textContent,
                Propietario: row.children[2].textContent,
                Telefono: row.children[3].textContent
            };
            showForm(paciente);
        } else if (event.target.classList.contains('delete-button')) {
            const id = event.target.dataset.id;
            deletePaciente(id);
        }
    });

    // Cargar la lista inicial de pacientes cuando entras en la pagina web
    fetchPacientes();
});