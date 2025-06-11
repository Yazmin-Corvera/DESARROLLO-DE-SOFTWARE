// opción 1: para pruebas locales
// const urlServidor = "http://localhost:3000";

// opción 2: para producción (servidor remoto)
const urlServidor = "https://labsys.frc.utn.edu.ar/dds-backend-2025";
// const urlServidor = "https://dds-backend.azurewebsites.net";
// const urlServidor = "https://webapi.pymes.net.ar";

// opción 3: frontend y backend en el mismo servidor
// const urlServidor = "";

const urlResourceArticulos = urlServidor + "/api/articulos";
const urlResourceCategorias = urlServidor + "/api/categorias";

export const config = {
  urlServidor,
  urlResourceArticulos,
  urlResourceCategorias,
};