require("dotenv").config();

const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();

var corsOptions = {
  origin: "*"
};

app.use(cors(corsOptions));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

const db = require("./app/models");
db.sequelize.sync();

app.get("/", (req, res) => {
  res.json({ message: "NETFLIX CHAPIN 2.0 API" });
});

require("./app/routes/auth.route")(app);
require("./app/routes/pelicula.route")(app);

const PORT = process.env.PORT || 8081;
app.listen(PORT, () => {
  console.log(`SERVIDOR CORRIENDO EN URL: ${PORT}.`);
});