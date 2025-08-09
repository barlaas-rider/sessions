const express = require('express');
const bodyParser = require('body-parser');
const sessionMiddleware = require('./middleware/Middleware');
const routes = require('./routes/routes');

const app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use(sessionMiddleware);

app.use('/', routes);

app.listen(8080, () => {
  console.log('Manual session server running on port 8080');
});
