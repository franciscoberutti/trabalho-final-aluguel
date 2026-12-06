import Campo from '../Campo';

const indices = [0, 1, 2];

export function lerVinculos(formulario) {
  return indices.map((indice) => ({
    entidadeEmpregadora: formulario.get('empregador-' + indice),
    rendimento: formulario.get('rendimento-' + indice)
  }));
}

export default function CamposVinculos({ vinculos = [] }) {
  return (
    <fieldset className="vinculos">
      <legend>Vínculos empregatícios</legend>
      <p className="apoio">Informe até três vínculos. Deixe os campos em branco quando não se aplicarem.</p>
      {indices.map((indice) => {
        const vinculo = vinculos[indice];
        return (
          <div key={indice} className="grade linha-vinculo" role="group" aria-label={'Vínculo ' + (indice + 1)}>
            <Campo label="Entidade empregadora" name={'empregador-' + indice} maxLength={120} defaultValue={vinculo?.entidadeEmpregadora} />
            <Campo label="Rendimento mensal (R$)" name={'rendimento-' + indice} inputMode="decimal" maxLength={15}
              placeholder="0,00" defaultValue={vinculo && (vinculo.rendimentoCentavos / 100).toFixed(2).replace('.', ',')} />
          </div>
        );
      })}
    </fieldset>
  );
}
