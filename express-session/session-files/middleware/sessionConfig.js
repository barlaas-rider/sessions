const session = require('express-session');

module.exports = session({
  secret: 'secret1234',
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: process.env.NODE_ENV === 'production',
    maxAge: 30 * 24 * 60 * 60 * 1000 
  }
});
