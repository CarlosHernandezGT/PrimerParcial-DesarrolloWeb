// app/routes/pelicula.route.js
module.exports = app => {
  const peliculas = require("../controllers/pelicula.controller.js");
  const { verifyToken } = require("../middlewares/authJwt.js");
  var router = require("express").Router();


  router.post("/create/", [verifyToken], peliculas.create);

  router.get("/", peliculas.findAll);

  router.get("/:id", peliculas.findOne);

  router.delete("/delete/:id", [verifyToken], peliculas.delete);


  app.use("/api/pelicula", router);
};