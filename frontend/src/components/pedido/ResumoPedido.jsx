import ResumoVinculos from '../cliente/ResumoVinculos';
import StatusPedido from './StatusPedido';
import { dia, horario, nomeVeiculo, rotulosCredito, rotulosStatus, valor } from './apresentacao';

export default function ResumoPedido({ pedido }) {
  const { automovel, avaliacao, credito, vinculos } = pedido;
  return (
    <>
      <div className="cabecalho-painel">
        <h1>{nomeVeiculo(automovel)}</h1>
        <StatusPedido status={pedido.status} />
      </div>
      <dl className="grade dados">
        <div><dt>Solicitante</dt><dd>{pedido.cliente}</dd></div>
        <div><dt>Placa</dt><dd>{automovel?.placa ?? '—'}</dd></div>
        <div><dt>Período</dt><dd>{dia(pedido.dataInicio)} a {dia(pedido.dataFim)}</dd></div>
        <div><dt>Criado em</dt><dd>{horario(pedido.criadoEm)}</dd></div>
      </dl>
      {vinculos && <ResumoVinculos vinculos={vinculos} />}
      {avaliacao && (
        <section className="secao">
          <h2>Parecer financeiro</h2>
          <dl className="grade dados">
            <div><dt>Agente responsável</dt><dd>{avaliacao.agente}</dd></div>
            <div><dt>Data da análise</dt><dd>{horario(avaliacao.data)}</dd></div>
            <div><dt>Parecer</dt><dd>{rotulosStatus[avaliacao.parecer]}</dd></div>
            {avaliacao.observacao && <div><dt>Justificativa</dt><dd>{avaliacao.observacao}</dd></div>}
          </dl>
        </section>
      )}
      {credito && (
        <section className="secao">
          <h2>Contrato de crédito</h2>
          <dl className="grade dados">
            <div><dt>Banco</dt><dd>{credito.banco}</dd></div>
            <div><dt>Valor financiado</dt><dd>{valor(credito.valorCentavos)}</dd></div>
            <div><dt>Prazo</dt><dd>{credito.prazoMeses} meses</dd></div>
            <div><dt>Situação</dt><dd>{rotulosCredito[credito.situacao]}</dd></div>
          </dl>
        </section>
      )}
      <section className="secao">
        <h2>Histórico do pedido</h2>
        <ol className="historico">
          {pedido.historico.map(({ status, data }, indice) => <li key={indice}>{rotulosStatus[status]} · {horario(data)}</li>)}
        </ol>
      </section>
    </>
  );
}
