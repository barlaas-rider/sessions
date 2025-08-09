const { sessionStore, generateSessionId, attachSession } = require('../middleware/session');
const users = require('../data/users');

function authRoutes(app) {
  app.post('/login', (req, res) => {
    attachSession(req);

    const { username, password } = req.body;
    const user = users.find(u => u.username === username && u.password === password);

    if (!user) {
      res.statusCode = 401;
      return res.end(JSON.stringify({ message: 'Invalid credentials' }));
    }

    const sessionId = generateSessionId();
    sessionStore[sessionId] = { id: user.id, username: user.username };

    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Set-Cookie', `sessionId=${sessionId}; HttpOnly; Max-Age=86400`);
    res.end(JSON.stringify({ message: 'Login successful', user: sessionStore[sessionId] }));
  });

  app.post('/logout', (req, res) => {
    attachSession(req);

    const sessionId = req.cookies.sessionId;
    if (sessionId) {
      delete sessionStore[sessionId];
      res.setHeader('Set-Cookie', `sessionId=; HttpOnly; Max-Age=0`);
    }

    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ message: 'Logout successful' }));
  });
}

module.exports = authRoutes;
