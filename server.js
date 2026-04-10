// server.js
const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public')); // serve static files from /public

// In-memory product list; in real use, replace with DB
const products = [
  { id: 1, title: 'Moon Table Lamp', price: 2899, img: '/assets/moon.jpg', desc: 'Elegant round table lamp.', category: 'Table Lamps' },
  { id: 2, title: 'Classic Chandelier', price: 8999, img: '/assets/chand.jpg', desc: 'Grand chandelier for living room.', category: 'Chandeliers' },
  { id: 3, title: 'Solar Garden Light', price: 1199, img: '/assets/solar.jpg', desc: 'Outdoor solar lamp, eco-friendly.', category: 'Outdoor Lights' },
  { id: 4, title: 'Wall Sconce', price: 1599, img: '/assets/sconce.jpg', desc: 'Stylish wall sconce.', category: 'Wall Lights' },
];

app.get('/api/products', (req, res) => {
  res.json(products);
});

app.get('/api/products/:id', (req, res) => {
  const id = Number(req.params.id);
  const prod = products.find(p => p.id === id);
  if (prod) res.json(prod);
  else res.status(404).json({ error: 'Product not found' });
});

// Cart endpoints can be added later...

app.listen(4000, () => console.log('API + static server running at http://localhost:4000'));
