const prisma = require("../prisma/client");

const listar = async () => {
  return prisma.responsavel.findMany();
};

const menorCarga = async () => {
  const responsaveis = await prisma.responsavel.findMany({
    include: {
      chamados: {
        where: {
          status: {
            in: ["aberto", "em_andamento"],
          },
        },
      },
    },
  });

  return responsaveis.sort(
    (a, b) => a.chamados.length - b.chamados.length,
  )[0];
};

module.exports = { listar, menorCarga };
