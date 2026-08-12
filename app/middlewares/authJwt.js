const jwt = require("jsonwebtoken");
const authConfig = require("../config/auth.config.js");

verifyToken = (req, res, next) => {
  let token = req.headers["x-access-token"] || req.headers["authorization"];

  if (token && token.startsWith("Bearer ")) {
    token = token.slice(7);
  }

  if (!token) {
    return res.status(403).send({ message: "NO EXISTE EL TOKEN" });
  }

  jwt.verify(token, authConfig.secret, (err, decoded) => {
    if (err) {
      return res.status(401).send({ message: "TOKEN INVALIDO O NO AUTORIZADO" });
    }
    req.userId = decoded.id;
    next();
  });
};

const authJwt = { verifyToken };
module.exports = authJwt;