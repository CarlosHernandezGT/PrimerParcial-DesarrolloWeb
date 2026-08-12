const db = require("../models");
const Pelicula = db.peliculas;


exports.create = (req, res) => {
  if (!req.body.nombre) {
    res.status(400).send({
      message: "ERROR, INGRESE CARACTERES"
    });
    return;
  }

  const pelicula = {
    nombre: req.body.nombre,
    sinopsis: req.body.sinopsis,
    actores: req.body.actores,
    duracion: req.body.duracion,
    tipo: req.body.tipo,
    categoria: req.body.categoria,
    anioLanzamiento: req.body.anioLanzamiento
  };

  Pelicula.create(pelicula)
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "ERROR CREACIOM DE PELICULA"
      });
    });
};


exports.findAll = (req, res) => {
  Pelicula.findAll()
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "ERROR OBTENCION DE PELICULA"
      });
    });
};


exports.findOne = (req, res) => {
  const id = req.params.id;

  Pelicula.findByPk(id)
    .then(data => {
      if (data) {
        res.send(data);
      } else {
        res.status(404).send({
          message: `NO EXISTE PELICULA CON ID=${id}.`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "ERROR OBTENCION DE PELICULA CON ID=" + id
      });
    });
};


exports.delete = (req, res) => {
  const id = req.params.id;

  Pelicula.destroy({
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "PELICULA ELIMINADA"
        });
      } else {
        res.send({
          message: `ERROR OBTENCION DE PELICULA CON ID=${id}. Puede que no exista.`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "ERROR ELIMINAR PELICULA CON ID=" + id
      });
    });
};