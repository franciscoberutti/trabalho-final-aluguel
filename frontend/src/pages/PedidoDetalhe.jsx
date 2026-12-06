import { useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import Aviso from '../components/Aviso';
import EstadoConsulta from '../components/EstadoConsulta';
import Painel from '../components/Painel';
import FormularioAvaliacao from '../components/pedido/FormularioAvaliacao';
import FormularioCredito from '../components/pedido/FormularioCredito';
import FormularioPedido from '../components/pedido/FormularioPedido';
import ResumoPedido from '../components/pedido/ResumoPedido';
import { useOperacao } from '../hooks/useOperacao';
import { useRecurso } from '../hooks/useRecurso';
import { useSessao } from '../sessao/contexto';

function Detalhe({ id }) {
  const rota = '/pedidos/' + id;
  const consulta = useRecurso(rota);
  const [edicao, setEdicao] = useState(false);
  const veiculos = useRecurso(edicao ? '/automoveis' : null);
  const { alterar } = useSessao();
  const { enviar, enviando, erro } = useOperacao();
  const { state } = useLocation();
  const [mensagem, setMensagem] = useState(state?.mensagem);
  const pedido = consulta.dados;

  function aplicar(sufixo, metodo, dados) {
    enviar(async () => {
      setMensagem('');
      const resposta = await alterar(rota + sufixo, metodo, { ...dados, versao: pedido.versao });
      setMensagem(resposta.mensagem);
      setEdicao(false);
      consulta.recarregar();
    });
  }

  function confirmar(texto, sufixo, metodo) {
    if (window.confirm(texto)) aplicar(sufixo, metodo);
  }

  return (
    <Painel>
      <Link className="voltar" to="/pedidos">Voltar aos pedidos</Link>
      <Aviso>{erro}</Aviso>
      <Aviso tipo="sucesso">{mensagem}</Aviso>
      {!pedido ? <EstadoConsulta consulta={consulta} /> : (
        <>
          <ResumoPedido pedido={pedido} />
          <div className="acoes">
            {pedido.acoes.editar && <button type="button" className="botao discreto" disabled={enviando} onClick={() => setEdicao(!edicao)}>{edicao ? 'Fechar edição' : 'Editar pedido'}</button>}
            {pedido.acoes.cancelar && <button type="button" className="botao risco" disabled={enviando} onClick={() => confirmar('Cancelar este pedido?', '/cancelar', 'POST')}>Cancelar pedido</button>}
            {pedido.acoes.executar && <button type="button" className="botao primario" disabled={enviando} onClick={() => confirmar('Colocar o contrato em execução?', '/executar', 'POST')}>Iniciar execução</button>}
            {erro && <button type="button" className="botao discreto" disabled={enviando} onClick={consulta.recarregar}>Atualizar pedido</button>}
          </div>
          {edicao && pedido.acoes.editar && (
            <section className="secao">
              <h2>Editar período ou veículo</h2>
              {veiculos.dados ? <FormularioPedido veiculos={veiculos.dados} pedido={pedido} enviando={enviando} salvar={(dados) => aplicar('', 'PUT', dados)} />
                : <EstadoConsulta consulta={veiculos} />}
            </section>
          )}
          {pedido.acoes.avaliar && <FormularioAvaliacao enviando={enviando} enviar={(dados) => aplicar('/avaliar', 'POST', dados)} />}
          {pedido.acoes.salvarCredito && (
            <FormularioCredito credito={pedido.credito} enviando={enviando} enviar={(dados) => aplicar('/credito', 'PUT', dados)}
              remover={pedido.acoes.removerCredito ? () => confirmar('Remover o contrato de crédito?', '/credito', 'DELETE') : undefined} />
          )}
        </>
      )}
    </Painel>
  );
}

export default function PedidoDetalhe() {
  const { id } = useParams();
  return <Detalhe key={id} id={id} />;
}
