const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

export default function ResumoVinculos({ vinculos }) {
  return (
    <section className="resumo-vinculos">
      <h2>Vínculos empregatícios</h2>
      {vinculos.length ? (
        <dl className="lista-vinculos">
          {vinculos.map(({ entidadeEmpregadora, rendimentoCentavos }, indice) => (
            <div key={indice}>
              <dt>{entidadeEmpregadora}</dt>
              <dd>{moeda.format(rendimentoCentavos / 100)} por mês</dd>
            </div>
          ))}
        </dl>
      ) : <p className="apoio">Nenhum vínculo informado.</p>}
    </section>
  );
}
