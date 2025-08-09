const { attachSession } = require('../middleware/session');

function profileRoutes(app) {
  app.get('/profile', (req, res) => {
    attachSession(req);

    if (!req.session.id) {
      res.statusCode = 401;
      return res.end(JSON.stringify({ message: 'Unauthorized' }));
    }

    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ message: 'Profile accessed', user: req.session }));
  });
}

module.exports = profileRoutes;
