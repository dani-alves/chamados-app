# Sistema de Controle de Chamados Internos

Aplicação full stack para gerenciamento de chamados internos de TI/suporte,
desenvolvida como desafio técnico para a Codificar.

Permite que funcionários abram chamados (ex: "computador travou", "impressora
não funciona") e que a equipe de suporte acompanhe, atribua responsáveis e
resolva esses chamados de forma organizada.

## Stack Tecnológica

| Camada         | Tecnologia        | Justificativa                                                                                     |
| -------------- | ----------------- | ------------------------------------------------------------------------------------------------- |
| Backend        | Node.js + Express | Simplicidade e produtividade para uma API REST pequena                                            |
| Banco de dados | SQLite            | Não exige instalação de servidor de banco; arquivo único, ideal para rodar localmente sem fricção |
| ORM            | Prisma 7          | Migrations automáticas, type-safety e seed integrado                                              |
| Frontend       | React + Vite      | Build rápido e ecossistema maduro                                                                 |
| Roteamento     | React Router v6   | Navegação entre páginas (lista, criação, edição, detalhes)                                        |
| Estilização    | Tailwind CSS      | Permite construir interfaces organizadas rapidamente sem escrever CSS customizado                 |
| HTTP Client    | Axios             | Comunicação com a API                                                                             |

## Arquitetura

O backend segue uma arquitetura em camadas:

routes → controllers → services → prisma (banco)

- **routes**: mapeiam endpoints HTTP para os controllers
- **controllers**: recebem a requisição, validam dados básicos e retornam a resposta
- **services**: contêm a lógica de negócio e o acesso ao banco via Prisma

Essa separação facilita manutenção e testes futuros, e mantém cada camada com
uma única responsabilidade (princípio SRP do SOLID).

## Modelo de Dados

**Responsável**

- id, nome, email

**Chamado**

- id, titulo, descricao
- prioridade: `baixa` | `media` | `alta`
- status: `aberto` | `em_andamento` | `resolvido` | `fechado`
- responsavelId (FK)
- criadoEm, atualizadoEm

## Cadastro dos Responsáveis

Conforme especificado no desafio, não foi criada uma tela de cadastro para
os responsáveis. Eles são inseridos diretamente no banco através do script
de seed (`backend/prisma/seed.js`), que cria 3 responsáveis pré-cadastrados
ao rodar `npm run seed`. Esses responsáveis já ficam disponíveis para seleção
na criação e edição de chamados.

### Decisão: o que é um chamado "em aberto"?

Para fins de distribuição automática, um chamado é considerado **em aberto**
quando seu status é `aberto` ou `em_andamento`. Chamados com status
`resolvido` ou `fechado` são considerados concluídos e não contam na carga
de trabalho do responsável.

## Distribuição Automática

Ao criar um chamado, o usuário pode clicar em **"Auto"** para atribuir
automaticamente o chamado ao responsável com o menor número de chamados em
aberto no momento. O usuário também pode escolher manualmente qualquer
responsável na lista.

## Como Executar o Projeto

### Pré-requisitos

- Node.js 18+ instalado

### 1. Clonar o repositório

```bash
git clone <url-do-repositorio>
cd chamados-app
```

### 2. Backend

```bash
cd backend
npm install
npx prisma migrate dev
npm run seed
npm run dev
```

O servidor da API estará disponível em `http://localhost:3000`.

O comando `npm run seed` popula o banco com 3 responsáveis iniciais
(necessários para que o sistema funcione, conforme exigido no desafio).

### 3. Frontend

Em outro terminal:

```bash
cd frontend
npm install
npm run dev
```

A aplicação estará disponível em `http://localhost:5173`.

> **Importante**: backend e frontend precisam estar rodando simultaneamente
> em terminais separados.

## Endpoints da API

| Método | Rota                            | Descrição                                          |
| ------ | ------------------------------- | -------------------------------------------------- |
| GET    | `/api/chamados`                 | Lista todos os chamados                            |
| GET    | `/api/chamados/:id`             | Busca um chamado pelo id                           |
| POST   | `/api/chamados`                 | Cria um novo chamado                               |
| PUT    | `/api/chamados/:id`             | Edita um chamado existente                         |
| DELETE | `/api/chamados/:id`             | Remove um chamado                                  |
| GET    | `/api/responsaveis`             | Lista os responsáveis disponíveis                  |
| GET    | `/api/responsaveis/menor-carga` | Retorna o responsável com menos chamados em aberto |

## Funcionalidades Implementadas

- [x] CRUD completo de chamados (criar, listar, visualizar, editar, deletar)
- [x] Cadastro de responsáveis via seed (3 responsáveis pré-cadastrados)
- [x] Seleção manual ou automática de responsável na criação de chamados
- [x] Distribuição automática baseada em menor carga de chamados em aberto
- [x] Listagem com filtros por status e prioridade
- [x] Indicadores visuais de prioridade e status por cores

## Possíveis Melhorias Futuras

- Autenticação e perfis (funcionário vs. suporte)
- Testes automatizados (unitários e de integração)
- Ordenação e busca textual na listagem
- Histórico de alterações de status do chamado
- Notificações de novos chamados para o responsável

## Bibliotecas Externas Utilizadas

- **express**: framework web para a API
- **prisma / @prisma/client**: ORM e acesso ao banco SQLite
- **better-sqlite3**: driver SQLite usado pelo adapter do Prisma
- **cors**: liberação de requisições do frontend para a API
- **dotenv**: variáveis de ambiente
- **react-router-dom**: roteamento entre páginas
- **axios**: requisições HTTP ao backend
- **tailwindcss**: estilização da interface
