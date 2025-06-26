// Formulario de búsqueda: usa react-hook-form para manejar el formulario de búsqueda
// Permite recibir el nombre del contacto a buscar

import React from "react";
import { useForm } from "react-hook-form";

function ContactoBuscar({ onBuscar, onAgregar }) {
  const { register, handleSubmit, reset } = useForm();
     //register: conecta el input de búsqueda con react-hook-form
  // handleSubmit: maneja el envío del formulario (junta todo 
              // en un objeto y se lo pasa a onSubmit)
  // reset: permite limpiar el formulario si es necesario

  const onSubmit = (data) => {
    onBuscar(data.Nombre || "");
  };

  return (
    <form className="row g-2 mb-3" onSubmit={handleSubmit(onSubmit)}>
      <div className="col-md-6">
        <input
          type="text"
          className="form-control"
          placeholder="Buscar por nombre..."
          {...register("Nombre")}
        />
      </div>
      
      <div className="col-auto">
        <button type="submit" className="btn btn-primary">Buscar</button>
      </div>
      <div className="col-auto">
        <button type="button" className="btn btn-success" onClick={onAgregar}>
          Agregar
        </button>
      </div>
    </form>
  );
}

export default ContactoBuscar;
