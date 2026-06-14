const { PrismaClient } = require("@prisma/client");
const { PrismaLibSql } = require("@prisma/adapter-libsql");
require("dotenv/config");

const adapter = new PrismaLibSql({
  url: process.env.DATABASE_URL || "file:./dev.db",
});
const prisma = new PrismaClient({ adapter });

async function main() {
  const responsaveis = [
    { nome: "Carlos Silva", email: "carlos@suporte.com" },
    { nome: "Ana Souza", email: "ana@suporte.com" },
    { nome: "Pedro Lima", email: "pedro@suporte.com" },
  ];

  await Promise.all(
    responsaveis.map((responsavel) =>
      prisma.responsavel.upsert({
        where: { email: responsavel.email },
        update: { nome: responsavel.nome },
        create: responsavel,
      }),
    ),
  );

  console.log("Responsaveis criados com sucesso!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
