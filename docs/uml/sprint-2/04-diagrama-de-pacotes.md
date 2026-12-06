# Sprint 2 — Diagrama de Pacotes

```mermaid
flowchart TB
    subgraph Front["frontend/src"]
        V["pages e components"]
        H["sessao e hooks"]
        API["api"]
    end
    subgraph app["src"]
        R["routes"]
        A["middlewares"]
        C["controllers"]
        S["services"]
        M["models"]
    end
    DB[("MongoDB")]
    R --> A
    R --> C
    C --> A
    V --> H
    H --> API
    API -->|"HTTP JSON"| R
    C --> S
    A --> S
    S --> M
    M --> DB
```

| Pacote | Responsabilidade |
| --- | --- |
| `routes` | Associa verbos e caminhos HTTP aos middlewares e às ações dos controllers. |
| `middlewares` | Controle de sessão, identificação do cliente autenticado e validação do token dos formulários. |
| `controllers` | Recebe requisições, aciona o serviço e monta respostas JSON. |
| `frontend/src/pages` e `components` | Páginas React, elementos reutilizáveis e formulário de cliente compartilhado entre cadastro e edição. |
| `frontend/src/sessao`, `hooks` e `api` | Estado de sessão, estado dos formulários e comunicação com a API. |
| `services` | Normaliza dados, trata as regras de cadastro e verifica credenciais. |
| `models` | Define o schema de cliente e usa o Mongoose para persistir os dados. |

A Sprint 1 previa um [pacote de repositórios](../04-diagrama-de-pacotes.md). No incremento em Node.js, o modelo Mongoose expõe as operações de persistência usadas pelo serviço. A inicialização do servidor e a composição da aplicação ficam em `src/server.js` e `src/app.js`.
