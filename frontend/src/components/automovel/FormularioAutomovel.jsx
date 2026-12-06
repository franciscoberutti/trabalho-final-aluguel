import Campo from '../Campo';

export default function FormularioAutomovel({ veiculo, enviando, cancelar, salvar }) {
  function enviar(evento) {
    evento.preventDefault();
    salvar(Object.fromEntries(new FormData(evento.currentTarget)));
  }

  return (
    <form className="secao" onSubmit={enviar}>
      <h2>{veiculo.id ? 'Editar veículo' : 'Cadastrar veículo'}</h2>
      <div className="grade">
        <Campo label="Marca" name="marca" defaultValue={veiculo.marca} maxLength={80} required />
        <Campo label="Modelo" name="modelo" defaultValue={veiculo.modelo} maxLength={80} required />
        <Campo label="Ano de fabricação" name="ano" type="number" min={1886} max={new Date().getFullYear() + 1} defaultValue={veiculo.ano} required />
        <Campo label="Placa" name="placa" defaultValue={veiculo.placa} maxLength={8} required />
        <Campo label="Matrícula ou identificador" name="matricula" defaultValue={veiculo.matricula} maxLength={50} required />
      </div>
      <div className="acoes">
        <button className="botao primario" disabled={enviando}>Salvar veículo</button>
        <button className="botao discreto" type="button" onClick={cancelar} disabled={enviando}>Fechar formulário</button>
      </div>
    </form>
  );
}
