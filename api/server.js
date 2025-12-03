import express from "express";
import serverless from "serverless-http";

const app = express();

app.get("/", (req, res) => {
  res.json({
    integrantes: ["Carlo Alejandro Ruiz Olvera"]
  });
});

app.get("/ulsa", (req, res) => {
  res.json({
    mision: "La misión de la Universidad La Salle es la formación integral de profesionistas con valores, compromiso social y excelencia académica."
  });
});

app.get("/saludar/:nombre", (req, res) => {
  const { nombre } = req.params;
  res.json({ mensaje: `Hola ${nombre}` });
});

export const handler = serverless(app);
