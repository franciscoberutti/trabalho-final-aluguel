import { useEffect, useState } from 'react';
import { requisitar } from '../api/http';
import { ContextoSessao } from './contexto';

export function SessaoProvider({ children }) {
  const [sessao, setSessao] = useState(null);
  const [erro, setErro] = useState('');
  const [tentativa, setTentativa] = useState(0);

  useEffect(() => {
    const controle = new AbortController();
    requisitar('/sessao', { signal: controle.signal })
      .then(setSessao)
      .catch((falha) => {
        if (!controle.signal.aborted) setErro(falha.message);
      });
    return () => controle.abort();
  }, [tentativa]);

  function tentarNovamente() {
    setErro('');
    setTentativa((valor) => valor + 1);
  }

  async function alterar(rota, metodo, dados) {
    try {
      const atualizada = await requisitar(rota, { metodo, dados, csrf: sessao.csrf });
      if (atualizada.csrf) setSessao(atualizada);
      return atualizada;
    } catch (falha) {
      if (falha.status === 403 || (falha.status === 401 && (sessao.cliente || sessao.agente))) {
        await requisitar('/sessao').then(setSessao).catch(() => {});
      }
      throw falha;
    }
  }

  return (
    <ContextoSessao.Provider value={{ sessao, erro, tentarNovamente, alterar }}>
      {children}
    </ContextoSessao.Provider>
  );
}
