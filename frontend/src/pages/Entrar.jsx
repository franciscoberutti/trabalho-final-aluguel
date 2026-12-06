import { Link, useLocation, useNavigate } from 'react-router-dom';
import Aviso from '../components/Aviso';
import Campo from '../components/Campo';
import Painel from '../components/Painel';
import { useOperacao } from '../hooks/useOperacao';
import { useSessao } from '../sessao/contexto';

export default function Entrar() {
  const { alterar } = useSessao();
  const { enviar, enviando, erro } = useOperacao();
  const navigate = useNavigate();
  const { state } = useLocation();

  function entrar(evento) {
    evento.preventDefault();
    const dados = Object.fromEntries(new FormData(evento.currentTarget));
    enviar(async () => {
      await alterar('/entrar', 'POST', dados);
      navigate('/pedidos', { replace: true });
    });
  }

  return (
    <Painel compacto>
      <h1>Entrar</h1>
      <p className="apoio">Entre como cliente para solicitar aluguéis ou como agente para avaliar pedidos.</p>
      <Aviso tipo="sucesso">{state?.mensagem}</Aviso>
      <Aviso>{erro}</Aviso>
      <form className="pilha" onSubmit={entrar}>
        <label>Perfil
          <select name="perfil" defaultValue="CLIENTE">
            <option value="CLIENTE">Cliente</option>
            <option value="AGENTE">Agente — empresa ou banco</option>
          </select>
        </label>
        <Campo label="E-mail" name="email" type="email" autoComplete="username" maxLength={254} required />
        <Campo label="Senha" name="senha" type="password" autoComplete="current-password" maxLength={128} required />
        <button type="submit" className="botao primario" disabled={enviando}>{enviando ? 'Entrando…' : 'Entrar'}</button>
      </form>
      <div className="rodape-formulario links-cadastro">
        <Link to="/clientes/novo">Cadastrar cliente</Link>
        <Link to="/agentes/novo">Cadastrar agente</Link>
      </div>
    </Painel>
  );
}
