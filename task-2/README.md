# Task 2 — Leads

Aplicação para o cadastro e a listagem de leads.

## Organização do código

- `src/components/`: componentes visuais.
- `src/hooks/`: estado e comportamento da interface.
- `src/pages/`: composição das páginas da aplicação.
- `src/services/`: cliente HTTP e integração com a `rabbitech-api`.
- `src/types/`: modelos TypeScript compartilhados.
- `src/styles/`: estilos globais e estilos compartilhados.

## Comandos

```bash
npm install
npm run dev
npm run build
npm run preview
```

## API

A API da seleção é externa a este repositório e deve ser iniciada separadamente com
`node src/server.js` (ou `npm start`). Por padrão, o frontend usará
`http://localhost:3001`; para mudar o endereço, copie `.env.example` para `.env.local` e
altere `VITE_API_BASE_URL`.

## DECISÕES


### configurações de ambiente
- foi adicionado um arquivo de variáveis de ambiente (.env / .env.example) para armazenar a configuração que define o endereço base da API local. No vite, variáveis com o prefixo VITE_ são expostas ao código do frontend, permitindo alterar a URL do servidor sem modificar o código fonte.

- foi adicionado um index.html. Por ser uma aplicação react de página única, ele contém apenas a marcação básica da página e uma `<div id="root">` onde toda a interface será renderizada pelo main.tsx

- package.json exige Node.js na versão 20.19.0 ou superior, declara o React 19 como dependência principal e configura o Vite e o TypeScript como ferramentas de desenvolvimento. Também define os comandos executáveis via npm run: dev para subir o servidor local, build para verificar tipos e gerar os arquivos finais e preview para testar a versão compilada.

- tsconfig.json é o arquivo raiz de configuração do TypeScript.

- tsconfig.app.json define as regras de tipagem e compilação do TypeScript exclusivas para o código-fonte do frontend dentro da pasta src/.

- tsconfig.node.json define as regras do TypeScript voltadas apenas para arquivos executados em ambiente Node.js durante o desenvolvimento, aplicando-se exclusivamente ao arquivo vite.config.ts.