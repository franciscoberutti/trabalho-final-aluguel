import { Link, useLocation } from 'react-router-dom';
import Aviso from '../components/Aviso';
import Painel from '../components/Painel';
import ResumoVinculos from '../components/cliente/ResumoVinculos';

export default function Perfil({ cliente }) {
  const { state } = useLocation();
  const dados = {
    Nome: cliente.nome,
    'E-mail': cliente.email,
    CPF: cliente.cpf.replace(/^(\d{3})(\d{3})(\d{3})(\d{2})$/, '$1.$2.$3-$4'),
    RG: cliente.rg,
    Profissão: cliente.profissao,
    Endereço: cliente.endereco
  };

  return (
    <Painel>
      <div className="cabecalho-painel">
        <h1>Meu cadastro</h1>
        <Link to="/clientes/me/editar" className="botao primario">Editar cadastro</Link>
      </div>
      <Aviso tipo="sucesso">{state?.mensagem}</Aviso>
      <dl className="grade dados">
        {Object.entries(dados).map(([label, valor]) => (
          <div key={label}><dt>{label}</dt><dd>{valor}</dd></div>
        ))}
      </dl>
      <ResumoVinculos vinculos={cliente.vinculos} />
      <div className="acoes">
        <Link to="/clientes/me/excluir" className="botao risco">Excluir cadastro</Link>
      </div>
    </Painel>
  );
}
