const http = require('http');
const url = require('url');

function miniExpress() {
  const routes = {
    get: [],
    post: [],
    patch: [],
    delete: []
  };

  const app = (req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const method = req.method.toLowerCase();

    const route = routes[method].find(r => r.path === parsedUrl.pathname);
    if (route) {
      req.query = parsedUrl.query;
      route.handler(req, res);
    } else {
      res.statusCode = 404;
      res.end('Not Found');
    }
  };

  app.get = (path, handler) => routes.get.push({ path, handler });
  app.post = (path, handler) => routes.post.push({ path, handler });
  app.patch = (path, handler) => routes.patch.push({ path, handler });
  app.delete = (path, handler) => routes.delete.push({ path, handler });

  app.listen = (port, cb) => http.createServer(app).listen(port, cb);

  return app;
}

module.exports = miniExpress;
