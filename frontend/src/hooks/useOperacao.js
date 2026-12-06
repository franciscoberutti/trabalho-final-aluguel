import { useState } from 'react';

export function useOperacao() {
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState('');

  async function executar(operacao) {
    setEnviando(true);
    setErro('');
    try {
      await operacao();
    } catch (falha) {
      setErro(falha.message);
    } finally {
      setEnviando(false);
    }
  }

  return { enviar: executar, enviando, erro };
}
