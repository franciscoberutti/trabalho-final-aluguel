import { useState } from 'react';
import { Link } from 'react-router-dom';
import Aviso from '../components/Aviso';
import Campo from '../components/Campo';
import EstadoConsulta from '../components/EstadoConsulta';
import Painel from '../components/Painel';
import FormularioAutomovel from '../components/automovel/FormularioAutomovel';
import { useOperacao } from '../hooks/useOperacao';
import { useRecurso } from '../hooks/useRecurso';
import { useSessao } from '../sessao/contexto';

const proprietarios = { CLIENTE: 'Cliente', EMPRESA: 'Empresa', BANCO: 'Banco' };

export default function Automoveis({ cliente }) {
  const consulta = useRecurso('/automoveis');
  const { alterar } = useSessao();
  const { enviar, enviando, erro } = useOperacao();
  const [formulario, setFormulario] = useState(null);
  const [busca, setBusca] = useState('');
  const [mensagem, setMensagem] = useState('');
  const veiculos = consulta.dados?.filter((veiculo) =>
    [veiculo.marca, veiculo.modelo, veiculo.placa].some((campo) => campo.toLowerCase().includes(busca.trim().toLowerCase())));

  function salvar(dados) {
    enviar(async () => {
      await alterar(formulario.id ? '/automoveis/' + formulario.id : '/automoveis', formulario.id ? 'PUT' : 'POST', dados);
      setFormulario(null);
      setMensagem('Veículo salvo.');
      consulta.recarregar();
    });
  }

  function excluir(veiculo) {
    if (!window.confirm('Remover o veículo ' + veiculo.placa + '?')) return;
    enviar(async () => {
      await alterar('/automoveis/' + veiculo.id, 'DELETE');
      setFormulario(null);
      setMensagem('Veículo removido.');
      consulta.recarregar();
    });
  }

  return (
    <Painel>
      <div className="cabecalho-painel">
        <h1>{cliente ? 'Catálogo de veículos' : 'Meus veículos'}</h1>
        <button type="button" className="botao primario" disabled={enviando} onClick={() => setFormulario({})}>Cadastrar veículo</button>
      </div>
      <Aviso>{erro}</Aviso>
      <Aviso tipo="sucesso">{mensagem}</Aviso>
      {formulario && <FormularioAutomovel key={formulario.id ?? 'novo'} veiculo={formulario} enviando={enviando}
        cancelar={() => setFormulario(null)} salvar={salvar} />}
      {!veiculos ? <EstadoConsulta consulta={consulta} /> : (
        <>
          <Campo label="Buscar por marca, modelo ou placa" name="busca" type="search" value={busca} onChange={(e) => setBusca(e.target.value)} />
          {veiculos.length === 0 && <p className="apoio secao">Nenhum veículo encontrado.</p>}
          <ul className="registros">
            {veiculos.map((veiculo) => (
              <li key={veiculo.id}>
                <div>
                  <h2>{veiculo.marca} {veiculo.modelo}</h2>
                  <p>{veiculo.placa} · {veiculo.ano} · {veiculo.proprio ? 'Seu veículo' : proprietarios[veiculo.tipoProprietario]}</p>
                  {veiculo.matricula && <p>Identificador {veiculo.matricula}</p>}
                </div>
                <div className="acoes">
                  {cliente && <Link className="botao discreto" to={'/pedidos/novo?automovel=' + veiculo.id}>Solicitar aluguel</Link>}
                  {veiculo.proprio && <>
                    <button className="botao discreto" type="button" disabled={enviando} onClick={() => setFormulario(veiculo)}>Editar</button>
                    <button className="botao risco" type="button" disabled={enviando} onClick={() => excluir(veiculo)}>Remover</button>
                  </>}
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </Painel>
  );
}
