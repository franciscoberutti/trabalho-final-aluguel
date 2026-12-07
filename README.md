
# Sistema Web de Aluguel de Automóveis

Projeto acadêmico de Engenharia de Software da PUC Minas. Clientes cadastram veículos, solicitam aluguéis e acompanham pedidos. Empresas e bancos avaliam os pedidos e, quando aplicável, um banco pode registrar um contrato de crédito.

## Status do Projeto

| Sprint | Entrega |
| --- | --- |
| 1 · Modelagem | Casos de uso, histórias de usuário, classes e pacotes. |
| 2 · Primeiro incremento | Aplicação MVC com interface React, CRUD de clientes, autenticação, MongoDB e diagramas revisados. |
| 3 · Protótipo funcional | Automóveis, agentes, pedidos, avaliação financeira e contrato de crédito. |

## Índice

- [Links úteis](#links-úteis)
- [Sobre o projeto](#sobre-o-projeto)
- [Funcionalidades principais](#funcionalidades-principais)
- [Tecnologias utilizadas](#tecnologias-utilizadas)
- [Arquitetura](#arquitetura)
- [Instalação e execução](#instalação-e-execução)
- [Deploy](#deploy)
- [Estrutura de pastas](#estrutura-de-pastas)
- [Demonstração](#demonstração)
- [Testes](#testes)
- [Documentações utilizadas](#documentações-utilizadas)
- [Autores](#autores)
- [Contribuição](#contribuição)
- [Agradecimentos](#agradecimentos)
- [Licença](#licença)

## Links úteis

- [Repositório no GitHub](https://github.com/franciscoberutti/trabalho-final-aluguel)
- [Modelagem inicial da Sprint 1](docs/uml/)
- [Diagrama de componentes da Sprint 2](docs/uml/sprint-2/05-diagrama-de-componentes.md)
- [Modelagem final da Sprint 3](docs/uml/sprint-3/)
- [Template de README do professor](https://github.com/joaopauloaramuni/desenvolvimento-e-integracao-de-aplicacoes-web/blob/main/TEMPLATES/template_README.md)

## Sobre o projeto

O protótipo centraliza o cadastro de clientes e veículos e a análise financeira dos pedidos de aluguel. O cliente acompanha o histórico do pedido, o agente responsável registra sua decisão e o banco concedente pode administrar o crédito associado.

## Funcionalidades principais

- Criação de conta de cliente com nome, CPF, RG, endereço, profissão, e-mail e senha. Para agentes, o cadastro registra nome, CNPJ, tipo (empresa ou banco), endereço, e-mail e senha.
- Login e logout por perfil. Cada sessão acessa somente o próprio cadastro.
- Consulta, edição e exclusão do cadastro. A exclusão exige confirmação e encerra a sessão.
- Inclusão, edição e remoção de até três vínculos de emprego com rendimento mensal em reais.
- CRUD de veículos de propriedade de clientes, empresas ou bancos. O cadastro registra marca, modelo, ano, placa e matrícula ou identificador.
- Criação e consulta de pedidos próprios. O cliente edita pedidos em análise e pode cancelar pedidos em análise ou aprovados.
- Fila de pedidos pendentes para agentes. A avaliação registra agente, data, parecer e justificativa e atualiza o status. O agente que aprovou pode iniciar a execução.
- Contrato de crédito opcional com banco concedente, valor financiado, prazo em meses e situação. O banco gerencia seu próprio crédito.

| Status do pedido | Significado |
| --- | --- |
| Em análise | Aguardando avaliação financeira. |
| Aprovado | Agente aprovou o pedido. |
| Reprovado | Agente recusou o pedido. |
| Cancelado | Cliente cancelou o pedido. |
| Contrato em execução | O agente responsável confirmou a execução. |

Um pedido cancelado fica fora da fila de análise. Se havia crédito vinculado, o crédito também é cancelado. A exclusão do cliente é bloqueada enquanto existirem veículos ativos próprios ou pedidos em análise, aprovados ou em execução. A remoção de veículos e contas de agentes do uso ativo preserva as referências do histórico.

**Limitações do protótipo.** O agente se cadastra declarando seu tipo. O CNPJ numérico tem validação de dígitos, sem consulta a cadastro externo ou credenciamento da instituição. O início da execução é a última etapa do aluguel neste protótipo. Entrega e devolução do veículo, bloqueio de datas por reserva e integração com pagamentos estão fora do fluxo acadêmico.

## Tecnologias utilizadas

| Tecnologia | Uso |
| --- | --- |
| Node.js 22.12+ e Express 5 | Servidor HTTP, API JSON, controllers e middlewares. |
| React 19, React Router e CSS | Interface, formulários reutilizáveis e navegação no navegador. |
| Vite | Servidor de desenvolvimento com proxy para a API e build para distribuição. |
| MongoDB e Mongoose | Persistência de clientes, agentes, veículos e pedidos, validação de documentos e índices únicos. |
| Express Session e connect-mongo | Sessões persistidas no MongoDB. |
| Docker Compose | Inicialização opcional do MongoDB em ambiente local. |
| Mermaid e PlantUML | Modelos e diagramas de arquitetura. |

## Arquitetura

O React implementa a camada de visualização no navegador e chama o Express por uma API JSON sob `/api`. As rotas passam pelos middlewares de sessão e acionam os controllers, que delegam as regras de negócio aos serviços e modelos Mongoose. Avaliação, contrato de crédito e histórico ficam embutidos no documento do pedido. A API confere a versão do pedido junto ao estado esperado antes de gravar, evitando alterações conflitantes.

| Método e rota | Operação |
| --- | --- |
| `GET /api/sessao` | Obtém o token do formulário e, quando autenticado, os dados do próprio cadastro. |
| `POST /api/entrar` e `POST /api/sair` | Inicia e encerra sessões de clientes e agentes. |
| `POST /api/clientes` e `POST /api/agentes` | Cria a conta e inicia a sessão. |
| `PUT` e `DELETE /api/clientes/me` ou `/api/agentes/me` | Atualiza ou exclui o cadastro autenticado. |
| `GET` e `POST /api/automoveis` | Consulta os veículos visíveis e cadastra um veículo próprio. |
| `PUT` e `DELETE /api/automoveis/:id` | Edita ou remove um veículo do proprietário autenticado. |
| `GET` e `POST /api/pedidos` | Lista pedidos visíveis e permite ao cliente criar um pedido. |
| `GET` e `PUT /api/pedidos/:id` | Exibe detalhes e permite ao cliente editar um pedido próprio pendente. |
| `POST /api/pedidos/:id/cancelar` | Cancela um pedido próprio. |
| `POST /api/pedidos/:id/avaliar` e `/executar` | Registra o parecer ou inicia a execução. |
| `PUT` e `DELETE /api/pedidos/:id/credito` | Vincula, edita ou remove o crédito do banco concedente. |

As operações de escrita enviam o token no cabeçalho `X-CSRF-Token`. O Express identifica o usuário pelo cookie de sessão. Operações que alteram um pedido existente enviam no corpo a `versao` da consulta mais recente.

| Entregável | Sprint 1 | Sprint 2 | Sprint 3 |
| --- | --- | --- | --- |
| Casos de uso e histórias | [Visão geral](docs/uml/01-diagrama-casos-de-uso.md) e [backlog](docs/uml/02-historias-de-usuario.md) | [Cadastro e autenticação](docs/uml/sprint-2/01-diagrama-casos-de-uso.md) | [Fluxo final e rastreabilidade](docs/uml/sprint-3/01-casos-de-uso.md) |
| Classes | [Modelo inicial](docs/uml/03-diagrama-de-classes.md) | [Classes de cliente e sessão](docs/uml/sprint-2/03-diagrama-de-classes.md) | [Coleções e subdocumentos](docs/uml/sprint-3/02-classes.md) |
| Pacotes e componentes | [Visão lógica](docs/uml/04-diagrama-de-pacotes.md) | [Pacotes](docs/uml/sprint-2/04-diagrama-de-pacotes.md) e [componentes](docs/uml/sprint-2/05-diagrama-de-componentes.md) | [Estrutura e serviços finais](docs/uml/sprint-3/03-pacotes-e-componentes.md) |
| Estados | — | — | [Transições do pedido](docs/uml/sprint-3/04-estados-do-pedido.md) |

A Sprint 1 modelou o domínio. A Sprint 2 entregou o cadastro do cliente, os vínculos e a sessão. A Sprint 3 acrescentou veículos com proprietário identificado, contas de agente e o pedido com avaliação, crédito e histórico incorporados.

## Instalação e execução

### Pré-requisitos

- Node.js 22.12 ou superior na linha 22, ou Node.js 24+ e npm.
- Uma instância MongoDB local, MongoDB Atlas ou Docker com Compose.

### Variáveis de ambiente

Na raiz do projeto, copie `.env.example` para `.env`. No PowerShell, use `Copy-Item .env.example .env`. No Bash, use `cp .env.example .env`.

Gere um segredo para a sessão e cole o valor em `SESSION_SECRET`.

```bash
node -p "require('node:crypto').randomBytes(32).toString('hex')"
```

| Variável | Uso |
| --- | --- |
| `MONGODB_URI` | URI do banco, incluindo o nome da base. O Compose usa `mongodb://127.0.0.1:27017/aluguel`. Para Atlas, informe a URI do cluster com usuário habilitado e a base desejada. |
| `SESSION_SECRET` | Segredo com pelo menos 32 bytes para assinar o cookie de sessão. |
| `PORT` | Porta HTTP da aplicação. O padrão é `3000`. |
| `NODE_ENV` | Em produção, use `production` para exigir HTTPS no cookie. |
| `TRUST_PROXY` | Use `1` quando houver exatamente um proxy reverso confiável à frente da aplicação. |

### Instalação de dependências

```bash
npm ci
```

### Inicialização do MongoDB

Para uma instância local via Docker, execute `docker compose up -d mongo`. O banco usa a porta local 27017 e um volume persistente. Se já houver um MongoDB ou Atlas disponível, use a URI correspondente.

A aplicação abre a conexão e prepara os índices no início. As gravações populam as coleções `clientes`, `agentes`, `automoveis`, `pedidos` e `sessoes`. O roteiro de demonstração descreve como popular o banco pela interface.

### Como executar a aplicação

Para desenvolvimento, execute os comandos em dois terminais na raiz do projeto.

```bash
npm run dev:api
```

```bash
npm run dev
```

Abra [http://localhost:5173](http://localhost:5173). O Vite encaminha as chamadas de `/api` para a porta do Express definida no `.env`.

Para executar a versão com o front-end já compilado, use os comandos abaixo e acesse [http://localhost:3000](http://localhost:3000).

```bash
npm run build
npm start
```

Para parar o banco do Compose preservando os dados, use `docker compose down`.

## Deploy

O ambiente de demonstração é local. Para hospedar a aplicação, configure as variáveis de ambiente no serviço Node.js, conecte a uma instância MongoDB, gere o front-end com `npm run build` e use `npm start` como comando de inicialização. Em produção, disponibilize a aplicação por HTTPS.

## Estrutura de pastas

| Caminho | Conteúdo |
| --- | --- |
| `src/server.js` e `src/app.js` | Inicialização do MongoDB e configuração do servidor. |
| `src/routes/` | Mapeamento de rotas HTTP. |
| `src/controllers/` | Ações de autenticação e CRUD. |
| `src/middlewares/` | Sessão, identificação do usuário e token dos formulários. |
| `src/services/` e `src/models/` | Regras de cadastro e modelo persistente. |
| `frontend/src/pages/` | Acesso, cadastro, perfil, catálogo, fila de análise e detalhes do pedido. |
| `frontend/src/components/` | Layout, campos e formulários de clientes, veículos, pedidos, avaliação e crédito. |
| `frontend/src/api/`, `sessao/` e `hooks/` | Cliente HTTP, estado de sessão e estado de envio dos formulários. |
| `vite.config.mjs` | Configuração do Vite, integração com React e proxy de desenvolvimento. |
| `docs/uml/` | Modelos das três sprints. |
| `compose.yaml` e `.env.example` | MongoDB local e exemplo de configuração. |

## Demonstração

Use dados de exemplo em uma base local, com uma senha de teste de pelo menos oito caracteres por conta.

| Conta | Dados para preencher |
| --- | --- |
| Cliente | Cliente Demo, CPF 529.982.247-25, RG MG-00.000.001, Rua Exemplo 10, Estudante, cliente.demo@example.com e vínculo com Empresa Demo de R$ 1.500,50. |
| Agente empresa | Empresa Demo, CNPJ 11.444.777/0001-61, Rua Exemplo 20, empresa.demo@example.com. |
| Agente banco | Banco Demo, CNPJ 04.252.011/0001-10, Rua Exemplo 30, banco.demo@example.com. |

1. Entre como **Cliente**, abra **Veículos** e cadastre, por exemplo, Fiat Argo, ano 2024, placa ABC1D23, identificador DEMO-01.
2. Selecione **Solicitar aluguel** e informe duas datas futuras. O pedido passa a **Em análise**. Use **Editar pedido** para ajustar o período antes do parecer.
3. Entre como **Agente**, usando a conta de empresa. Abra o pedido na fila, confira o rendimento e registre **Aprovar** com uma justificativa.
4. Entre como **Agente**, usando a conta de banco. No filtro **Aprovado**, abra o pedido, vincule um crédito de R$ 750,00 em 6 meses e marque como **Concedido**.
5. Volte à conta do cliente para conferir a aprovação, a avaliação e o crédito. Volte à conta da empresa e clique em **Iniciar execução**. Confira a nova etapa no histórico do cliente.

## Testes

Use o roteiro acima para validar o fluxo completo em uma base de teste. A tabela cobre as principais condições de aceitação.

| Cenário | Resultado esperado |
| --- | --- |
| Abrir `/clientes/me` sem sessão | Redireciona para o login. |
| Cadastrar novamente o mesmo CPF ou e-mail | Exibe a mensagem de duplicidade. |
| Informar CPF inválido, vínculo incompleto ou rendimento negativo | Mantém o formulário e informa a correção necessária. |
| Cadastrar três vínculos | Salva e exibe os três vínculos. O servidor rejeita uma requisição com quatro vínculos preenchidos. |
| Criar um segundo cliente e abrir o link de um pedido do primeiro | O pedido fica indisponível para o segundo cliente. |
| Cancelar um pedido com a tela de avaliação aberta em outro navegador | O pedido permanece cancelado e a avaliação é recusada. |
| Tentar vincular crédito com o perfil empresa | A operação exige agente do tipo banco. |
| Tentar remover um veículo ou uma conta de cliente vinculada a pedido em execução | A operação é recusada. |
| Reiniciar a aplicação e entrar novamente | Os registros continuam armazenados no MongoDB. |
| Excluir uma conta sem vínculos ativos e tentar entrar de novo | A autenticação é recusada. |

## Documentações utilizadas

- [Node.js](https://nodejs.org/docs/latest-v22.x/api/)
- [Express](https://expressjs.com/)
- [Express Session](https://expressjs.com/en/resources/middleware/session.html)
- [MongoDB](https://www.mongodb.com/docs/)
- [Mongoose](https://mongoosejs.com/docs/8.x/)
- [React](https://react.dev/)
- [React Router](https://reactrouter.com/)
- [Vite](https://vite.dev/)
- [PlantUML](https://plantuml.com/component-diagram)

## Autores

| Nome | GitHub |
| --- | --- |
| Francisco Berutti | [franciscoberutti](https://github.com/franciscoberutti) |

## Contribuição

Crie uma branch para a alteração, descreva as mudanças no Pull Request e atualize os diagramas quando mudar o modelo ou as regras de negócio.

## Agradecimentos

À PUC Minas, ao Prof. Rommel Carneiro pelo lecionamento da disciplina e ao Prof. Dr. João Paulo Aramuni pelo template de documentação.

## Licença

Projeto acadêmico. 
