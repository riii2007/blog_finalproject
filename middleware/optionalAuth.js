const jwt = require("jsonwebtoken");

function optionalAuth(req, res, next) {
  const token = req.cookies.token;

  if (token) {
    try {
      req.user = jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
    }
  }

  next();
}

module.exports = optionalAuth;
