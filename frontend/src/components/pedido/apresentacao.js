export const rotulosStatus = {
  EM_ANALISE: 'Em análise',
  APROVADO: 'Aprovado',
  REPROVADO: 'Reprovado',
  CANCELADO: 'Cancelado',
  CONTRATO_EM_EXECUCAO: 'Contrato em execução'
};

export const rotulosCredito = { SOLICITADO: 'Solicitado', CONCEDIDO: 'Concedido', QUITADO: 'Quitado', CANCELADO: 'Cancelado' };
const dataHora = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short', timeZone: 'America/Sao_Paulo' });
const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

export const dia = (data) => data.split('-').reverse().join('/');
export const horario = (data) => dataHora.format(new Date(data));
export const valor = (centavos) => moeda.format(centavos / 100);
export const nomeVeiculo = (veiculo) => veiculo ? veiculo.marca + ' ' + veiculo.modelo : 'Veículo indisponível';
