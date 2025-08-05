const axios = require('axios');
const pool = require('../db');
require('dotenv').config();

const PRODUCT_SERVICE_URL = process.env.PRODUCT_SERVICE_URL;

// 📌 Create Order
const createOrder = async (req, res) => {
  const { product_id, quantity, customer_name, shipping_address } = req.body;

  if (!product_id || !quantity || !customer_name || !shipping_address) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  try {
    // 1️⃣ Check product availability from product-service
    const productResponse = await axios.get(`${PRODUCT_SERVICE_URL}/products/${product_id}`);
    const product = productResponse.data;

    if (product.quantity < quantity) {
      return res.status(400).json({ message: 'Insufficient stock available' });
    }

    // 2️⃣ Deduct stock
    await axios.put(`${PRODUCT_SERVICE_URL}/products/${product_id}/deduct`, {
      quantity: quantity
    });

    // 3️⃣ Save order to database
    const orderResult = await pool.query(
      `INSERT INTO public.orders (product_id, quantity, customer_name, shipping_address)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [product_id, quantity, customer_name, shipping_address]
    );

    return res.status(201).json({
      message: 'Order placed successfully',
      order: orderResult.rows[0]
    });

  } catch (err) {
    console.error('❌ Error creating order:', err.message);
    return res.status(500).json({ message: 'Error placing order', error: err.message });
  }
};

module.exports = {
  createOrder
};
