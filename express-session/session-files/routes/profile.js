const express = require('express');
const router = express.Router();

router.get('/profile', (req, res) => {
  if (!req.session.user) {
    return res.status(401).json({ message: 'Unauthorized' });
  }
  res.json({ message: 'Profile accessed', user: req.session.user });
});

module.exports = router;
