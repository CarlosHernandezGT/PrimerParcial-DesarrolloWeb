// app/models/pelicula.model.js
module.exports = (sequelize, Sequelize) => {
  const Pelicula = sequelize.define("pelicula", {
    nombre: {
      type: Sequelize.STRING,
      allowNull: false
    },
    sinopsis: {
      type: Sequelize.TEXT
    },
    actores: {
      type: Sequelize.ARRAY(Sequelize.STRING)
    },
    duracion: {
      type: Sequelize.INTEGER
    },
    tipo: {
      type: Sequelize.STRING
    },
    categoria: {
      type: Sequelize.STRING
    },
    anioLanzamiento: {
      type: Sequelize.INTEGER
    }
  });
  return Pelicula;
};