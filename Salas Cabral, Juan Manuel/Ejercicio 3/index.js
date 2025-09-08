import express from "express";

const app = express();

app.use(express.json());

let tareas = [];

app.get("/", (req, res) => {
  res.send("Hola mundo");
});

app.get("/tareas", (req, res) => {
  res.json(tareas);
});

app.post("/tareas/nueva", (req, res) => {
  const { tipo, estado } = req.body;

  if (tipo.length === 0 && estado.length === 0) {
    res
      .status(400)
      .send("El tipo y el estado deben contener el tipo de tarea y el estado");
    return;
  }

  if (tareas.find((t) => t.tipo === tipo)) {
    res.status(400).send("Ya existe una tarea con ese tipo");
    return;
  }
  tareas.push({ tipo, estado });
  res.send("Tarea guardada");
});

app.get("/completadas", (req, res) => {
  const completadas = tareas.filter((t) => t.estado === "completada");
  res.json(completadas);
});

app.get("/noCompletadas", (req, res) => {
  const noCompletadas = tareas.filter((t) => t.estado !== "completada");
  res.json(noCompletadas);
});

const port = 3000;
app.listen(port, () => {
  console.log("Servidor levantado");
});
