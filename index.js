// index.js
const express = require("express");
const axios = require("axios");
const path = require("path");

const app = express();
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// PÃ¡gina principal
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "index.html"));
});

// API para el recordatorio
app.post("/recordatorio", async (req, res) => {
  const { curso, tipoExamen, fechaExamen } = req.body;

  if (!curso || !tipoExamen || !fechaExamen) {
    return res.status(400).json({
      exito: false,
      mensaje: "Por favor, envía 'curso', 'tipoExamen' y 'fechaExamen'."
    });
  }

  try {
    const url = `https://microazure-arcdb6fkabh2exgr.centralus-01.azurewebsites.net/api/Recordatorio?curso=${encodeURIComponent(curso)}&tipoExamen=${encodeURIComponent(tipoExamen)}&fechaExamen=${encodeURIComponent(fechaExamen)}`;

    const response = await axios.get(url);

    const data = response.data;

    res.json({
      exito: true,
      mensaje: data.mensaje,
    });
  } catch (error) {
    console.error("Error:", error.message);
    res.status(500).json({
      exito: false,
      mensaje: "Error al obtener el recordatorio.",
    });
  }
});


app.listen(3000, () => {
  console.log("Microservicio escuchando en http://localhost:3000");
});