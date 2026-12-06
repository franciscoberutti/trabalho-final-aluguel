import { Link, useNavigate } from 'react-router-dom';
import Aviso from '../components/Aviso';
import Campo from '../components/Campo';
import Painel from '../components/Painel';
import { useOperacao } from '../hooks/useOperacao';
import { useSessao } from '../sessao/contexto';

export default function Agente({ agente }) {
  const { alterar } = useSessao();
  const { enviar, enviando, erro } = useOperacao();
  const navigate = useNavigate();

  function salvar(evento) {
    evento.preventDefault();
    const dados = Object.fromEntries(new FormData(evento.currentTarget));
    enviar(async () => {
      await alterar(agente ? '/agentes/me' : '/agentes', agente ? 'PUT' : 'POST', dados);
      navigate('/pedidos', { replace: true, state: { mensagem: agente ? 'Cadastro atualizado.' : 'Conta de agente criada.' } });
    });
  }

  function excluir() {
    if (!window.confirm('Excluir sua conta de agente?')) return;
    enviar(async () => {
      await alterar('/agentes/me', 'DELETE');
      navigate('/entrar', { replace: true, state: { mensagem: 'Conta excluída.' } });
    });
  }

  return (
    <Painel>
      <Link className="voltar" to={agente ? '/pedidos' : '/entrar'}>{agente ? 'Voltar aos pedidos' : 'Voltar ao login'}</Link>
      <h1>{agente ? 'Meu cadastro de agente' : 'Cadastrar agente'}</h1>
      <Aviso>{erro}</Aviso>
      <form onSubmit={salvar} className="pilha">
        <div className="grade">
          <Campo name="nome" label="Nome da empresa ou banco" defaultValue={agente?.nome} maxLength={120} required />
          <Campo name="email" label="E-mail" type="email" defaultValue={agente?.email} maxLength={254} required />
          <Campo name="cnpj" label="CNPJ" inputMode="numeric" defaultValue={agente?.cnpj} maxLength={18} readOnly={Boolean(agente)} required />
          <label>Tipo de agente
            <select name="tipo" defaultValue={agente?.tipo ?? 'EMPRESA'} disabled={Boolean(agente)}>
              <option value="EMPRESA">Empresa</option>
              <option value="BANCO">Banco</option>
            </select>
          </label>
          <Campo name="endereco" label="Endereço" className="largura-total" defaultValue={agente?.endereco} maxLength={240} required />
          {!agente && <Campo name="senha" label="Senha" type="password" autoComplete="new-password" minLength={8} maxLength={128} ajuda="Use pelo menos 8 caracteres." required />}
        </div>
        <div className="acoes">
          <button type="submit" className="botao primario" disabled={enviando}>{agente ? 'Salvar alterações' : 'Criar conta de agente'}</button>
          {agente && <button type="button" className="botao risco" onClick={excluir} disabled={enviando}>Excluir conta</button>}
        </div>
      </form>
    </Painel>
  );
}
