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
npm run api
npm run build
npm run preview
```

## API

A API está incluída em `rabbitech-api/`, com os arquivos JavaScript, JSON e CSV fornecidos
para a seleção. Para iniciar tudo, use dois terminais dentro de `task-2/`:

Terminal 1:

```bash
npm run api
```

Terminal 2:

```bash
npm run dev
```

O frontend usa `http://localhost:3001` por padrão. Para mudar o endereço, copie
`.env.example` para `.env.local` e altere `VITE_API_BASE_URL`.

## Requisitos atendidos

- Listagem via HTTP real em `GET /leads`, com 10 itens por página.
- Filtro de status aplicado no servidor e retorno automático à primeira página.
- Cadastro via `POST /leads`, preservando os valores do formulário quando a API falha.
- Validação de campos obrigatórios e formato de e-mail antes do envio.
- Estados de carregamento, erro e tentativa novamente.
- Cancelamento e identificação das requisições para evitar que respostas antigas sobrescrevam o filtro atual.
- Mensagens de erro devolvidas pela API exibidas diretamente ao usuário.

## DECISÕES

### Arquitetura e organização

- A aplicação foi desenvolvida com React e TypeScript, utilizando Vite como ferramenta de desenvolvimento, compilação e servidor local.
- O código foi dividido por responsabilidade: componentes visuais em `src/components/`, lógica de estado em `src/hooks/`, páginas em `src/pages/`, integração HTTP em `src/services/`, tipos compartilhados em `src/types/` e estilos em `src/styles/`.
- O `index.html` foi mantido como ponto de entrada da aplicação de página única, contendo a estrutura mínima e a `<div id="root">` utilizada pelo React.
- A API foi mantida como um servidor Node separado do frontend. A comunicação ocorre por HTTP, respeitando o contrato disponibilizado para a aplicação.

### Configuração e dependências

- Foi criado o `.env.example` para documentar a variável `VITE_API_BASE_URL`, permitindo alterar o endereço da API sem modificar o código-fonte.
- O `package.json` exige Node.js 20.19.0 ou superior, declara React como dependência de execução e Vite, TypeScript e os tipos do React como dependências de desenvolvimento.
- Foram definidos scripts separados para iniciar o frontend, iniciar a API, gerar a versão de produção e executar uma prévia do build.
- O `package-lock.json` foi mantido para registrar versões exatas das dependências e permitir instalações reproduzíveis.
- O `tsconfig.json` foi utilizado como configuração raiz, enquanto `tsconfig.app.json` e `tsconfig.node.json` separam as configurações do código do frontend e do arquivo de configuração do Vite.

### Integração com a API

- A listagem utiliza `GET /leads` e o cadastro utiliza `POST /leads`, sem importar diretamente os arquivos internos da API para o frontend.
- A paginação e o filtro por status são processados pela API, e a interface retorna à primeira página sempre que o filtro é alterado.
- O endereço da API possui um valor padrão local e pode ser substituído pela variável de ambiente `VITE_API_BASE_URL`.
- As respostas de sucesso e erro são interpretadas conforme os envelopes definidos no contrato da API.

### Estado, requisições e validações

- O estado da listagem foi concentrado no hook `useLeads`, mantendo a página responsável apenas pela composição da interface.
- As requisições anteriores são canceladas quando o filtro ou a página muda. Também é utilizado um identificador de requisição para impedir que respostas antigas alterem o estado atual.
- O formulário realiza validações básicas no cliente antes do envio e também apresenta as mensagens de erro devolvidas pela API.
- Os valores preenchidos são preservados quando o cadastro falha, permitindo a correção sem redigitar as informações.
- Foram incluídos estados de carregamento, erro, sucesso e uma ação para tentar novamente a requisição.

### Interface e acessibilidade

- A tabela exibe os dados paginados, mantém as informações secundárias de contato e apresenta uma mensagem quando não há resultados.
- As datas são formatadas para o padrão brasileiro no momento da exibição.
- Os status são apresentados apenas com texto colorido, sem depender de bordas ou preenchimentos para transmitir a informação.
- Os estilos foram separados por área e simplificados para manter uma interface com poucos elementos visuais, preservando a cor de destaque no botão de cadastro.
- Foram utilizados elementos semânticos, rótulos associados aos campos, mensagens com `role` apropriado, indicação de campos inválidos e uma legenda acessível para a tabela.

## Uso de IA

Foi utilizada inteligência artificial para gerar as dependências do projeto, gerar parte do código .tsx e revisar e analisar outra parte do código TypeScript. As sugestões foram avaliadas e aplicadas de acordo com os requisitos da aplicação. Foi usado Gemini 4 Hydrogen da Google, com nível de raciocínio médio
