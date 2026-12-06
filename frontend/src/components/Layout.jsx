import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useOperacao } from '../hooks/useOperacao';
import { useSessao } from '../sessao/contexto';
import Aviso from './Aviso';

export default function Layout({ children }) {
  const { sessao, alterar } = useSessao();
  const { enviar, enviando, erro } = useOperacao();
  const navigate = useNavigate();
  const usuario = sessao?.cliente ?? sessao?.agente;

  function sair() {
    enviar(async () => {
      await alterar('/sair', 'POST');
      navigate('/entrar', { replace: true });
    });
  }

  return (
    <>
      <header className="topo">
        <div className="topo-conteudo">
          <Link className="marca" to="/">Aluguel de Automóveis</Link>
          {usuario && (
            <button className="botao discreto" type="button" disabled={enviando} onClick={sair}>
              {enviando ? 'Saindo…' : 'Sair'}
            </button>
          )}
        </div>
      </header>
      {usuario && (
        <nav className="menu" aria-label="Menu principal">
          <NavLink to="/pedidos">{sessao.cliente ? 'Meus pedidos' : 'Pedidos de aluguel'}</NavLink>
          <NavLink to="/automoveis">Veículos</NavLink>
          <NavLink to={sessao.cliente ? '/clientes/me' : '/agentes/me'}>Meu cadastro</NavLink>
        </nav>
      )}
      <main className="conteudo">
        {usuario && <Aviso>{erro}</Aviso>}
        {children}
      </main>
    </>
  );
}
