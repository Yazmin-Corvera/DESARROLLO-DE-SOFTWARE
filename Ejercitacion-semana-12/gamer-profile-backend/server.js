const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.post('/api/profile', (req, res) => {
  console.log("Datos del perfil recibidos en el backend:");
  console.log(req.body);

  const { gamerTag, password_gamer, favoriteGame, platform, acceptTerms } = req.body;
  if (!gamerTag || !password_gamer || !favoriteGame || !platform || !acceptTerms) {
    return res.status(400).json({ message: "Faltan campos obligatorios en la solicitud." });
  }
  res.status(200).json({ message: "Perfil recibido exitosamente en el servidor!", data: req.body });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});