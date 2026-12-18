const express = require("express");
const router = express.Router();
const personalController = require("../controllers/personal.controller");

// GET  /         -> muestra el formulario y la lista de personas
router.get("/", personalController.mostrarFormulario);

// POST /guardar  -> recibe nombre y edad y los guarda en la base de datos
router.post("/guardar", personalController.guardar);

module.exports = router;
