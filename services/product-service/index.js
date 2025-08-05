const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// 🧠 Route handler for /products
const productRoutes = require('./routes/productRoutes');
app.use('/products', productRoutes);

const PORT = process.env.PORT || 4001;
app.listen(PORT, () => {
  console.log(`✅ Product Service running on port ${PORT}`);
  console.log(" Product DB is getting updated...")
});
