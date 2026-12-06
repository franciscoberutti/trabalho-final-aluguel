# Sprint 3 — Classes e persistência

```mermaid
classDiagram
    direction TB
    class Cliente {
        ObjectId id
        String nome
        String cpf
        String rg
        String endereco
        String profissao
        String email
        String senhaHash
        String perfil
    }
    class VinculoEmpregaticio {
        String entidadeEmpregadora
        Number rendimentoCentavos
    }
    class Agente {
        ObjectId id
        String nome
        String cnpj
        String endereco
        String tipo
        String email
        String senhaHash
        String perfil
        Boolean ativo
    }
    class Automovel {
        ObjectId id
        String marca
        String modelo
        Number ano
        String placa
        String matricula
        ObjectId proprietarioId
        String tipoProprietario
        Boolean ativo
    }
    class Pedido {
        ObjectId id
        String dataInicio
        String dataFim
        Date createdAt
        String status
        Number __v
    }
    class AvaliacaoFinanceira {
        Date data
        String parecer
        String observacao
    }
    class ContratoCredito {
        Number valorCentavos
        Number prazoMeses
        String situacao
    }
    class HistoricoStatus {
        String status
        Date data
    }
    Cliente "1" *-- "0..3" VinculoEmpregaticio
    Automovel "0..*" --> "0..1" Cliente : proprietário pessoa física
    Automovel "0..*" --> "0..1" Agente : proprietário empresa ou banco
    Cliente "0..1" <-- "0..*" Pedido : solicitante
    Automovel "1" <-- "0..*" Pedido : veículo solicitado
    Pedido "1" *-- "0..1" AvaliacaoFinanceira
    Pedido "1" *-- "0..1" ContratoCredito
    Pedido "1" *-- "1..*" HistoricoStatus
    AvaliacaoFinanceira "0..*" --> "1" Agente : responsável
    ContratoCredito "0..*" --> "1" Agente : banco concedente
```

- Cada veículo ativo recebe exatamente um proprietário, identificado pelo par de ID e tipo. A remoção do veículo do catálogo mantém sua referência histórica.
- Avaliação, crédito e histórico ficam embutidos no documento do pedido. O agente responsável é o registrado na avaliação. O crédito é único por pedido e seu concedente é um agente do tipo banco.
- O pedido em andamento exige um cliente registrado. Para pedidos encerrados, uma referência de cliente excluído aparece como **Cadastro excluído**.
- As datas de aluguel usam AAAA-MM-DD. Valores monetários usam centavos inteiros. O campo de versão do pedido é conferido a cada mudança.
