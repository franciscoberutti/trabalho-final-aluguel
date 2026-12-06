# Sprint 2 — Diagrama de Componentes

```mermaid
flowchart TB
    subgraph N["Navegador"]
        V["«component» Interface · React e CSS"]
    end
    subgraph APP["Servidor · Node.js"]
        HTTP["«component» API JSON · Express"]
        C["«component» Controllers"]
        A["«component» Sessão · Express Session e connect-mongo"]
        S["«component» Serviço de clientes"]
        M["«component» Persistência · Mongoose"]
    end
    DB[("MongoDB")]
    V -->|"HTTP · JSON"| HTTP
    HTTP --> A
    HTTP --> C
    C --> S
    A --> S
    S --> M
    A -->|"sessoes"| DB
    M -->|"clientes"| DB
```

As páginas React executam no navegador. O Vite compila a interface e o Express serve os arquivos compilados. As chamadas de cadastro chegam pela API JSON e os middlewares identificam o cliente da sessão antes de chamar o controller nas operações protegidas. O Mongoose persiste os clientes e o connect-mongo guarda as sessões no mesmo banco.

[Código-fonte PlantUML](05-diagrama-de-componentes.puml)
