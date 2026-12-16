
# Documentação da API — Caderneta Digital

## 1. Introdução

Este documento descreve os endpoints disponibilizados pela API da aplicação Caderneta Digital.

A API é responsável por processar os pedidos do frontend, realizar a autenticação dos utilizadores e permitir, futuramente, o acesso aos diferentes recursos da aplicação.

## 2. Tecnologias utilizadas

- Node.js
- Express.js
- PostgreSQL
- JSON Web Token (JWT)
- bcrypt

## 3. Configuração geral

**URL base (desenvolvimento):**

```text
http://localhost:4000
```

**Formato dos dados:** JSON

**Cabeçalho para pedidos JSON:**

```http
Content-Type: application/json
```

## 4. Endpoints

### 4.1. Verificar estado da API

Verifica se o servidor da API está operacional.

- **Método:** GET
- **Endpoint:** `/api/health`
- **Autenticação:** Não necessária.

**Resposta de sucesso — 200 OK**

```json
{
  "status": "success",
  "message": "API da Caderneta Digital está operacional."
}
```

### 4.2. Autenticar utilizador (Login)

Permite que um utilizador autenticado aceda à aplicação através do seu email e palavra-passe.

- **Método:** POST
- **Endpoint:** `/api/auth/login`
- **Autenticação:** Não necessária.

**Corpo do pedido:**

```json
{
  "email": "utilizador@exemplo.com",
  "password": "palavra-passe"
}
```

**Resposta de sucesso — 200 OK**

```json
{
  "status": "success",
  "message": "Autenticação realizada com sucesso.",
  "data": {
    "token": "JWT_TOKEN",
    "user": {
      "id": "uuid-do-utilizador",
      "nome": "João Silva",
      "email": "utilizador@exemplo.com",
      "perfil": "COORDENADOR_TURNO"
    }
  }
}
```

O token JWT deve ser guardado pelo frontend e enviado nos pedidos que exigem autenticação.

## 5. Perfis de utilizador

A aplicação prevê dois perfis de acesso:

| Perfil | Descrição |
|---|---|
| `COORDENADOR_TURNO` | Utilizador responsável pela coordenação e gestão das actividades previstas para o seu perfil. |
| `DIRETOR_TURMA` | Utilizador responsável pelas operações atribuídas ao diretor de turma, incluindo a actualização das medidas aplicadas aos alunos. |

A autorização dos pedidos protegidos será feita com base no perfil do utilizador.

## 6. Autenticação dos pedidos

Os endpoints protegidos deverão receber o token JWT no cabeçalho `Authorization`.

**Exemplo:**

```http
Authorization: Bearer JWT_TOKEN
```

O servidor verifica a validade do token antes de permitir o acesso ao recurso solicitado.

## 7. Respostas de erro

| Código HTTP | Significado | Situação |
|---|---|---|
| 400 | Bad Request | Dados obrigatórios em falta ou email inválido. |
| 401 | Unauthorized | Credenciais inválidas ou token ausente, inválido ou expirado. |
| 403 | Forbidden | Utilizador autenticado sem permissão para aceder ao recurso. |
| 500 | Internal Server Error | Erro interno do servidor ou falha no acesso à base de dados. |

**Exemplo de erro — 400**

```json
{
  "status": "error",
  "message": "O email fornecido é inválido."
}
```

**Exemplo de erro — 401**

```json
{
  "status": "error",
  "message": "Credenciais inválidas."
}
```

## 8. Segurança

A API implementa as seguintes medidas:

- Hash das palavras-passe com bcrypt.
- Autenticação baseada em JWT.
- Validação dos dados recebidos no login.
- Verificação do estado activo da conta.
- Middleware para verificar a autenticação.
- Middleware para controlar o acesso por perfil.
- Limitação do número de pedidos.
- Utilização de variáveis de ambiente para configurações sensíveis.

O token JWT tem uma validade de uma hora.

## 9. Estado de implementação

| Funcionalidade | Estado |
|---|---|
| Verificação do estado da API | Implementada |
| Endpoint de login | Implementado |
| Validação dos dados de login | Implementada |
| Verificação das credenciais | Implementada |
| Geração de token JWT | Implementada |
| Middleware de autenticação | Implementado |
| Middleware de autorização por perfil | Implementado |
| Testes automatizados de autenticação | Implementados |
| Integração com PostgreSQL real | Pendente |
| Endpoints dos restantes módulos | Por desenvolver |

## 10. Observação

A documentação será actualizada à medida que novos endpoints e funcionalidades forem desenvolvidos.