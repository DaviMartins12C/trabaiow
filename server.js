const express = require('express');
const bodyParser = require('body-parser');
const path = require('path'); // Adicione isso para lidar com paths

const app = express();
const port = 3000;

// Middleware para parsear JSON
app.use(bodyParser.json());

// Servir arquivos estáticos da pasta frontend (adicione isso)
app.use(express.static(path.join(__dirname, 'frontend')));

// Armazenamento em memória (array de produtos)
let products = [];

// Rota para mostrar os produtos (GET /api/products)
app.get('/api/products', (req, res) => {
  res.json(products);
});

// Rota para cadastrar um produto (POST /api/products)
app.post('/api/products', (req, res) => {
  const { name, price, description } = req.body;
  if (!name || !price) {
    return res.status(400).json({ error: 'Nome e preço são obrigatórios' });
  }
  const newProduct = { id: products.length + 1, name, price, description };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

// Rota raiz para redirecionar ou servir a lista (adicione isso para evitar o erro)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'frontend', 'list.html'));
});

// Iniciar o servidor
app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});

app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
    res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    next();
  });