import Campo from '../Campo';

export default function FormularioPedido({ veiculos, pedido, escolhido, enviando, salvar }) {
  function enviar(evento) {
    evento.preventDefault();
    salvar(Object.fromEntries(new FormData(evento.currentTarget)));
  }

  return (
    <form className="pilha" onSubmit={enviar}>
      <label>Veículo
        <select name="automovel" defaultValue={pedido?.automovel?.id ?? escolhido ?? ''} required>
          <option value="" disabled>Selecione um veículo</option>
          {veiculos.map((veiculo) => (
            <option key={veiculo.id} value={veiculo.id}>{veiculo.marca} {veiculo.modelo} · {veiculo.placa}</option>
          ))}
        </select>
      </label>
      <div className="grade">
        <Campo label="Início do aluguel" name="dataInicio" type="date" defaultValue={pedido?.dataInicio} required />
        <Campo label="Fim do aluguel" name="dataFim" type="date" defaultValue={pedido?.dataFim} required />
      </div>
      <div>
        <button className="botao primario" disabled={enviando || !veiculos.length}>{pedido ? 'Salvar alterações' : 'Enviar pedido'}</button>
      </div>
    </form>
  );
}
