# Sprint 3 — Estados de um pedido

```mermaid
stateDiagram-v2
    state "Em análise" as Analise
    state "Aprovado" as Aprovado
    state "Reprovado" as Reprovado
    state "Cancelado" as Cancelado
    state "Contrato em execução" as Execucao
    [*] --> Analise: cliente cria
    Analise --> Analise: cliente edita
    Analise --> Cancelado: cliente cancela
    Aprovado --> Cancelado: cliente cancela
    Analise --> Aprovado: agente aprova
    Analise --> Reprovado: agente reprova
    Aprovado --> Execucao: agente responsável confirma
```

Cada mudança de status grava uma entrada no histórico. A edição do período ou do veículo mantém o status em análise. A criação ou edição de um crédito mantém o status do pedido. Se o cliente cancelar um pedido aprovado com crédito, a mesma gravação marca o crédito como cancelado.

O Express exige o perfil correspondente à ação. A operação no MongoDB exige o estado e a versão esperados antes de gravar.
