import CamposPessoais from './CamposPessoais';
import CamposVinculos, { lerVinculos } from './CamposVinculos';

export default function FormularioCliente({ cliente, enviando, onEnviar }) {
  function enviar(evento) {
    evento.preventDefault();
    const formulario = new FormData(evento.currentTarget);
    const campos = ['nome', 'email', 'cpf', 'rg', 'endereco', 'profissao'];
    if (!cliente) campos.push('senha');
    const dados = Object.fromEntries(campos.map((campo) => [campo, formulario.get(campo)]));
    onEnviar({ ...dados, vinculos: lerVinculos(formulario) });
  }

  return (
    <form onSubmit={enviar}>
      <CamposPessoais cliente={cliente} />
      <CamposVinculos vinculos={cliente?.vinculos} />
      <div className="acoes">
        <button type="submit" className="botao primario" disabled={enviando}>
          {enviando ? 'Salvando…' : cliente ? 'Salvar alterações' : 'Criar conta'}
        </button>
      </div>
    </form>
  );
}
