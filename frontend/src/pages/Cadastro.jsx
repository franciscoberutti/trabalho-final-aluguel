import { Link, useNavigate } from 'react-router-dom';
import Aviso from '../components/Aviso';
import Painel from '../components/Painel';
import FormularioCliente from '../components/cliente/FormularioCliente';
import { useOperacao } from '../hooks/useOperacao';
import { useSessao } from '../sessao/contexto';

export default function Cadastro({ cliente }) {
  const { alterar } = useSessao();
  const { enviar, enviando, erro } = useOperacao();
  const navigate = useNavigate();

  function salvar(dados) {
    enviar(async () => {
      await alterar(cliente ? '/clientes/me' : '/clientes', cliente ? 'PUT' : 'POST', dados);
      navigate('/clientes/me', {
        replace: true,
        state: { mensagem: cliente ? 'Cadastro atualizado.' : 'Cadastro criado com sucesso.' }
      });
    });
  }

  return (
    <Painel>
      <Link className="voltar" to={cliente ? '/clientes/me' : '/entrar'}>{cliente ? 'Voltar ao cadastro' : 'Voltar ao login'}</Link>
      <h1>{cliente ? 'Editar cadastro' : 'Criar conta'}</h1>
      <Aviso>{erro}</Aviso>
      <FormularioCliente cliente={cliente} enviando={enviando} onEnviar={salvar} />
    </Painel>
  );
}
