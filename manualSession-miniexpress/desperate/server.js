const miniExpress = require('./miniExpress');
const app = miniExpress();

const sessionStore = {};

function generateSessionId() {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

function attachSession(req, res) {
  req.cookies = parseCookies(req);
  const sessionId = req.cookies.sessionId;

  if (sessionId && sessionStore[sessionId]) {
    req.session = sessionStore[sessionId];
  } else {
    req.session = {};
  }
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

const users = [
  { id: 1, username: 'user1', password: 'password1' }
];

app.post('/login', (req, res) => {
  attachSession(req, res);

  const { username, password } = req.body;

  const user = users.find(u => u.username === username && u.password === password);
  if (!user) {
    res.statusCode = 401;
    return res.end(JSON.stringify({ message: 'User not found!' }));
  }

  const sessionId = generateSessionId();
  sessionStore[sessionId] = {
    id: user.id,
    username: user.username
  };

  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Set-Cookie', `sessionId=${sessionId}; HttpOnly; Max-Age=86400`);
  res.end(JSON.stringify({ message: 'Login successful', user: sessionStore[sessionId] }));
});

app.get('/profile', (req, res) => {
  attachSession(req, res);

  if (!req.session.id) {
    res.statusCode = 401;
    return res.end(JSON.stringify({ message: 'Unauthorized' }));
  }

  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify({ message: 'Profile accessed', user: req.session }));
});

app.post('/logout', (req, res) => {
  attachSession(req, res);

  const sessionId = req.cookies.sessionId;
  if (sessionId) {
    delete sessionStore[sessionId];
    res.setHeader('Set-Cookie', `sessionId=; HttpOnly; Max-Age=0`);
  }

  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify({ message: 'Logout successful' }));
});

app.listen(8080, () => {
  console.log('MiniExpress server running on port 8080');
});
