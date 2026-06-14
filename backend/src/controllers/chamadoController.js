const chamadoService = require("../services/chamadoService");

const listar = async (req, res) => {
  try {
    const chamados = await chamadoService.listar();
    res.json(chamados);
  } catch (error) {
    res.status(500).json({ erro: "Erro ao buscar chamados" });
  }
};

const buscarPorId = async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    const chamado = await chamadoService.buscarPorId(id);

    if (!chamado) {
      return res.status(404).json({ erro: "Chamado nao encontrado" });
    }

    res.json(chamado);
  } catch (error) {
    res.status(500).json({ erro: "Erro ao buscar chamado" });
  }
};

const criar = async (req, res) => {
  try {
    const { titulo, descricao, prioridade, status, responsavelId } = req.body;

    if (!titulo || !descricao || !prioridade || !responsavelId) {
      return res.status(400).json({ erro: "Campos obrigatorios faltando" });
    }

    const chamado = await chamadoService.criar({
      titulo,
      descricao,
      prioridade,
      status,
      responsavelId,
    });

    res.status(201).json(chamado);
  } catch (error) {
    res.status(500).json({ erro: "Erro ao criar chamado" });
  }
};

const editar = async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    const { titulo, descricao, prioridade, status, responsavelId } = req.body;

    const chamado = await chamadoService.editar(id, {
      titulo,
      descricao,
      prioridade,
      status,
      responsavelId,
    });

    res.json(chamado);
  } catch (error) {
    res.status(500).json({ erro: "Erro ao editar chamado" });
  }
};

const deletar = async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    await chamadoService.deletar(id);
    res.json({ mensagem: "Chamado deletado com sucesso" });
  } catch (error) {
    res.status(500).json({ erro: "Erro ao deletar chamado" });
  }
};

module.exports = { listar, buscarPorId, criar, editar, deletar };
