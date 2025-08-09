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

module.exports = (req, res, next) => {
  req.cookies = parseCookies(req);
  const sessionId = req.cookies.sessionId;

  if (sessionId && sessionStore[sessionId]) {
    req.session = sessionStore[sessionId];
  } else {
    req.session = {};
  }

  req.createSession = (data) => {
    const newSessionId = generateSessionId();
    sessionStore[newSessionId] = data;
    res.setHeader('Set-Cookie', `sessionId=${newSessionId}; HttpOnly; Max-Age=86400`);
  };

  req.destroySession = () => {
    if (sessionId) {
      delete sessionStore[sessionId];
      res.setHeader('Set-Cookie', `sessionId=; HttpOnly; Max-Age=0`);
    }
  };

  next();
};
