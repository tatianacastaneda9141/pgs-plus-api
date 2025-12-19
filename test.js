const express = require('express');
const app = express();
const PORT = 3001;  // puerto diferente para no interferir

app.use(express.json());

let pedidos = [
  { id: 1, cliente: "Tatiana", producto: "Pan francés", cantidad: 2, estado: "Pendiente" }
];

app.put('/pedidos/:id', (req, res) => {
  console.log("Body recibido:", req.body); // <--- esto nos mostrará lo que llega
  const id = parseInt(req.params.id);
  const { estado } = req.body;

  const pedido = pedidos.find(p => p.id === id);
  if (!pedido) return res.json({ mensaje: "Pedido no encontrado" });

  pedido.estado = estado;
  res.json({ mensaje: "Estado del pedido actualizado", pedido });
});

app.listen(PORT, () => console.log(`Servidor test corriendo en http://localhost:${PORT}`));
