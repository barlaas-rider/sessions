const express = require('express');
const bodyParser = require('body-parser');
const sessionConfig = require('./middleware/sessionConfig');

const authRoutes = require('./routes/auth');
const profileRoutes = require('./routes/profile');

const app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(sessionConfig);

app.use(authRoutes);
app.use(profileRoutes);

app.listen(8080, () => {
  console.log('Server running on port 8080');
});
