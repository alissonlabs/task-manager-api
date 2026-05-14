# 📝 Task Manager API

API REST completa para gerenciamento de tarefas, desenvolvida com Node.js.

## 🚀 Tecnologias

- **Node.js** + **Express** — servidor e rotas
- **Prisma ORM** — comunicação com banco de dados
- **PostgreSQL** — banco de dados relacional
- **JWT** — autenticação segura
- **Bcrypt** — criptografia de senhas

## ⚙️ Como rodar localmente

### Pré-requisitos
- Node.js 18+
- PostgreSQL

### Instalação

```bash
# Clone o repositório
git clone https://github.com/SEU_USUARIO/task-manager-api.git

# Entre na pasta
cd task-manager-api

# Instale as dependências
npm install

# Configure as variáveis de ambiente
cp .env.example .env
# Edite o .env com suas credenciais

# Rode as migrations
npx prisma migrate dev

# Inicie o servidor
npm run dev
```

## 📌 Endpoints

| Método | Rota | Descrição |
|--------|------|-----------|
| POST   | /auth/register | Cadastro de usuário |
| POST   | /auth/login | Login e geração de token |
| GET    | /tasks | Listar tarefas |
| POST   | /tasks | Criar tarefa |
| PUT    | /tasks/:id | Atualizar tarefa |
| DELETE | /tasks/:id | Deletar tarefa |

## 👨‍💻 Autor

Feito por Alisson Prado — [LinkedIn](https://linkedin.com/in/pradoalisson)