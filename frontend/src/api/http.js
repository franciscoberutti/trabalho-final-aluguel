export async function requisitar(rota, { metodo = 'GET', dados, csrf, signal } = {}) {
  const headers = { Accept: 'application/json' };
  if (csrf) headers['X-CSRF-Token'] = csrf;
  if (dados) headers['Content-Type'] = 'application/json';

  let resposta;
  try {
    resposta = await fetch('/api' + rota, {
      method: metodo,
      body: dados && JSON.stringify(dados),
      headers,
      signal,
      credentials: 'same-origin'
    });
  } catch (erro) {
    if (erro.name === 'AbortError') throw erro;
    throw new Error('Não foi possível conectar ao servidor. Tente novamente.');
  }
  const json = await resposta.json().catch(() => null);
  if (!resposta.ok || !json) {
    const erro = new Error(json?.mensagem ?? 'O servidor está indisponível. Tente novamente.');
    erro.status = resposta.status;
    throw erro;
  }
  return json;
}
