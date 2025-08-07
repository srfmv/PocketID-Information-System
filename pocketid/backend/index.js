const express = require('express');
const cors = require('cors');
const app = express();
const db = require('./config/db');

app.use(cors());
app.use(express.json());

// Sample route
app.get('/', (req, res) => {
  res.send('PocketID backend running');
});

// Routes (to be added later)
const userRoutes = require('./routes/users');
app.use('/users', userRoutes);

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
