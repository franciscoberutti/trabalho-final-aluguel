import Campo from '../Campo';
import { rotulosCredito } from './apresentacao';

export default function FormularioCredito({ credito, enviar, remover, enviando }) {
  function salvar(evento) {
    evento.preventDefault();
    enviar(Object.fromEntries(new FormData(evento.currentTarget)));
  }

  return (
    <section className="secao">
      <h2>{credito ? 'Editar contrato de crédito' : 'Vincular contrato de crédito'}</h2>
      <form className="pilha" onSubmit={salvar}>
        <div className="grade">
          <Campo label="Valor financiado (R$)" name="valor" inputMode="decimal" maxLength={15} placeholder="0,00"
            defaultValue={credito && (credito.valorCentavos / 100).toFixed(2).replace('.', ',')} required />
          <Campo label="Prazo (meses)" name="prazoMeses" type="number" min={1} step={1} defaultValue={credito?.prazoMeses} required />
          <label>Situação do crédito
            <select name="situacao" defaultValue={credito?.situacao ?? 'SOLICITADO'}>
              {Object.entries(rotulosCredito).map(([chave, rotulo]) => <option key={chave} value={chave}>{rotulo}</option>)}
            </select>
          </label>
        </div>
        <div className="acoes">
          <button className="botao primario" disabled={enviando}>Salvar crédito</button>
          {remover && <button className="botao risco" type="button" onClick={remover} disabled={enviando}>Remover crédito</button>}
        </div>
      </form>
    </section>
  );
}
