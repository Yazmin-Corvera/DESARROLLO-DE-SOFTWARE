const express = require('express');
const router = express.Router();
const categorias = require('../models/categoriasModel');


// Obtener todas las categorías
router.get('/api/categorias', async (req, res) => {
  try {
    const categoriass = await categorias.findAll();
    res.json(categoriass);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener las categorías' });
  }
});

// GET /api/categorias/:id
router.get("/api/categorias/:id", async function (req, res) {
  try {
    const categoria = await categorias.findByPk(req.params.id);

    if (categoria) {
      res.json(categoria);
    } else {
      res.status(404).json({ message: "Categoría no encontrada" });
    }
  } catch (error) {
    res.status(500).json({ message: "Error al obtener la categoría", error });
  }
});

// POST /api/categorias
router.post('/api/categorias', async (req, res) => {
  try {
    const nuevaCategoria = await categorias.create(req.body);
    res.status(201).json(nuevaCategoria);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear la categoría' });
  }
});

// PUT /api/categorias/:id
router.put('/api/categorias/:id', async (req, res) => {
  try {
    const categoria = await categorias.findByPk(req.params.id);
    if (!categoria) {
      return res.status(404).json({ message: 'Categoría no encontrada' });
    }
    await categoria.update(req.body);
    res.status(200).json(categoria);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar la categoría' });
  }
});

// DELETE /api/categorias/:id
router.delete('/api/categorias/:id', async (req, res) => {
  try {
    const categoria = await categorias.findByPk(req.params.id);
    if (!categoria) {
      return res.status(404).json({ message: 'Categoría no encontrada' });
    }
    await categoria.destroy();
    res.status(200).json({ message: 'Categoría eliminada' });
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar la categoría' });
  }
});

module.exports = router;
