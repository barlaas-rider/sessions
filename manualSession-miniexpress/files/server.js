const miniExpress = require('./miniExpress');
const app = miniExpress();

const authRoutes = require('./routes/auth');
const profileRoutes = require('./routes/profile');

authRoutes(app);
profileRoutes(app);

app.listen(8080, () => {
  console.log('MiniExpress server running on port 8080');
});
