# API de Gerenciamento de Usuários (Node/Express/Prisma)

![Badge Node.js](https://img.shields.io/badge/Node.js-green?logo=nodedotjs)
![Badge Express](https://img.shields.io/badge/Express-lightgrey?logo=express)
![Badge Prisma](https://img.shields.io/badge/Prisma-blueviolet?logo=prisma)

## 📖 Descrição do Projeto

Este projeto é uma API REST simples para o gerenciamento de usuários. Ela permite criar, listar, atualizar e deletar usuários, utilizando uma stack moderna com Node.js, Express e o ORM Prisma.

O foco foi construir endpoints robustos, com tratamento de erros `try...catch` e o uso correto de `async/await` para operações de banco de dados.

## ⚙️ Tecnologias Principais

* **Node.js**: Ambiente de execução JavaScript no lado do servidor.
* **Express**: Framework para criar o servidor e gerenciar as rotas da API.
* **Prisma**: ORM (Object-Relational Mapping) de última geração para facilitar a comunicação com o banco de dados.
* **JavaScript**: Linguagem principal do projeto.

## 🚀 Como Executar

1.  **Instale as dependências:**

    ```bash
    npm init -y
    ```
2.  **Instale as dependências Express e Prisma:**
    ```bash
    npm install express @prisma/client
    ```

3.  **Gere o Cliente Prisma:**
    (Assumindo que seu `schema.prisma` já existe)
    ```bash
    npx prisma generate
    ```

4.  **Inicie o servidor:**
    (O nome do seu arquivo principal, ex: `serve.js`)
    ```bash
    node serve.js
    ```

5.  O servidor estará disponível em `http://localhost:3333`.

---

## 📋 Endpoints da API

Abaixo está a documentação de todos os endpoints disponíveis.

### 1. Listar todos os usuários
Lista todos os usuários cadastrados no banco de dados.

* **Endpoint:** `GET /user`
* **Resposta de Sucesso (200 OK):**
    ```json
    [
      {
        "id": 1,
        "email": "usuario1@exemplo.com",
        "nome": "Usuário Um"
      },
      {
        "id": 2,
        "email": "usuario2@exemplo.com",
        "nome": "Usuário Dois"
      }
    ]
    ```
* **Resposta de Erro (500 Internal Server Error):**
    ```json
    {
      "error": "Não foi possível listar os usuários."
    }
    ```

### 2. Criar um novo usuário
Adiciona um novo usuário ao banco de dados.

* **Endpoint:** `POST /user`
* **Corpo da Requisição (Body):**
    ```json
    {
      "email": "email.novo@exemplo.com",
      "nome": "Nome do Novo Usuário"
    }
    ```
* **Resposta de Sucesso (201 Created):**
    ```json
    {
      "id": 3,
      "email": "email.novo@exemplo.com",
      "nome": "Nome do Novo Usuário"
    }
    ```
* **Resposta de Erro (500 Internal Server Error):**
    ```json
    {
      "error": "Não foi possível criar o usuário."
    }
    ```

### 3. Atualizar um usuário
Atualiza o `nome` e/ou `email` de um usuário existente, identificado pelo `id`.

* **Endpoint:** `PUT /user/:id`
* **Parâmetro de URL:** `:id` (O ID do usuário a ser atualizado)
* **Corpo da Requisição (Body):**
    ```json
    {
      "email": "email.atualizado@exemplo.com",
      "nome": "Nome Atualizado"
    }
    ```
* **Resposta de Sucesso (201 Created):**
    *(Baseado no código original)*
    ```json
    {
      "id": 3,
      "email": "email.atualizado@exemplo.com",
      "nome": "Nome Atualizado"
    }
    ```
* **Resposta de Erro (500 Internal Server Error):**
    ```json
    {
      "error": "Não foi possível atualizar o usuário."
    }
    ```

### 4. Deletar um usuário
Remove um usuário do banco de dados, identificado pelo `id`.

* **Endpoint:** `DELETE /user/:id`
* **Parâmetro de URL:** `:id` (O ID do usuário a ser deletado)
* **Resposta de Sucesso (200 OK):**
    ```json
    {
      "Msg": "Usuário deletado com sucesso"
    }
    ```
* **Resposta de Erro (500 Internal Server Error):**
    ```json
    {
      "error": "Não foi possível deletar o usuário."
    }
    ```