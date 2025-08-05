const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const orderRoutes = require('./routes/orderRoutes');
app.use('/', orderRoutes);

const PORT = process.env.PORT || 4002;
app.listen(PORT, () => {
  console.log(`Order service running on port ${PORT}`);
});

