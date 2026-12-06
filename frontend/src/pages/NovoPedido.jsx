import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import Aviso from '../components/Aviso';
import EstadoConsulta from '../components/EstadoConsulta';
import Painel from '../components/Painel';
import FormularioPedido from '../components/pedido/FormularioPedido';
import { useOperacao } from '../hooks/useOperacao';
import { useRecurso } from '../hooks/useRecurso';
import { useSessao } from '../sessao/contexto';

export default function NovoPedido() {
  const veiculos = useRecurso('/automoveis');
  const { alterar } = useSessao();
  const { enviar, enviando, erro } = useOperacao();
  const navigate = useNavigate();
  const [params] = useSearchParams();

  function salvar(dados) {
    enviar(async () => {
      const pedido = await alterar('/pedidos', 'POST', dados);
      navigate('/pedidos/' + pedido.id, { replace: true, state: { mensagem: 'Pedido enviado para análise.' } });
    });
  }

  return (
    <Painel>
      <Link className="voltar" to="/pedidos">Voltar aos pedidos</Link>
      <h1>Novo pedido</h1>
      <Aviso>{erro}</Aviso>
      {!veiculos.dados ? <EstadoConsulta consulta={veiculos} /> : veiculos.dados.length ? (
        <FormularioPedido veiculos={veiculos.dados} escolhido={params.get('automovel')} enviando={enviando} salvar={salvar} />
      ) : <p className="apoio">O catálogo está vazio. <Link to="/automoveis">Acessar veículos</Link></p>}
    </Painel>
  );
}
