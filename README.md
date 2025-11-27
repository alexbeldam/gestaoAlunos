<p align="center">
  <img src="https://img.icons8.com/plasticine/100/null/saving-book.png" width="120" alt="Logo do Projeto de Gestão de Alunos"/>
</p>

<h1 align="center"><strong>Sistema de Gestão de Alunos</strong></h1>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" />
  <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" />
  <img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" />
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/Styled--Components-DB7093?style=for-the-badge&logo=styled-components&logoColor=white" />
</p>

<p align="center">
  <a href="#-sobre">Sobre</a> •
  <a href="#-primeiros-passos">Primeiros Passos</a> •
  <a href="#-decisões-do-projeto">Decisões</a> •
  <a href="#-premissas">Premissas</a> •
  <a href="#-frontend">Frontend</a> •
  <a href="#-backend">Backend</a>
</p>

<p align="center">
  <b>Solução completa para gestão de notas e frequência de alunos.</b>
</p>

---

<h2 id="-sobre">📌 Sobre</h2>

Este projeto é um sistema de gestão acadêmica desenvolvido para o professor Carlos. A aplicação permite que ele organize e monitore o desempenho de seus alunos de forma eficiente, gerenciando notas em cinco disciplinas distintas e registrando a frequência de cada um.

Além disso, a plataforma destaca automaticamente alunos com **média de notas acima da média da turma** e com **frequência inferior a 75%**.

---

<h2 id="-primeiros-passos">🚀 Primeiros Passos</h2>

Siga os passos abaixo para executar o projeto em seu ambiente local.

### **Pré-requisitos**

Antes de começar, você precisará ter as seguintes ferramentas instaladas em sua máquina:
* [Node.js](https://nodejs.org/en/)
* [Yarn](https://yarnpkg.com/) 
* [Git](https://git-scm.com/)
* Acesso a um cluster do [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) para o banco de dados.

### **Clonando o Repositório**

```bash
git clone https://github.com/alexbeldam/academic-manager.git
cd academic-manager
```

### **Configuração e Execução**

As instruções detalhadas para configurar e executar o **Backend** e o **Frontend** estão em seus respectivos diretórios. É crucial que o **backend esteja em execução** para que o frontend possa se comunicar com a API.

Consulte os READMEs específicos para continuar:

- [Guia do Frontend](frontend/README.md)

- [Guia do Backend](backend/README.md)

---

<h2 id="-decisões-do-projeto">🛠️ Decisões do Projeto</h2>

Para a construção desta aplicação, foram escolhidas as seguintes tecnologias:

- **Backend**: Desenvolvido com **Node.js** e o framework **Express.js**, garantindo uma API RESTful robusta e escalável. O **MongoDB** foi escolhido como banco de dados NoSQL pela sua flexibilidade e facilidade de uso com JavaScript.

- **Frontend**: Construído com **React** e inicializado com **Vite** para uma experiência de desenvolvimento rápida e moderna. O **Axios** é utilizado para as requisições à API, e a estilização é feita com **Styled-Components**, permitindo a criação de componentes com escopo de estilo próprio.

---

<h2 id="-premissas">📝 Premissas Assumidas</h2>

Para delimitar o escopo do projeto, foram feitas as seguintes suposições:

- Cada aluno possui um nome único no sistema.

- As notas são valores numéricos (reais) no intervalo de 0 a 10.

- A frequência é um valor percentual numérico (real) de 0 a 100.

- O sistema sempre trabalha com o conjunto completo das cinco notas para cada aluno ao realizar os cálculos.

---

<h2 id="-frontend">🖥️ Frontend</h2>

A interface do usuário foi desenvolvida para ser intuitiva. Todas as instruções de instalação, configuração de variáveis de ambiente e execução estão detalhadas no README do frontend.

👉 [Acessar o README do Frontend](frontend/README.md)

---

<h2 id="-backend">🔌 Backend</h2>

A API RESTful serve como a espinha dorsal do sistema, gerenciando toda a lógica de negócio e a comunicação com o banco de dados. As instruções para configurar o ambiente, conectar-se ao MongoDB e iniciar o servidor estão no README do backend.

👉 [Acessar o README do Backend](backend/README.md)

---

<p align="center">
Feito com 🩵 para o processo seletivo da DTI Digital
</p>