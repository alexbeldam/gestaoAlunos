<p align="center">
  <img src="https://img.icons8.com/plasticine/100/null/saving-book.png" width="120" alt="Logo do Projeto de Gestão de Alunos"/>
</p>

<h1 align="center"><strong>Sistema de Gestão de Alunos - Frontend</strong></h1>

<p align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/Styled--Components-DB7093?style=for-the-badge&logo=styled-components&logoColor=white" />
</p>

<p align="center">
  <a href="#-primeiros-passos">Primeiros Passos</a> •
  <a href="#-rotas">Rotas</a> •
  <a href="#-backend">Backend</a> •
  <a href="../README.md">Início</a>
</p>

<p align="center">
  <b>Frontend para gestão de notas e frequência de alunos.</b>
</p>

---

<h2 id="-primeiros-passos">🚀 Primeiros Passos</h2>

Siga os passos abaixo para executar o projeto em seu ambiente local.

### **Pré-requisitos**

Antes de começar, você precisará ter as seguintes ferramentas instaladas em sua máquina:
* [Node.js](https://nodejs.org/en/)
* [Yarn](https://yarnpkg.com/) 
* [Git](https://git-scm.com/)

### **Configuração**

Crie um arquivo `.env` na pasta frontend com base no seguinte formato:

```env
VITE_BACKEND_URL=http://localhost:8000
```

### **Iniciando a aplicação**

```bash
cd frontend
yarn install
yarn dev
```
---

<h2 id="-rotas">📍 Rotas da aplicação</h2>

| Rota | Descrição | Exemplo |
| :--- | :--- | :--- |
| <kbd>/</kbd> | Página para cadastrar um aluno. | <img src="../.github/cadastro.png" alt="Tela de cadastro de aluno" width="400"/> |
| <kbd>/class</kbd> | Página que mostra todos os alunos e detalhes. | <img src="../.github/turma.png" alt="Tela de listagem de alunos" width="400"/> |

---

<h2 id="-backend">🔌 Backend</h2>

A API RESTful serve como a espinha dorsal do sistema, gerenciando toda a lógica de negócio e a comunicação com o banco de dados. As instruções para configurar o ambiente, conectar-se ao MongoDB e iniciar o servidor estão no README do backend.

👉 [Acessar o README do Backend](../backend/README.md)

---

<p align="center">
Feito com 🩵 para o processo seletivo da DTI Digital
</p>