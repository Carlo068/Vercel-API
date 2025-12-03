import express from "express";

const app = express();

// RUTA /
app.get("/", (req, res) => {
  res.json({
    integrantes: ["Carlo Alejandro Ruiz Olvera"]
  });
});

// RUTA /ulsa
app.get("/ulsa", (req, res) => {
  res.json({
    mision: "La misión de la Universidad La Salle es la formación integral de profesionistas con valores, compromiso social y excelencia académica."
  });
});

// RUTA /saludar/:nombre
app.get("/saludar/:nombre", (req, res) => {
  const { nombre } = req.params;
  res.json({ mensaje: `Hola ${nombre}` });
});

// Export required by Vercel
export default app;
