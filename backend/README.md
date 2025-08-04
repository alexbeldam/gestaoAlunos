<p align="center">
  <img src="https://img.icons8.com/plasticine/100/null/saving-book.png" width="120" alt="Logo do Projeto de Gestão de Alunos"/>
</p>

<h1 align="center"><strong>Sistema de Gestão de Alunos - Backend</strong></h1>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" />
  <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" />
  <img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" />
</p>

<p align="center">
  <a href="#-primeiros-passos">Primeiros Passos</a> •
  <a href="#-endpoints">Endpoints</a> •
  <a href="#-frontend">Frontend</a> •
  <a href="../README.md">Início</a>
</p>

<p align="center">
  <b>API para gestão de notas e frequência de alunos.</b>
</p>

---

<h2 id="-primeiros-passos">🚀 Primeiros Passos</h2>

Siga os passos abaixo para executar o projeto em seu ambiente local.

### **Pré-requisitos**

Antes de começar, você precisará ter as seguintes ferramentas instaladas em sua máquina:
* [Node.js](https://nodejs.org/en/)
* [Yarn](https://yarnpkg.com/) 
* [Git](https://git-scm.com/)
* Acesso a um cluster do [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) para o banco de dados.

### **Configuração**

Crie um arquivo `.env` na pasta backend com base no seguinte formato:

```env
PORT=8000
MONGO_USER=user
MONGO_PASS=pass
MONGO_SERVER=server
MONGO_DATABASE=db
MONGO_OPTIONS=options
```

### **Iniciando a aplicação**

```bash
cd backend
yarn install
yarn dev
```
---

<h2 id="-endpoints">📍 Endpoints da API</h2>

| Rota | Descrição | Exemplo de Body |
| :--- | :--- | :--- |
| <kbd>POST /students</kbd> | Cadastra um novo aluno. | `{ "name": "Ana Silva", "grades": [8, 9, 7, 10, 8], "attendance": 95 }` |
| <kbd>GET /students</kbd> | Retorna a lista de alunos. | N/A |
| <kbd>PUT /students/:id</kbd> | Atualiza um aluno específico. | `{ "name": "Ana de Souza", "attendance": 92 }` |
| <kbd>DELETE /students/:id</kbd> | Remove um aluno específico. | N/A |

---

<h2 id="-frontend">🖥️ Frontend</h2>

A interface do usuário foi desenvolvida para ser intuitiva. Todas as instruções de instalação, configuração de variáveis de ambiente e execução estão detalhadas no README do frontend.

👉 [Acessar o README do Frontend](../frontend/README.md)

---

<p align="center">
Feito com 🩵 para o processo seletivo da DTI Digital
</p>