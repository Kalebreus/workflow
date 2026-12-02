const form = document.querySelector('#consulta');
const city = document.querySelector('#city');
const endpoint = document.querySelector('#endpoint');
const status = document.querySelector('#status');
const result = document.querySelector('#result');
const button = form.querySelector('button');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const cityCode = city.value;
  const address = endpoint.value.trim();
  result.textContent = '{}';

  if (!address) {
    status.textContent = 'Simulação · dados fictícios';
    result.textContent = JSON.stringify({
      cidade: city.selectedOptions[0].textContent,
      temperatura: { sp: 24.2, rj: 29.1, bsb: 26.5 }[cityCode],
      unidade: '°C',
      horarioLocal: '2026-01-15T14:00',
    }, null, 2);
    return;
  }

  button.disabled = true;
  status.textContent = 'Consultando o n8n…';
  try {
    const url = new URL(address);
    if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password) {
      throw new Error('Use uma URL HTTP ou HTTPS sem usuário ou senha.');
    }
    url.searchParams.set('cidade', cityCode);
    const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
    if (!response.ok) throw new Error('O Webhook retornou HTTP ' + response.status + '.');
    const data = await response.json();
    if (typeof data?.temperatura !== 'number') {
      throw new Error('O JSON recebido não contém a temperatura esperada.');
    }
    result.textContent = JSON.stringify(data, null, 2);
    status.textContent = 'Resposta recebida do n8n';
  } catch (error) {
    status.textContent = error.name === 'TimeoutError'
      ? 'A consulta excedeu 15 segundos.'
      : error instanceof TypeError
        ? 'Falha de conexão. Confira a URL, o HTTPS e o CORS do Webhook.'
        : error.message;
  } finally {
    button.disabled = false;
  }
});
