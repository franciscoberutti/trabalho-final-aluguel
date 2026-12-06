# Sprint 2 — Diagrama de Casos de Uso

Este diagrama detalha UC01 a UC04 do [modelo inicial](../01-diagrama-casos-de-uso.md). Os demais casos permanecem no escopo do projeto e estão registrados no catálogo da Sprint 1.

```mermaid
flowchart TB
    V["Visitante"]
    C["Cliente"]

    subgraph S["Sistema Web de Aluguel de Automóveis"]
        UC01(["UC01 · Criar conta de cliente"])
        UC02(["UC02 · Entrar na conta"])
        UC03A(["UC03 · Consultar o próprio cadastro"])
        UC03B(["UC03 · Editar o próprio cadastro"])
        UC03C(["UC03 · Confirmar exclusão do próprio cadastro"])
        UC04(["UC04 · Informar até três vínculos de renda"])
        SAIR(["Encerrar sessão"])
    end

    V --- UC01
    V --- UC02
    C --- UC03A
    C --- UC03B
    C --- UC03C
    C --- SAIR
    UC04 -. "«extend»" .-> UC01
    UC04 -. "«extend»" .-> UC03B
```

- Consultar, editar, excluir e sair exigem uma sessão válida de cliente. O cadastro e o login estão abertos ao visitante.
- Os vínculos são opcionais e fazem parte do formulário de cadastro ou edição. Cada vínculo informado exige entidade empregadora e rendimento.
- O UC05 prevê que o cliente cadastre automóveis de sua propriedade e que um agente cadastre os automóveis de sua empresa ou banco. A implementação desse fluxo integra o escopo da Sprint 3.

## Rastreabilidade com as histórias de usuário

| História da [Sprint 1](../02-historias-de-usuario.md) | Entrega da Sprint 2 |
| --- | --- |
| HU01 · Cadastro de cliente | Conta com dados pessoais, CPF e e-mail únicos e senha armazenada como hash. |
| HU03 · Login e controle de acesso | Autenticação e logout para clientes. Permissões de agente ficam para a Sprint 3. |
| HU04 · Gerenciar dados do cliente | Consulta, edição e exclusão confirmada do próprio cadastro. A restrição associada a contratos em execução será aplicada quando houver pedidos. |
| HU05 · Gerenciar vínculos de renda | Cadastro e edição de zero a três pares de empregador e rendimento mensal. |
| HU06 · Cadastrar automóvel | Cliente como possível proprietário no modelo de domínio. |
