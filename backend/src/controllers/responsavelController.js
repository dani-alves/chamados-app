const responsavelService = require("../services/responsavelService");

const listar = async (req, res) => {
  try {
    const responsaveis = await responsavelService.listar();
    res.json(responsaveis);
  } catch (error) {
    res.status(500).json({ erro: "Erro ao buscar responsaveis" });
  }
};

const menorCarga = async (req, res) => {
  try {
    const responsavel = await responsavelService.menorCarga();
    res.json(responsavel);
  } catch (error) {
    res.status(500).json({ erro: "Erro ao buscar responsavel" });
  }
};

module.exports = { listar, menorCarga };
