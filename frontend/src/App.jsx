import { Link, Navigate, Route, Routes } from 'react-router-dom';
import Aviso from './components/Aviso';
import Layout from './components/Layout';
import Painel from './components/Painel';
import Cadastro from './pages/Cadastro';
import Entrar from './pages/Entrar';
import Excluir from './pages/Excluir';
import Perfil from './pages/Perfil';
import Agente from './pages/Agente';
import Automoveis from './pages/Automoveis';
import Pedidos from './pages/Pedidos';
import PedidoDetalhe from './pages/PedidoDetalhe';
import NovoPedido from './pages/NovoPedido';
import { useSessao } from './sessao/contexto';

function EntradaDaAplicacao() {
  const { sessao, erro, tentarNovamente } = useSessao();

  if (!sessao) {
    return (
      <Painel compacto>
        {erro ? (
          <>
            <h1>Falha ao carregar a sessão</h1>
            <Aviso>{erro}</Aviso>
            <button className="botao primario" type="button" onClick={tentarNovamente}>Tentar novamente</button>
          </>
        ) : <p className="apoio" role="status">Carregando…</p>}
      </Painel>
    );
  }

  const cliente = sessao.cliente;
  const agente = sessao.agente;
  const autenticado = cliente || agente;
  const inicio = autenticado ? '/pedidos' : '/entrar';
  const voltar = <Navigate to={inicio} replace />;
  return (
    <Routes>
      <Route path="/" element={<Navigate to={inicio} replace />} />
      <Route path="/entrar" element={autenticado ? voltar : <Entrar />} />
      <Route path="/clientes/novo" element={autenticado ? voltar : <Cadastro />} />
      <Route path="/clientes/me" element={cliente ? <Perfil cliente={cliente} /> : voltar} />
      <Route path="/clientes/me/editar" element={cliente ? <Cadastro cliente={cliente} /> : voltar} />
      <Route path="/clientes/me/excluir" element={cliente ? <Excluir /> : voltar} />
      <Route path="/agentes/novo" element={autenticado ? voltar : <Agente /> } />
      <Route path="/agentes/me" element={agente ? <Agente agente={agente} /> : voltar} />
      <Route path="/automoveis" element={autenticado ? <Automoveis cliente={Boolean(cliente)} /> : voltar} />
      <Route path="/pedidos" element={autenticado ? <Pedidos cliente={Boolean(cliente)} agente={agente} /> : voltar} />
      <Route path="/pedidos/novo" element={cliente ? <NovoPedido /> : voltar} />
      <Route path="/pedidos/:id" element={autenticado ? <PedidoDetalhe /> : voltar} />
      <Route path="*" element={
        <Painel compacto>
          <h1>Página não encontrada</h1>
          <Link className="botao discreto" to={inicio}>Voltar ao início</Link>
        </Painel>
      } />
    </Routes>
  );
}

export default function App() {
  return <Layout><EntradaDaAplicacao /></Layout>;
}
