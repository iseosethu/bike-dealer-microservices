const express = require('express');
const router = express.Router();
const pool = require('../db');

// GET all products
router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM public.spare_parts');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching products' });
  }
});

// GET product by ID
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query('SELECT * FROM public.spare_parts WHERE id = $1', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching product' });
  }
});

// PUT: Deduct stock from product
router.put('/:id/deduct', async (req, res) => {
  const { id } = req.params;
  const { quantity } = req.body;

  try {
    const result = await pool.query(
      'UPDATE public.spare_parts SET quantity = quantity - $1 WHERE id = $2 RETURNING *',
      [quantity, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json({ message: 'Stock updated', product: result.rows[0] });
  } catch (err) {
    res.status(500).json({ message: 'Failed to update stock' });
  }
});

module.exports = router;
