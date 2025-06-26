const express = require('express');
const router = express.Router();

const usuarios = require('../models/usuariosModel');
const auth = require('../auth');


// Obtener todas los usuarios, con seguridad JWT
router.get('/api/usuarios',
  auth.authenticateJWT,
  async function (req, res, next) {
    try {
      // si llego hasta acá, es porque el token es válido y esta autenticado

      // ahora controlamos autorización, segun el rol
      const user = res.locals.user;
      if (user.rol !== "jefe") {
        return res.status(403).json({ message: "usuario no autorizado!" });
      }

      const items = await usuarios.findAll();
      //CAMBIO: mapeo para que me devuelva el objeto usuario y no el nombre
      // de usuario, porque en la base de datos se llama Nombre
      const resultado = items.map(item => ({
      IdUsuario: item.IdUsuario,
      Usuario: item.Nombre, // <-- usa Nombre, no Usuario
      Clave: item.Clave,
      Rol: item.Rol
    }));
  
      res.json(resultado);

    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Error al obtener los usuarios' });
    }
  });


module.exports = router;
