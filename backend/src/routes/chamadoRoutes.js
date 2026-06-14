const express = require("express");
const router = express.Router();
const chamadoController = require("../controllers/chamadoController");

// rotas dos chamados
router.get("/", chamadoController.listar);
router.get("/:id", chamadoController.buscarPorId);
router.post("/", chamadoController.criar);
router.put("/:id", chamadoController.editar);
router.delete("/:id", chamadoController.deletar);

module.exports = router;