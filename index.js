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
  const { curso } = req.body;

  try {
    const response = await axios.get(
      `https://microazure-arcdb6fkabh2exgr.centralus-01.azurewebsites.net/api/Recordatorio?curso=${curso}`
    );

    const data = response.data;

    res.json({
      exito: true,
      mensaje: data.mensaje,
    });
  } catch (error) {
    console.error("Error:", error.message);
    res.json({
      exito: false,
      mensaje: "Error al obtener el recordatorio.",
    });
  }
});

app.listen(3000, () => {
  console.log("Microservicio escuchando en http://localhost:3000");
});