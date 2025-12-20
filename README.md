# Delivery API

API para gerenciamento de entregas — projeto em TypeScript usando Express e Prisma.

## Visão geral

Este projeto fornece endpoints para: autenticação de usuários, gerenciamento de entregas e registros de entrega (logs). Foi desenvolvido com foco em simplicidade e aprendizado.

Stack principal:
- Node.js + TypeScript
- Express
- Prisma ORM (Postgres)
- bcrypt, jsonwebtoken

## Pré-requisitos

- Docker (opcional, recomendado para o Postgres)
- Node.js (recomendado v18+)
- npm

## Configuração rápida

1. Subir o banco Postgres via Docker Compose (mapeado na porta `5433`):

```bash
docker-compose up -d
```

2. Instalar dependências:

```bash
npm install
```

3. Gerar client do Prisma e aplicar migrações (se necessário):

```bash
npx prisma generate
npx prisma migrate dev --name init
```

4. Rodar a aplicação em modo de desenvolvimento:

```bash
npm run start
```

O comando acima usa `tsx --watch src/server.ts` (ver `package.json`).

## Variáveis de ambiente

Crie um arquivo `.env` na raiz (não incluído no repositório) e configure ao menos:

- `DATABASE_URL` — string de conexão com o Postgres (ex: `postgresql://postgres:postgres@localhost:5433/delivery?schema=public`)
- `JWT_SECRET` — chave secreta para gerar tokens JWT
- `JWT_EXPIRES_IN` — tempo de expiração do token (ex: `1d`)

Observação: `docker-compose.yml` já cria um container Postgres com usuário/senha `postgres` e DB `delivery`.

## Rotas principais

- `POST /sessions` — autenticação / login
- `POST /users` — criar usuário
- `GET /deliveries` — listar entregas (autenticado/roles)
- `POST /deliveries` — criar entrega
- `POST /delivery-logs` — registrar log de entrega

As rotas estão em `src/routes` e os controllers em `src/controllers`.

## Middlewares importantes

- `auth-middleware.ts` — valida tokens JWT
- `allow-roles.ts` — valida permissões por role
- `error-handler.ts` — tratamento centralizado de erros

## Banco de dados

O schema do Prisma está em `prisma/schema.prisma`. Use os comandos do Prisma para gerar o client e aplicar migrações.

Comandos úteis:

```bash
npx prisma studio        # abre a UI do banco
npx prisma migrate status
```

## Estrutura de arquivos (resumo)

- `src/server.ts` — ponto de entrada
- `src/routes` — definição de rotas
- `src/controllers` — lógica dos endpoints
- `src/middlewares` — middlewares do Express
- `prisma/` — schema e migrações

## Executando com Docker (opcional)

1. Suba o Postgres:

```bash
docker-compose up -d
```

2. Siga os passos de instalação acima (instalar deps, gerar Prisma, migrar) e então rode a API localmente.

## Testes

Este projeto não contém testes automatizados por padrão. Recomenda-se adicionar testes unitários/integrados conforme evolução.

## Contribuições

Pull requests e issues são bem-vindos. Siga as boas práticas de commits e mantenha o código legível.

## Autor

Lucas Vinicius
