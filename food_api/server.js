const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const foodRoutes = require('./routes/foodRoutes');

const app = express();
app.use(cors());
app.use(express.json());

// Kết nối MongoDB local
mongoose.connect('mongodb://127.0.0.1:27017/foodmanager')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error(err));

app.use('/api/foods', foodRoutes);

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
