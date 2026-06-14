const express = require("express");
const cors = require("cors");
require("dotenv/config");

const chamadoRoutes = require("./routes/chamadoRoutes");
const responsavelRoutes = require("./routes/responsavelRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Rotas aqui
app.use("/api/chamados", chamadoRoutes);
app.use("/api/responsaveis", responsavelRoutes);

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});