# Products Manager API

API para gestão de **produtos** e **pedidos**, com autenticação JWT, persistência em PostgreSQL e organização arquitetural baseada em **Clean Architecture + Monólito Modular**.

O objetivo do projeto é manter **baixo acoplamento**, **alta testabilidade** e **facilidade de evolução**, permitindo crescimento incremental ou futura extração para microserviços com baixo custo de refatoração.


#  Visão Arquitetural

## Estilo Arquitetural — Monólito Modular por Domínio

O sistema foi projetado como **monólito modular**, organizado por **contextos de domínio**:

- `products`
- `orders`
- `auth`
- `shared`

### Por que monólito modular?

- reduz complexidade operacional inicial
- mantém deploy simples
- facilita debugging
- melhora observabilidade
- evita custo prematuro de microserviços
- permite evolução incremental

Cada módulo é **autossuficiente**, contendo:

- entidades
- contratos
- casos de uso
- controllers
- repositórios

Isso permite futura extração de módulos para microserviços com baixo impacto.


# Clean Architecture Aplicada

O projeto segue separação de responsabilidades inspirada em **Clean Architecture**:

domain → application → infrastructure

##  Domain Layer

Contém:

- entidades
- value objects
- regras de negócio
- contratos de repositório

**Não depende de:**

- NestJS
- Prisma
- HTTP
- banco de dados
- frameworks

**Motivação:**
> Regras de negócio devem ser independentes de tecnologia.


##  Application Layer (Use Cases)

Contém:

- casos de uso
- orquestração de regras
- validações de fluxo
- DTOs de entrada/saída

Responsabilidades:

- coordena entidades
- usa contratos de repositório
- implementa regras de aplicação

**Não conhece:**

- HTTP
- controllers
- Prisma

**Motivação:**
> Use case representa uma ação do sistema — não um endpoint.


##  Infrastructure Layer

Contém:

- controllers HTTP
- implementações Prisma
- módulos NestJS
- guards
- interceptors
- providers
- config de ambiente

Responsabilidade:

> Adaptar o mundo externo para o domínio.


#  Padrão Use Case

Cada operação relevante é implementada como um **UseCase** dedicado.

Exemplos:

- `CreateProductUseCase`
- `CreateOrderUseCase`
- `ListOrdersUseCase`

Fluxo:

Controller → UseCase → Repository Contract → Implementation

## Benefícios

- evita lógica em controllers
- facilita testes unitários
- melhora organização
- permite reutilização
- reduz acoplamento


#  Injeção de Dependência por Contrato (Tokens)

UseCases dependem de **interfaces**, não de implementações concretas.

Exemplo:

- PRODUCT_REPOSITORY
- ORDER_REPOSITORY

Registrados via provider token no NestJS o que faz com nós possamos trocar de repository usado com uma alteração rápida e simples de uma dependencia indo entre um bd em memoria, relacional ou não relacional do jeito que for melhor.

## Benefícios

- baixo acoplamento
- troca fácil de implementação
- repositórios in-memory para testes
- mocking simples
- independência de ORM

#  Persistência — PostgreSQL + Prisma

## Banco Relacional

Escolhido devido a:

- relacionamentos fortes
- integridade referencial
- consistência transacional
- modelagem clara de pedidos e itens

## Prisma ORM

Escolhido por:

- tipagem forte
- migrations versionadas
- client typesafe
- alta produtividade
- boa integração com NestJS


# Segurança — JWT + Guard

Autenticação baseada em:

- JWT
- AuthGuard

Guard é responsável por:

- validar token
- autorizar acesso
- proteger rotas

## Por que Guard e não Middleware?

Guard entende metadata de rota e contexto de execução.

Segurança é responsabilidade do Guard.


# Logging — Interceptor Global

Logging implementado com interceptor global usando APP_INTERCEPTOR.

## Por que Interceptor?

Logging é cross-cutting concern:

- não é regra de negócio
- não é responsabilidade de controller
- não é responsabilidade de guard

Interceptor permite:

- capturar request
- capturar response
- medir tempo de execução
- registrar status code
- logar erros

## Por que não no Guard?

Guard deve cuidar apenas de autorização.

# Adapter HTTP — Fastify

NestJS configurado com:

@nestjs/platform-fastify

