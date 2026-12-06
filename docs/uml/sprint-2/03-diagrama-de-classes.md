# Sprint 2 — Diagrama de Classes

## Modelo implementado

```mermaid
classDiagram
    class Cliente {
        ObjectId _id
        String nome
        String cpf
        String rg
        String endereco
        String profissao
        String email
        String senhaHash
        String perfil
        Date createdAt
        Date updatedAt
    }
    class VinculoEmpregaticio {
        String entidadeEmpregadora
        Number rendimentoCentavos
    }
    class Sessao {
        String clienteId
        String perfil
        String csrf
    }
    Cliente "1" *-- "0..3" VinculoEmpregaticio : possui
    Sessao "0..*" --> "0..1" Cliente : autentica
```

`Cliente` é o modelo Mongoose da coleção `clientes`. O perfil `CLIENTE` e as credenciais são gravados no mesmo documento. Os vínculos são subdocumentos sem identificador próprio, com valores inteiros em centavos. CPF e e-mail têm índices únicos. A representação de `Sessao` resume os dados gerenciados por Express Session na coleção `sessoes`. Uma sessão de visitante ainda pode estar sem cliente.

## Relações de domínio previstas para o projeto final

```mermaid
classDiagram
    class Usuario {
        <<abstract>>
    }
    class Proprietario {
        <<interface>>
    }
    class Agente {
        String nome
        String cnpj
        String endereco
        TipoAgente tipo
    }
    class Automovel {
        String marca
        String modelo
        int ano
        String placa
        String matricula
        TipoProprietario tipoProprietario
        ObjectId proprietarioId
    }
    Usuario <|-- Cliente
    Usuario <|-- Agente
    Proprietario <|.. Cliente
    Proprietario <|.. Agente
    Proprietario "1" <-- "0..*" Automovel : pertence a
    Cliente "1" *-- "0..3" VinculoEmpregaticio : possui
    Cliente "1" --> "0..*" PedidoAluguel : solicita
    PedidoAluguel "0..*" --> "1" Automovel : solicita
    PedidoAluguel "0..*" --> "0..1" Agente : responsavel
    PedidoAluguel "1" *-- "0..1" AvaliacaoFinanceira : possui
    AvaliacaoFinanceira "0..*" --> "1" Agente : realizada por
    PedidoAluguel "1" *-- "0..1" ContratoCredito : possui
    ContratoCredito "0..*" --> "1" Agente : concedido por banco
    PedidoAluguel "1" *-- "0..*" HistoricoStatus : registra
```

O automóvel tem exatamente um proprietário. Na modalidade cliente, o proprietário é o cliente que cadastra o veículo. Na modalidade empresa ou banco, é o agente correspondente. O cliente mantém seus vínculos diretamente no cadastro, independentemente dos automóveis ou pedidos que possua. Os campos e estados das entidades planejadas estão descritos no [diagrama de classes da Sprint 1](../03-diagrama-de-classes.md).
