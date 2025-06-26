const express = require("express");
const inicializarBase = require("./models/inicializarBase");  // inicializar base de datos

// crear servidor
const app = express();
app.use(express.json()); // para leer json en el body

// controlar ruta
app.get("/", (req, res) => {
  res.send("Backend inicial dds-backend!");
});

app.get("/_isalive", (req, res) => {
  res.status(200).send(`Ejecutandose desde: ${app.locals.fechaInicio}`);
});


// levantar servidor
const port = 3000;
app.locals.fechaInicio = new Date();  // fecha y hora inicio de aplicacion

//vicular los recursos a la aplicacion express
// vincula swaggerRouter a la ruta /api/swagger
const categoriasmockRouter = require("./routes/categoriasmock");
app.use(categoriasmockRouter);

// vincula categoriasRouter a la ruta /api/categorias
const categoriasRouter = require("./routes/categorias");
app.use(categoriasRouter);

//vincula articulosRouter a la ruta /api/articulos
const articulosRouter = require("./routes/articulos");
app.use(articulosRouter);

// vincula seguridadRouter y usuarioRouter a la ruta 
const seguridadRouter = require("./routes/seguridad");
app.use(seguridadRouter);
const usuariosRouter = require("./routes/usuarios");
app.use(usuariosRouter);


// configurar servidor (ejemplo)
const cors = require("cors");
app.use(
  cors({
    origin: "*", // origin: 'https://dds-frontend.azurewebsites.net'
  })
);

if (require.main === module) {   // si no es llamado por otro módulo, es decir, si es el módulo principal -> levantamos el servidor
  inicializarBase().then(() => {
   app.listen(port, () => {
    console.log(`sitio escuchando en el puerto ${port}`);
    });
  });
}

app.use((req, res) => {
  res.status(404).send("No encontrada!");
});

module.exports = app; // para testing



