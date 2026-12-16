
# Arquitectura da API — Caderneta Digital

## 1. Introdução

Este documento apresenta a arquitectura interna do backend da aplicação Caderneta Digital, descrevendo a organização dos ficheiros, as tecnologias utilizadas e a responsabilidade de cada componente.

O backend foi desenvolvido com Node.js e Express.js, seguindo uma organização por camadas para facilitar a manutenção, a reutilização de código e a evolução da aplicação.

## 2. Tecnologias utilizadas

| Tecnologia | Finalidade |
|---|---|
| Node.js | Ambiente de execução JavaScript no servidor. |
| Express.js | Criação e gestão das rotas HTTP. |
| PostgreSQL | Sistema de gestão de base de dados relacional. |
| pg | Comunicação entre Node.js e PostgreSQL. |
| bcrypt | Protecção das palavras-passe através de hashing. |
| jsonwebtoken | Geração e validação de tokens JWT. |
| dotenv | Gestão das variáveis de ambiente. |
| Helmet | Configuração de cabeçalhos HTTP de segurança. |
| CORS | Controlo de pedidos entre diferentes origens. |
| express-rate-limit | Limitação da frequência dos pedidos. |
| Jest | Execução dos testes automatizados. |
| Supertest | Testes dos endpoints HTTP. |

## 3. Organização do backend

A estrutura actual do backend é a seguinte:

```text
backend/
│
├── src/
│   ├── config/
│   │   └── database.js
│   │
│   ├── controllers/
│   │   └── auth.controller.js
│   │
│   ├── middlewares/
│   │   ├── auth.middleware.js
│   │   ├── authorize-role.middleware.js
│   │   └── validate-login.middleware.js
│   │
│   ├── repositories/
│   │   └── user.repository.js
│   │
│   ├── routes/
│   │   └── auth.routes.js
│   │
│   ├── services/
│   │   └── auth.service.js
│   │
│   ├── app.js
│   └── server.js
│
├── tests/
│   ├── auth.test.js
│   └── middleware.test.js
│
├── .env
├── .env.example
└── package.json
```

## 4. Organização por camadas

### 4.1. Configuração (config)

Contém as configurações necessárias para o funcionamento dos serviços externos.

- `database.js`: configura a ligação à base de dados PostgreSQL através do módulo `pg`.

### 4.2. Rotas (routes)

Define os endpoints disponíveis e encaminha os pedidos para os respectivos controllers.

- `auth.routes.js`: define a rota de autenticação `/login`.

### 4.3. Controllers (controllers)

Recebem os pedidos HTTP, comunicam com os serviços e devolvem as respostas ao cliente.

- `auth.controller.js`: trata os pedidos de login e devolve as respostas correspondentes.

### 4.4. Services (services)

Contém a lógica de negócio da aplicação.

- `auth.service.js`: verifica as credenciais do utilizador, valida o estado da conta e gera o token JWT.

### 4.5. Repositories (repositories)

Responsável pelo acesso e consulta dos dados na base de dados.

- `user.repository.js`: procura um utilizador pelo email na tabela `utilizadores`.

### 4.6. Middlewares (middlewares)

Contém funções executadas durante o processamento dos pedidos.

- `validate-login.middleware.js`: valida os dados enviados no login.
- `auth.middleware.js`: verifica a validade do token JWT.
- `authorize-role.middleware.js`: verifica se o perfil do utilizador tem autorização para aceder a determinado recurso.

## 5. Fluxo de autenticação

O processo de autenticação segue a seguinte sequência:

1. O utilizador introduz o email e a palavra-passe no frontend.
2. O frontend envia um pedido POST para `/api/auth/login`.
3. A rota encaminha o pedido para o middleware de validação.
4. O middleware verifica os dados recebidos.
5. O controller recebe o pedido e chama o serviço de autenticação.
6. O serviço solicita ao repository a pesquisa do utilizador na base de dados.
7. O repository consulta a tabela `utilizadores`.
8. O serviço verifica a palavra-passe através do bcrypt e confirma se a conta está activa.
9. Caso as credenciais sejam válidas, é gerado um token JWT.
10. O servidor devolve o token e os dados básicos do utilizador ao frontend.

Se as credenciais forem inválidas, o servidor devolve uma resposta HTTP 401.

## 6. Fluxo de autorização

Para os recursos que exigem autenticação:

1. O frontend envia o token JWT no cabeçalho `Authorization`.
2. O middleware de autenticação verifica o token.
3. Se o token for válido, os dados do utilizador são disponibilizados em `req.user`.
4. Quando necessário, o middleware de autorização verifica o perfil.
5. Se o perfil estiver autorizado, o pedido prossegue.
6. Caso contrário, o servidor devolve HTTP 403.

## 7. Base de dados

A aplicação utiliza PostgreSQL como sistema de gestão de base de dados.

A autenticação depende da tabela `utilizadores`, que contém os dados necessários para identificar e autenticar os utilizadores.

Os principais campos utilizados pela API são:

| Campo | Descrição |
|---|---|
| `id` | Identificador único do utilizador. |
| `nome` | Nome do utilizador. |
| `email` | Email utilizado para autenticação. |
| `password_hash` | Palavra-passe armazenada sob a forma de hash. |
| `perfil` | Perfil de acesso do utilizador. |
| `ativo` | Indica se a conta está activa. |
| `created_at` | Data de criação do registo. |

Os perfis previstos são:

- `COORDENADOR_TURNO`
- `DIRETOR_TURMA`

A definição completa das tabelas e dos relacionamentos da aplicação é responsabilidade da modelação da base de dados do projecto.

## 8. Segurança

A arquitectura adopta as seguintes medidas:

- As palavras-passe não são armazenadas em texto simples.
- As credenciais são verificadas através de bcrypt.
- Os tokens são assinados com uma chave secreta definida em variável de ambiente.
- Os tokens têm validade limitada a uma hora.
- Os recursos protegidos podem exigir autenticação e autorização.
- Os dados sensíveis são mantidos em ficheiros de ambiente que não devem ser enviados para o repositório.
- Os pedidos são sujeitos a limitação de frequência.

## 9. Variáveis de ambiente

O backend utiliza variáveis de ambiente para gerir configurações:

| Variável | Finalidade |
|---|---|
| `PORT` | Porta em que o servidor será executado. |
| `DATABASE_URL` | Endereço de ligação à base de dados PostgreSQL. |
| `JWT_SECRET` | Chave secreta utilizada para assinar os tokens JWT. |
| `DB_SSL` | Define se a ligação PostgreSQL utiliza SSL. |

Os valores reais devem ser definidos no ficheiro `.env`, que não deve ser versionado.

## 10. Testes

O backend utiliza Jest e Supertest para os testes automatizados.

Os testes actualmente existentes verificam:

- Autenticação com credenciais válidas.
- Tentativa de login com utilizador inexistente.
- Tentativa de login com palavra-passe incorrecta.
- Bloqueio de contas inactivas.
- Acesso com token válido.
- Rejeição de tokens ausentes, inválidos ou expirados.
- Autorização e restrição de acesso com base no perfil.

Os testes de autenticação utilizam mocks do repository, pelo que não dependem de uma ligação real à base de dados.

## 11. Estado actual da arquitectura

A estrutura inicial da API e o módulo de autenticação encontram-se implementados.
