# Figurinhas Copa 2026 - Loja Virtual (v1.0)

Este é um aplicativo de loja virtual para venda de álbuns e figurinhas da Copa do Mundo 2026.
Versão 1.0: Lançamento inicial com design Brutalist, Carrinho, e Autenticação.

## Tecnologias Utilizadas

- **Frontend:** React, Vite, Tailwind CSS, Motion (framer-motion), Zustand (gerenciamento de estado).
- **Backend:** Node.js, Express.
- **Banco de Dados:** SQLite (via `better-sqlite3`).
- **Autenticação:** JWT (JSON Web Tokens), bcryptjs.

## Pré-requisitos

- [Node.js](https://nodejs.org/) (versão 18 ou superior recomendada).

## Como Rodar o Projeto Localmente

### 1. Clonar ou Baixar o Código

Se você baixou o arquivo ZIP, extraia-o em uma pasta. Se estiver usando git:

```bash
git clone <url-do-repositorio>
cd nome-da-pasta
```

### 2. Instalar Dependências

Abra o terminal na pasta do projeto e execute:

```bash
npm install
```

### 3. Configurar Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto (baseado no `.env.example`). Você pode copiar o exemplo:

```bash
cp .env.example .env
```

Edite o arquivo `.env` e adicione suas chaves se necessário (para este projeto rodar localmente com funcionalidades básicas, as configurações padrão no código ou vazias podem funcionar, mas para login com Google real você precisará das credenciais).

Exemplo básico de `.env`:

```env
# Opcional para dev local, mas recomendado para produção
JWT_SECRET="sua-chave-secreta-super-segura"

# Necessário apenas se for usar Login com Google real
GOOGLE_CLIENT_ID="seu-google-client-id"
GOOGLE_CLIENT_SECRET="seu-google-client-secret"
APP_URL="http://localhost:3000"
```

### 4. Rodar em Modo de Desenvolvimento

Para iniciar o servidor de desenvolvimento (frontend + backend integrados):

```bash
npm run dev
```

O aplicativo estará disponível em `http://localhost:3000`.

### 5. Rodar em Modo de Produção

Para simular o ambiente de produção:

1. Gere o build do frontend:
   ```bash
   npm run build
   ```

2. Inicie o servidor:
   ```bash
   npm start
   ```
   *(Nota: Certifique-se de que o script "start" no package.json esteja configurado para `node server.ts` ou use `npx tsx server.ts` se estiver rodando diretamente os arquivos TS)*.

## Estrutura do Projeto

- `/src`: Código fonte do frontend.
- `/server.ts`: Ponto de entrada do servidor Express.
- `/data`: Onde o arquivo do banco de dados SQLite (`app.db`) será criado automaticamente.

## Funcionalidades

- Catálogo de produtos (Álbuns, Figurinhas, Kits).
- Carrinho de compras.
- Autenticação de usuários (Login/Registro).
- Design estilo "Brutalist" moderno.
