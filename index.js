// ============================================
// API PGS PLUS - Panadería
// Optimización del tiempo en toma de pedidos
// Evidencia GA7-220501096-AA5-EV03
// ============================================

// Importar dependencias
const express = require('express');
const bodyParser = require('body-parser');

// Crear aplicación Express
const app = express();
const PORT = 3000;

// Middleware para leer JSON
app.use(bodyParser.json());

// ------------------------------
// Datos en memoria (simulación BD)
// ------------------------------
let productos = [];
let pedidos = [];

// ------------------------------
// ENDPOINT: Registrar producto
// POST /productos
// ------------------------------
app.post('/productos', (req, res) => {
  const { nombre, precio, categoria } = req.body;

  if (!nombre || !precio || !categoria) {
    return res.json({ mensaje: 'Todos los campos son obligatorios' });
  }

  const nuevoProducto = {
    id: productos.length + 1,
    nombre,
    precio,
    categoria
  };

  productos.push(nuevoProducto);
  res.json({ mensaje: 'Producto registrado', producto: nuevoProducto });
});

// ------------------------------
// ENDPOINT: Listar productos
// GET /productos
// ------------------------------
app.get('/productos', (req, res) => {
  res.json(productos);
});

// ------------------------------
// ENDPOINT: Registrar pedido
// POST /pedidos
// ------------------------------
app.post('/pedidos', (req, res) => {
  const { cliente, producto, cantidad } = req.body;

  if (!cliente || !producto || !cantidad) {
    return res.json({ mensaje: 'Datos incompletos para el pedido' });
  }

  const nuevoPedido = {
    id: pedidos.length + 1,
    cliente,
    producto,
    cantidad,
    estado: 'Pendiente'
  };

  pedidos.push(nuevoPedido);
  res.json({ mensaje: 'Pedido registrado', pedido: nuevoPedido });
});

// ------------------------------
// ENDPOINT: Listar pedidos
// GET /pedidos
// ------------------------------
app.get('/pedidos', (req, res) => {
  res.json(pedidos);
});

// ------------------------------
// ENDPOINT: Actualizar estado del pedido
// PUT /pedidos/:id
// ------------------------------
app.put('/pedidos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { estado } = req.body;

  const pedido = pedidos.find(p => p.id === id);

  if (!pedido) {
    return res.json({ mensaje: 'Pedido no encontrado' });
  }

  pedido.estado = estado;
  res.json({ mensaje: 'Estado del pedido actualizado', pedido });
});

// ------------------------------
// Iniciar servidor
// ------------------------------
app.listen(PORT, () => {
  console.log(`Servidor PGS PLUS corriendo en http://localhost:${PORT}`);
});
