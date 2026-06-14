const express = require("express");
const router = express.Router();
const responsavelController = require("../controllers/responsavelController");

// rotas dos responsáveis
router.get("/", responsavelController.listar);
router.get("/menor-carga", responsavelController.menorCarga);

module.exports = router;
