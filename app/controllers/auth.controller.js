const db = require("../models");
const config = require("../config/auth.config.js");
const Usuario = db.usuarios;

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


exports.signup = (req, res) => {
  const hashedPassword = bcrypt.hashSync(req.body.password, 8);

  Usuario.create({
    username: req.body.username,
    email: req.body.email,
    password: hashedPassword
  })
    .then(usuario => {
      res.send({ message: "Usuario registrado exitosamente!", id: usuario.id });
    })
    .catch(err => {
      res.status(500).send({ message: err.message || "ERROR CREACION DE USUARIO" });
    });
};

exports.signin = (req, res) => {
  Usuario.findOne({
    where: { username: req.body.username }
  })
    .then(usuario => {
      if (!usuario) {
        return res.status(404).send({ message: "ERROR USUARIO NO EXISTE" });
      }

      const passwordEsValida = bcrypt.compareSync(req.body.password, usuario.password);
      if (!passwordEsValida) {
        return res.status(401).send({ message: "ERROR CONTRASENA MALA" });
      }

      const token = jwt.sign({ id: usuario.id }, config.secret, {
        expiresIn: config.expiresIn
      });

      res.status(200).send({
        id: usuario.id,
        username: usuario.username,
        email: usuario.email,
        accessToken: token,
        expiresIn: config.expiresIn
      });
    })
    .catch(err => {
      res.status(500).send({ message: err.message || "ERROR INICIO DE SESION" });
    });
};