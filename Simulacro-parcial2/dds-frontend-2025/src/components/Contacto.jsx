// Maneja el estado global de las funcionalidades de contactos
//Va a llamar a todos los componentes (la lista, el contacto seleeccionado,
//  el formulario de contacto)

import React, { useState, useEffect } from "react";
import axios from "axios";
import ContactoBuscar from "./ContactoBuscar";
import ContactoListado from "./ContactoListado";
import ContactoRegistro from "./ContactoRegistro";

const API_URL = "http://localhost:3000/api/contactos"; 

function Contacto() {
    //el estado permite que react actualice la interfaz automaticamente cuando cambian los datos
  // Definición de estados
  const [contactos, setContactos] = useState([]); //almacena la lista de contactos
  const [filtro, setFiltro] = useState("");   //almacena el texto de búsqueda
  const [modo, setModo] = useState("listado"); //controla que vista se muestra
                                                //   listado | alta | modificacion | consulta
  const [contactoSeleccionado, setContactoSeleccionado] = useState(null);


  // Cargar contactos
  const cargarContactos = async (nombre = "") => {
  try {
    const url = nombre ? `${API_URL}?Nombre=${encodeURIComponent(nombre)}` : API_URL;
    const resp = await axios.get(url);
    setContactos(Array.isArray(resp.data.Items) ? resp.data.Items : []);
  } catch (error) {
    alert("Error al cargar contactos");
    setContactos([]);
  }
};

  useEffect(() => {
    cargarContactos();
  }, []);


  //Funciones de manejo de eventos
  // Estas funciones manejan los eventos de la interfaz y actualizan el estado según corresponda
  // Buscar
  const handleBuscar = (nombre) => {
    setFiltro(nombre);
    cargarContactos(nombre);
  };

  // Alta
  const handleAgregar = () => {
    setModo("alta");
    setContactoSeleccionado(null);
  };

  // Modificar
  const handleModificar = (contacto) => {
    setModo("modificacion");
    setContactoSeleccionado(contacto);
  };

  // Consultar
  const handleConsultar = (contacto) => {
    setModo("consulta");
    setContactoSeleccionado(contacto);
  };

  // Baja
  const handleEliminar = async (contacto) => {
    if (window.confirm("¿Seguro que desea eliminar este contacto?")) {
      await axios.delete(`${API_URL}/${contacto.IdContacto}`);
      cargarContactos(filtro);
    }
  };

  // Guardar (alta/modificación)
 const handleGuardar = async (data) => {
  if (modo === "alta") {
    await axios.post(API_URL, data);
  } else if (modo === "modificacion") {
    await axios.put(`${API_URL}/${contactoSeleccionado.IdContacto}`, {
      ...contactoSeleccionado,
      ...data,
    });
  }
  setModo("listado");
  cargarContactos(filtro);
};

  // Cancelar
  const handleCancelar = () => {
    setModo("listado");
    setContactoSeleccionado(null);
  };


    // Renderizado
  return (
    <div className="container mt-4">
      <h2>Gestión de Contactos</h2>
      {modo === "listado" && (
        <>
          <ContactoBuscar onBuscar={handleBuscar} onAgregar={handleAgregar} />
          <ContactoListado
            contactos={contactos}
            onConsultar={handleConsultar}
            onModificar={handleModificar}
            onEliminar={handleEliminar}
          />
        </>
      )}
      
      {(modo === "alta" || modo === "modificacion" || modo === "consulta") && (
        <ContactoRegistro
          modo={modo}
          contacto={contactoSeleccionado}
          onGuardar={handleGuardar}
          onCancelar={handleCancelar}
        />
      )}
    </div>
  );
}

export default Contacto;

