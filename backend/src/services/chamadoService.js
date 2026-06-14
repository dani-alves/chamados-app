const prisma = require("../prisma/client");

const listar = async () => {
  return prisma.chamado.findMany({
    include: { responsavel: true },
    orderBy: { criadoEm: "desc" },
  });
};

const buscarPorId = async (id) => {
  return prisma.chamado.findUnique({
    where: { id },
    include: { responsavel: true },
  });
};

const criar = async (dados) => {
  return prisma.chamado.create({
    data: {
      titulo: dados.titulo,
      descricao: dados.descricao,
      prioridade: dados.prioridade,
      status: dados.status || "aberto",
      responsavelId: dados.responsavelId,
    },
    include: { responsavel: true },
  });
};

const editar = async (id, dados) => {
  return prisma.chamado.update({
    where: { id },
    data: {
      titulo: dados.titulo,
      descricao: dados.descricao,
      prioridade: dados.prioridade,
      status: dados.status,
      responsavelId: dados.responsavelId,
    },
    include: { responsavel: true },
  });
};

const deletar = async (id) => {
  return prisma.chamado.delete({
    where: { id },
  });
};

module.exports = { listar, buscarPorId, criar, editar, deletar };
