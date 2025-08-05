const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const db = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// GET all products
app.get('/products', async (req, res) => {
  const result = await db.query('SELECT * FROM public.spare_parts');
  res.json(result.rows);
});

// GET single product
app.get('/products/:id', async (req, res) => {
  const result = await db.query('SELECT * FROM public.spare_parts WHERE id = $1', [req.params.id]);
  res.json(result.rows[0]);
});

// CREATE new product
app.post('/products', async (req, res) => {
  const { name, description, image_url, price, quantity } = req.body;
  await db.query(
    'INSERT INTO public.spare_parts (name, description, image_url, price, quantity) VALUES ($1, $2, $3, $4, $5)',
    [name, description, image_url, price, quantity]
  );
  res.status(201).send('Product created');
});

// UPDATE a product
app.put('/products/:id', async (req, res) => {
  const { name, description, image_url, price, quantity } = req.body;
  await db.query(
    'UPDATE public.spare_parts SET name=$1, description=$2, image_url=$3, price=$4, quantity=$5 WHERE id=$6',
    [name, description, image_url, price, quantity, req.params.id]
  );
  res.send('Product updated');
});

// DELETE a product
app.delete('/products/:id', async (req, res) => {
  await db.query('DELETE FROM public.spare_parts WHERE id = $1', [req.params.id]);
  res.send('Product deleted');
});

app.listen(4001, () => {
  console.log('✅ Product Service running on port 4001');
});

const productRoutes = require('./routes/productRoutes');
app.use('/products', productRoutes);