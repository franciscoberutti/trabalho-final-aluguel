# Sprint 3 — Casos de uso

```mermaid
flowchart TB
    V["Visitante"]
    C["Cliente"]
    A["Agente"]
    B["Agente do tipo banco"]
    B -->|especialização| A
    subgraph S["Sistema de aluguel"]
        U1(["Cadastrar conta e entrar"])
        U2(["Gerenciar o próprio cadastro"])
        U3(["Gerenciar os próprios veículos"])
        U4(["Solicitar aluguel"])
        U5(["Consultar pedidos e histórico"])
        U6(["Editar ou cancelar pedido próprio"])
        U7(["Consultar fila de análise"])
        U8(["Avaliar pedido pendente"])
        U9(["Iniciar execução do contrato"])
        U10(["Gerenciar contrato de crédito"])
    end
    V --- U1
    C --- U2 & U3 & U4 & U5 & U6
    A --- U2 & U3 & U7 & U8 & U9
    B --- U10
```

| Histórias da [Sprint 1](../02-historias-de-usuario.md) | Implementação final |
| --- | --- |
| HU01 a HU05 e HU16 | Cadastro, login e logout por perfil, edição dos dados próprios e até três vínculos por cliente. CNPJ e tipo do agente ficam fixos após a criação. |
| HU06 e HU07 | Catálogo para o cliente. Cliente, empresa e banco podem incluir, consultar, editar e remover os próprios veículos. Veículos com pedido ativo permanecem no catálogo. |
| HU08 a HU11 | Cliente cria, consulta e acompanha seus pedidos. Pode editar quando em análise e cancelar quando em análise ou aprovado. |
| HU12 e HU13 | Agente consulta a fila, visualiza os rendimentos declarados e registra parecer e justificativa. |
| HU14 | O agente responsável pela avaliação pode iniciar a execução de um pedido aprovado. |
| HU15 | Banco pode vincular um crédito a pedido aprovado. O banco concedente consulta e edita o crédito e pode removê-lo antes da execução. |

As operações com dados exigem sessão. O titular é identificado no servidor pelo cookie. O tipo banco amplia as permissões de um agente para incluir operações de crédito.