Motivos:

- maior performance
- menor overhead
- melhor throughput
- arquitetura baseada em plugins
- melhor sob carga



# Testabilidade

Arquitetura favorece testes:

- UseCases testáveis isoladamente
- domínio independente
- repositórios in-memory
- mocks por token

Testes não precisam de:

- banco
- NestJS
- HTTP

# Estrutura de Pastas

src/
  products/
    domain/
    application/
    infrastructure/

  orders/
    domain/
    application/
    infrastructure/

  auth/
    infrastructure/

  shared/
    infrastructure/
      database/
      env-config/
      interceptors/

# Pipeline de Requisição

  Middleware
  ↓
  Guard (Auth)
  ↓
  Interceptor (Logging start)
  ↓
  Controller
  ↓
  UseCase
  ↓
  Repository
  ↓
  Interceptor (Logging end)

# Configuração de Ambiente

Uso de:

- @nestjs/config
- dotenv-cli

Permite:

- múltiplos ambientes
- config tipada
- separação dev/test/prod

---

# Qualidade de Código

Ferramentas:

- ESLint
- Prettier
- Jest
- ts-jest
- supertest

Objetivos:

- padronização
- segurança de tipos
- detecção precoce de erros

---

# Escalabilidade Futura

A arquitetura permite:

- extração de módulos para microserviços
- troca de ORM
- troca de banco
- troca de adapter HTTP
- adição de filas/eventos

Sem impacto no domínio e nos casos de uso.

# Execução

## Variáveis de ambiente

Use `.env.development` para execução local e `.env.test` para testes.

Exemplo (base):

```env
APP_PORT=3000
NODE_ENV=development
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/projectdb?schema=public&sslmode=disable
JWT_SECRET=jwt_secret_key
JWT_EXPIRES_IN=864000
```

## Como executar (sem Docker)

### Pré-requisitos
- Node.js 20+
- npm
- PostgreSQL local em execução

### Passo a passo

1. Instale dependências:

```bash
npm install
```

2. Configure o ambiente:

```bash
cp .env.example .env.development
```

> Ajuste `DATABASE_URL` para apontar para seu PostgreSQL local.

3. Gere o cliente Prisma:

```bash
npx prisma generate --schema ./src/shared/infrastructure/database/prisma/schema.prisma
```

4. Aplique as migrations:

```bash
npx prisma migrate deploy --schema ./src/shared/infrastructure/database/prisma/schema.prisma
```

5. Suba a API em modo desenvolvimento:

```bash
npm run start:dev
```

6. A API ficará disponível em:

```text
http://localhost:3000
```

## Como executar (com Docker)

### Pré-requisitos
- Docker
- Docker Compose

### Passo a passo

1. Suba os containers de banco e aplicação:

```bash
docker compose up --build -d
```

2. Aplique as migrations dentro do container da aplicação:

```bash
docker compose exec app npx prisma migrate deploy --schema ./src/shared/infrastructure/database/prisma/schema.prisma
```

3. Verifique logs da aplicação (opcional):

```bash
docker compose logs -f app
```

4. A API ficará disponível em:

```text
http://localhost:3000
```

### Parar ambiente Docker

```bash
docker compose down
```

Para remover volumes (incluindo dados do banco):

```bash
docker compose down -v
```

## Fluxo de autenticação

1. Gere token no endpoint:

```http
POST /auth/sign
```

2. Use o token no header:

```http
Authorization: Bearer <accessToken>
```

3. Endpoints de `products` e `orders` exigem autenticação.

## Scripts úteis

```bash
npm run build
npm run start:dev
npm run test
npm run test:cov
npm run lint
```

## Próximos passos arquiteturais que eu faria caso fosse escalar essa aplicação

- Adicionar versionamento de API (`/v1`).
- Introduzir documentação OpenAPI/Swagger.
- Criar estratégia de refresh token e rotação de segredo.


# Setup rápido

- npm install

- cp .env.example .env.development

- npx dotenv-cli -e .env.development -- npx prisma generate --schema ./src/shared/infrastructure/database/prisma/schema.prisma

- npx dotenv-cli -e .env.development -- npx prisma migrate --schema ./src/shared/infrastructure/database/prisma/schema.prisma

- npm run start:dev
