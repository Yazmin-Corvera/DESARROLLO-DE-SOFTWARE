const express = require("express");
const inicializarBase = require("./models/inicializarBase");  // inicializar base de datos

// crear servidor
const app = express();
app.use(express.json()); // para leer json en el body

// controlar ruta
app.get("/", (req, res) => {
  res.send("Backend inicial dds-backend!");
});


// levantar servidor
const port = 3000;
app.locals.fechaInicio = new Date();  // fecha y hora inicio de aplicacion
const categoriasmockRouter = require("./routes/categoriasmock");
app.use(categoriasmockRouter);

const categoriasRouter = require("./routes/categorias");
app.use(categoriasRouter);

inicializarBase().then(() => {
  app.listen(port, () => {
    console.log(`sitio escuchando en el puerto ${port}`);
  });
});


