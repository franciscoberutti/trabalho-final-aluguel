import { useEffect, useState } from 'react';
import { requisitar } from '../api/http';

export function useRecurso(rota) {
  const [estado, setEstado] = useState(null);
  const [versao, setVersao] = useState(0);

  useEffect(() => {
    if (!rota) return;
    const controle = new AbortController();
    requisitar(rota, { signal: controle.signal }).then(
      (dados) => { if (!controle.signal.aborted) setEstado({ rota, versao, dados }); },
      (falha) => { if (!controle.signal.aborted) setEstado({ rota, versao, erro: falha.message }); }
    );
    return () => controle.abort();
  }, [rota, versao]);

  const atual = estado?.rota === rota && estado?.versao === versao ? estado : null;
  return { dados: atual?.dados, erro: atual?.erro, recarregar: () => setVersao((valor) => valor + 1) };
}
