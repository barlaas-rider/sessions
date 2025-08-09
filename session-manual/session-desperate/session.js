const express = require('express');
const bodyParser = require('body-parser');
const app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

const sessionStore = {};

function generateSessionId() {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

function parseCookies(req) {
  const list = {};
  const cookieHeader = req.headers.cookie;
  if (!cookieHeader) return list;

  cookieHeader.split(';').forEach(cookie => {
    let parts = cookie.split('=');
    list[parts[0].trim()] = decodeURIComponent(parts[1]);
  });

  return list;
}

app.use((req, res, next) => {
  req.cookies = parseCookies(req);
  const sessionId = req.cookies.sessionId;

  if (sessionId && sessionStore[sessionId]) {
    req.session = sessionStore[sessionId];
  } else {
    req.session = {};
  }

  next();
});

const users = [
  { id: 1, username: 'abdullah123', password: 'abdulpak1234' }
];

app.post('/login', (req, res) => {
  const { username, password } = req.body;

  const user = users.find(u => u.username === username && u.password === password);
  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const sessionId = generateSessionId();
  sessionStore[sessionId] = {
    id: user.id,
    username: user.username
  };

  res.setHeader('Set-Cookie', `sessionId=${sessionId}; HttpOnly; Max-Age=86400`);

  res.json({ message: 'Login successful', user: sessionStore[sessionId] });
});

app.get('/profile', (req, res) => {
  if (!req.session.id) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  res.json({ message: 'Profile accessed', user: req.session });
});

app.post('/logout', (req, res) => {
  const sessionId = req.cookies.sessionId;
  if (sessionId) {
    delete sessionStore[sessionId];
    res.setHeader('Set-Cookie', `sessionId=; HttpOnly; Max-Age=0`);
  }
  res.json({ message: 'Logout successful' });
});

app.listen(8080, () => {
  console.log('Server running on port 8080');
});
