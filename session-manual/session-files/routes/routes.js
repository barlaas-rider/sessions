const express = require('express');
const router = express.Router();
const users = require('../data/users');

router.post('/login', (req, res) => {
  const { username, password } = req.body;

  const user = users.find(u => u.username === username && u.password === password);
  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  req.createSession({ id: user.id, username: user.username });
  res.json({ message: 'Login successful', user: { id: user.id, username: user.username } });
});

router.get('/profile', (req, res) => {
  if (!req.session.id) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  res.json({ message: 'Profile accessed', user: req.session });
});

router.post('/logout', (req, res) => {
  req.destroySession();
  res.json({ message: 'Logout successful' });
});

module.exports = router;
