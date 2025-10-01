const express = require('express');
const app = express();
app.use(express.json());

let trabajadores = [
  { id: 1, nombre: 'Ana', puesto: 'Soporte', salario: 650 },
  { id: 2, nombre: 'Luis', puesto: 'Desarrollador', salario: 1200 }
];

// GET /trabajadores -> listar
app.get('/trabajadores', (req, res) => {
  res.json(trabajadores);
});

// POST /trabajadores -> crear
app.post('/trabajadores', (req, res) => {
  const { nombre, puesto, salario } = req.body;
  if (!nombre || !puesto) {
    return res.status(400).json({ error: 'nombre y puesto son obligatorios' });
  }
  const nuevo = { id: Date.now(), nombre, puesto, salario: Number(salario) || 0 };
  trabajadores.push(nuevo);
  res.status(201).json(nuevo);
});

// PUT /trabajadores/:id -> actualizar
app.put('/trabajadores/:id', (req, res) => {
  const id = Number(req.params.id);
  const idx = trabajadores.findIndex(t => t.id === id);
  if (idx === -1) return res.status(404).json({ error: 'No encontrado' });

  const { nombre, puesto, salario } = req.body;
  trabajadores[idx] = {
    ...trabajadores[idx],
    ...(nombre && { nombre }),
    ...(puesto && { puesto }),
    ...(salario !== undefined && { salario: Number(salario) })
  };
  res.json(trabajadores[idx]);
});

// DELETE /trabajadores/:id -> eliminar
app.delete('/trabajadores/:id', (req, res) => {
  const id = Number(req.params.id);
  const len = trabajadores.length;
  trabajadores = trabajadores.filter(t => t.id !== id);
  if (trabajadores.length === len) return res.status(404).json({ error: 'No encontrado' });
  res.status(204).send();
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API escuchando en puerto ${PORT}`));
