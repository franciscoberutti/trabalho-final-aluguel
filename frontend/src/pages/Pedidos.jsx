import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Aviso from '../components/Aviso';
import EstadoConsulta from '../components/EstadoConsulta';
import Painel from '../components/Painel';
import StatusPedido from '../components/pedido/StatusPedido';
import { dia, nomeVeiculo, rotulosStatus } from '../components/pedido/apresentacao';
import { useRecurso } from '../hooks/useRecurso';

export default function Pedidos({ cliente, agente }) {
  const consulta = useRecurso('/pedidos');
  const [status, setStatus] = useState(cliente ? '' : 'EM_ANALISE');
  const { state } = useLocation();
  const pedidos = consulta.dados?.filter((pedido) => !status || pedido.status === status);

  return (
    <Painel>
      <div className="cabecalho-painel">
        <h1>{cliente ? 'Meus pedidos' : 'Pedidos de aluguel'}</h1>
        {cliente && <Link className="botao primario" to="/pedidos/novo">Novo pedido</Link>}
      </div>
      <Aviso tipo="sucesso">{state?.mensagem}</Aviso>
      {agente?.tipo === 'BANCO' && <p className="apoio">Use o filtro Aprovado para encontrar pedidos que podem receber crédito.</p>}
      {!pedidos ? <EstadoConsulta consulta={consulta} /> : (
        <>
          <label>Status do pedido
            <select name="status" value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="">Todos os status</option>
              {Object.entries(rotulosStatus).map(([chave, rotulo]) => <option key={chave} value={chave}>{rotulo}</option>)}
            </select>
          </label>
          {!pedidos.length && <p className="apoio secao">Nenhum pedido encontrado.</p>}
          <ul className="registros">
            {pedidos.map((pedido) => (
              <li key={pedido.id}>
                <div>
                  <h2>{nomeVeiculo(pedido.automovel)}</h2>
                  {!cliente && <p>Solicitante: {pedido.cliente}</p>}
                  <p>{dia(pedido.dataInicio)} a {dia(pedido.dataFim)}</p>
                </div>
                <div className="acoes">
                  <StatusPedido status={pedido.status} />
                  <Link className="botao discreto" to={'/pedidos/' + pedido.id}>Ver pedido</Link>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </Painel>
  );
}
