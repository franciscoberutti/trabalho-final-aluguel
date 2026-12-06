export default function FormularioAvaliacao({ enviar, enviando }) {
  function avaliar(evento) {
    evento.preventDefault();
    enviar(Object.fromEntries(new FormData(evento.currentTarget)));
  }

  return (
    <section className="secao">
      <h2>Avaliação financeira</h2>
      <form className="pilha" onSubmit={avaliar}>
        <label>Parecer
          <select name="parecer" defaultValue="" required>
            <option value="" disabled>Selecione o parecer</option>
            <option value="APROVADO">Aprovar</option>
            <option value="REPROVADO">Reprovar</option>
          </select>
        </label>
        <label>Justificativa
          <textarea name="observacao" rows={3} maxLength={1000} required />
        </label>
        <div><button className="botao primario" disabled={enviando}>Registrar avaliação</button></div>
      </form>
    </section>
  );
}
