# Desafio RabbITech

Repositório organizado por etapa do processo seletivo da [rabbitech](https://www.rabbitechjr.com.br/).

## Tasks

- [Task 1](./task-1/): material da primeira etapa, já concluída.
- [Task 2](./task-2/): aplicação React 19 + Vite + TypeScript para cadastro e listagem de leads.

## Desenvolvimento da Task 2

No diretório `task-2/`, instale as dependências:

```bash
cd task-2
npm install
npm run dev
```

Em outro terminal, dentro de `task-2/`, inicie a API incluída no projeto:

```bash
npm run api
```

A API deve estar disponível em `http://localhost:3001`. O endereço pode ser alterado com
`VITE_API_BASE_URL`; veja o arquivo `.env.example` dentro de `task-2/`.

- Código fica dentro de `task-2/src/`.
- Dados e regras HTTP ficam em `task-2/src/services/`.
- Tipos compartilhados ficam em `task-2/src/types/`.
- Componentes visuais ficam em `task-2/src/components/`.
- Páginas e composição de telas ficam em `task-2/src/pages/`.

A API local está em `task-2/rabbitech-api/` e contém os arquivos JavaScript, JSON e CSV
fornecidos pela seleção. Ele se comunica com a API
por HTTP em `http://localhost:3001`.
