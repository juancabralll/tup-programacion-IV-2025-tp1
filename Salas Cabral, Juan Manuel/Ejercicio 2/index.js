import express from "express";

const app = express();

app.use(express.json());
let Alumnos = [];

app.get("/Alumnos", (req, res) => {
  res.send(Alumnos);
});

app.post("/Alumno", (req, res) => {
  const { nombre, notas } = req.body;

  if (!nombre.length || notas.length !== 3) {
    res.status(400).send("Faltan datos, ingrese nombre y notas");
    return;
  }

  if (Alumnos.find((a) => a.nombre === nombre)) {
    res.status(400).send("Ya existe un alumno con ese nombre");
    return;
  }

  Alumnos.push({ nombre, notas });
  res.send("alumno guardado");
});

app.get("/Condicion", (req, res) => {
  const notas = Alumnos.map((a) => {
    const promedio =
      a.notas.reduce((acum, nota) => acum + nota, 0) / a.notas.length;

    let Condicion = "";
    if (promedio < 6) {
      Condicion = "desaprobado";
    } else if (promedio >= 6 && promedio <= 7) {
      Condicion = "regular";
    } else if (promedio >= 8) {
      Condicion = "promocionado";
    }
    return { ...a, promedio, Condicion };
  });
  res.json(notas);
});

const port = 3000;
app.listen(port, () => {
  console.log("Servidor levantado");
});
