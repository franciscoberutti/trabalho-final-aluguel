# Sprint 3 — Pacotes e componentes

## Pacotes

```mermaid
flowchart TB
    P["frontend/src/pages"]
    C["frontend/src/components"]
    H["frontend/src/hooks e sessao"]
    A["frontend/src/api"]
    R["src/routes e middlewares"]
    CT["src/controllers"]
    S["src/services"]
    M["src/models"]
    P --> C
    P --> H
    H --> A
    A -->|"HTTP e JSON"| R
    R --> CT
    R --> S
    CT --> S
    S --> M
```

## Componentes

```mermaid
flowchart TB
    subgraph N["Navegador"]
        UI["«component» React e React Router"]
    end
    subgraph SERV["Servidor Node.js"]
        API["«component» Express API"]
        SESS["«component» Sessão e papéis"]
        CTRL["«component» Controllers MVC"]
        NEG["«component» Serviços de aluguel"]
        MONGOOSE["«component» Modelos Mongoose"]
    end
    DB[("MongoDB")]
    UI -->|"JSON e cookie"| API
    API --> SESS
    API --> CTRL
    CTRL --> NEG
    SESS --> NEG
    NEG --> MONGOOSE
    SESS -->|"Sessões"| DB
    MONGOOSE -->|"Clientes, agentes, veículos e pedidos"| DB
```

O Express entrega o build estático e a API na mesma origem. Em desenvolvimento, o Vite encaminha as chamadas da API. Os middlewares autenticam o usuário e verificam o perfil e o token CSRF nas rotas de escrita. O serviço de pedidos coordena as regras de transição e o modelo Mongoose salva status, histórico e dados relacionados.

[Código-fonte PlantUML do diagrama de componentes](03-componentes.puml).
