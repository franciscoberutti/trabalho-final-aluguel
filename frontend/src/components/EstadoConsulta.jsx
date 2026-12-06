import Aviso from './Aviso';

export default function EstadoConsulta({ consulta }) {
  return consulta.erro ? (
    <>
      <Aviso>{consulta.erro}</Aviso>
      <button type="button" className="botao discreto" onClick={consulta.recarregar}>Tentar novamente</button>
    </>
  ) : <p className="apoio" role="status">Carregando…</p>;
}
