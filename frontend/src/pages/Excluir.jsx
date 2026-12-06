import { Link, useNavigate } from 'react-router-dom';
import Aviso from '../components/Aviso';
import Painel from '../components/Painel';
import { useOperacao } from '../hooks/useOperacao';
import { useSessao } from '../sessao/contexto';

export default function Excluir() {
  const { alterar } = useSessao();
  const { enviar, enviando, erro } = useOperacao();
  const navigate = useNavigate();

  function excluir(evento) {
    evento.preventDefault();
    enviar(async () => {
      await alterar('/clientes/me', 'DELETE');
      navigate('/entrar', { replace: true, state: { mensagem: 'Cadastro excluído.' } });
    });
  }

  return (
    <Painel compacto>
      <h1>Excluir cadastro?</h1>
      <p className="apoio">Seus dados e vínculos empregatícios serão excluídos permanentemente.</p>
      <Aviso>{erro}</Aviso>
      <form className="acoes" onSubmit={excluir}>
        <button type="submit" className="botao perigo" disabled={enviando}>{enviando ? 'Excluindo…' : 'Excluir minha conta'}</button>
        <Link to="/clientes/me" className="botao discreto">Cancelar</Link>
      </form>
    </Painel>
  );
}
