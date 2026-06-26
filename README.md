# ATV 2 Backend - CRUD de Filmes

## Tecnologias

- Node.js
- Express
- TypeScript
- Prisma
- SQLite

## Requisitos

- Node.js instalado
- npm instalado

## Configuração

Instale as dependências:

```bash
npm install
```

Crie um arquivo `.env` na raiz do projeto e coloque:

```env
DATABASE_URL="file:./app.db"
```

Gere o Prisma Client:

```bash
npx prisma generate
```

## Como Rodar

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

A API ficará disponível em:

```txt
http://localhost:3001
```

## Rotas da API

### Listar todos os filmes

```http
GET /movies
```

### Buscar um filme

```http
GET /movies/:id
```

### Criar um filme

```http
POST /movies
```

Corpo da requisição:

```json
{
  "title": "Inception",
  "posterUrl": "https://link-da-imagem.com/poster.jpg",
  "rating": 8.8
}
```

### Atualizar um filme

```http
PUT /movies/:id
```

Corpo da requisição:

```json
{
  "title": "Inception",
  "posterUrl": "https://link-da-imagem.com/poster.jpg",
  "rating": 9
}
```

### Excluir um filme

```http
DELETE /movies/:id
```

## Prisma Studio

Para visualizar o banco de dados no navegador:

```bash
npx prisma studio
```

## Dupla

Thaís de Souza e Gustavo Raponi
