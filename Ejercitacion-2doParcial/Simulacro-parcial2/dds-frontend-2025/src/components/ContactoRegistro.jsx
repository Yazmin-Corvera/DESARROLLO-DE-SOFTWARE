// Formulario para alta, modificación y consulta de contactos
// Usa rect-hook-form para manejar el formulario (validacion y manejo de datos)
 
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";

function ContactoRegistro({ modo, contacto, onGuardar, onCancelar }) {
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    defaultValues: contacto || {}
  });
const esSoloLectura = modo === "consulta";

const onSubmit = (data) => {
    data.IdCategoria = parseInt(data.IdCategoria) || 1;
    data.ImporteContribucion = parseFloat(data.ImporteContribucion) || 0;
    onGuardar(data);
  };

  // Este useEffect actualiza los valores del formulario cuando cambia el contacto o el modo
  useEffect(() => {
    reset(contacto || {});
  }, [contacto, reset, modo]);


  return (
    <form className="card p-3" onSubmit={handleSubmit(onSubmit)}>
      <h4>{modo === "alta" ? "Agregar" : modo === "modificacion" ? "Modificar" : "Consultar"} Contacto</h4>
      <div className="mb-2">
        <label>Nombre</label>
        <input
          className={`form-control ${errors.Nombre ? "is-invalid" : ""}`}
          {...register("Nombre", {
            required: "El nombre es obligatorio",
            minLength: { value: 5, message: "Mínimo 5 caracteres" },
            maxLength: { value: 50, message: "Máximo 50 caracteres" }
          })}
          disabled={esSoloLectura}
        />
        {errors.Nombre && <div className="invalid-feedback">{errors.Nombre.message}</div>}
      </div>

      <div className="mb-2">
        <label>Fecha de Nacimiento</label>
        <input
          className="form-control"
          type="date"
          {...register("FechaNacimiento", { required: "La fecha es obligatoria" })}
          disabled={esSoloLectura}
          
        />
        {errors.FechaNacimiento && <div className="invalid-feedback">{errors.FechaNacimiento.message}</div>}
      </div>

      <div className="mb-2">
        <label>Teléfono</label>
        <input
          className="form-control"
          {...register("Telefono", { required: "El teléfono es obligatorio" })}
          disabled={esSoloLectura}
        />
        {errors.Telefono && <div className="invalid-feedback">{errors.Telefono.message}</div>}
      </div>

    
      <div className="mb-3">
        <label className="form-label">Categoría</label>
        <input
        type="number"
        className="form-control"
        {...register("IdCategoria", { required: true })}
        defaultValue={1}
        disabled={esSoloLectura}
        />
     </div>
     <div className="mb-3">
        <label className="form-label">Importe Contribución</label>
        <input
        type="number"
        step="0.01"
        className="form-control"
        {...register("ImporteContribucion", { required: true })}
        disabled={esSoloLectura}
        defaultValue={0}
        />
     </div>
    <button type="submit" className="btn btn-primary">Guardar</button>
    <button type="button" className="btn btn-secondary" onClick={onCancelar}>Cancelar</button>
    </form>
  );
}

export default ContactoRegistro;
