const express = require('express');
const router = express.Router();

// Dummy test route for now
router.get('/test', (req, res) => {
  res.json({ message: 'User route working!' });
});

module.exports = router;
